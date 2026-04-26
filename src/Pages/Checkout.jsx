import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import { placeOrder } from "../redux/feature/orderSlice";
import { clearCart } from "../redux/feature/cartSlice";
import {
  FaArrowLeft,
  FaBox,
  FaHome,
  FaPhone,
  FaUser,
  FaCheckCircle,
  FaTruck,
  FaCreditCard,
  FaTag,
} from "react-icons/fa";
import { formatINR } from "../utils/currency";
import toast from "react-hot-toast";
import PageSpinner from "../component/PageSpinner.jsx";

const Checkout = () => {
  const dispatch = useDispatch();
  const {
    isAuthenticated,
    user,
    loading: authLoading,
  } = useSelector((s) => s.auth || {});
  const cartItems = useSelector((s) => s.cart.items);
  const addresses = useSelector((s) => s.profile?.addresses || []);
  const defaultAddress = addresses.find((a) => a.isDefault) || addresses[0];

  const location = useLocation();
  const buyNowItem = location.state?.buyNowItem || null;
  const itemsToCheckout = useMemo(
    () => (buyNowItem ? [buyNowItem] : cartItems),
    [buyNowItem, cartItems],
  );

  const [selectedAddress, setSelectedAddress] = useState(
    defaultAddress?.id || null,
  );
  const [paymentMethod, setPaymentMethod] = useState("credit_card");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [errors, setErrors] = useState({});
  const [currentStep, setCurrentStep] = useState(1); // 1 Address, 2 Payment, 3 Review
  const [useNewAddress, setUseNewAddress] = useState(false);
  const [newAddress, setNewAddress] = useState({
    label: "Checkout",
    name: user?.name || "",
    phone: "",
    address: "",
    city: "",
    state: "",
    country: "India",
    zip: "",
  });
  const [deliveryMethod, setDeliveryMethod] = useState("standard"); // standard | express
  const [couponCode, setCouponCode] = useState("");
  const [isPageReady, setIsPageReady] = useState(false);

  useEffect(() => {
    setIsPageReady(true);
  }, []);

  if (!isPageReady || authLoading) {
    return <PageSpinner label="Loading checkout..." />;
  }

  const itemsSubtotal = useMemo(() => {
    return itemsToCheckout.reduce((sum, item) => {
      const lineTotal =
        typeof item.totalPrice === "number"
          ? item.totalPrice
          : Number(item.price || 0) * Number(item.quantity || 1);
      return sum + lineTotal;
    }, 0);
  }, [itemsToCheckout]);
  const deliveryChargeBase = deliveryMethod === "express" ? 199 : 99;
  const shipping = itemsSubtotal >= 1000 ? 0 : deliveryChargeBase; // Free over ₹1000
  const coupon = useMemo(() => {
    const code = (couponCode || "").trim().toUpperCase();
    if (code === "SAVE10") {
      return { type: "percent", amount: Math.min(itemsSubtotal * 0.1, 500) };
    }
    if (code === "FREESHIP") {
      return { type: "freeship", amount: shipping };
    }
    return { type: "none", amount: 0 };
  }, [couponCode, itemsSubtotal, shipping]);
  const discount = coupon.type === "percent" ? coupon.amount : 0;
  const effectiveShipping = coupon.type === "freeship" ? 0 : shipping;
  const taxable = Math.max(0, itemsSubtotal - discount);
  const tax = Math.round(taxable * 0.1 * 100) / 100;
  const total = taxable + tax + effectiveShipping;

  const validateStep = (step) => {
    const e = {};
    if (!isAuthenticated) e.auth = "Please login to place an order";
    if (itemsToCheckout.length === 0) e.cart = "No items to checkout";
    if (step >= 1) {
      if (useNewAddress) {
        const required = ["name", "phone", "address", "city", "state", "zip"];
        required.forEach((k) => {
          if (!String(newAddress[k] || "").trim()) e[k] = `Please enter ${k}`;
        });
      } else if (!selectedAddress) {
        e.address = "Please select an address";
      }
    }
    if (step >= 2) {
      if (!paymentMethod) e.payment = "Select a payment method";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) setCurrentStep((s) => Math.min(3, s + 1));
  };

  const prevStep = () => setCurrentStep((s) => Math.max(1, s - 1));

  const handlePlaceOrder = () => {
    if (!validateStep(3)) return;
    const addr = addresses.find(
      (a) => String(a.id) === String(selectedAddress),
    );
    const shippingAddress = useNewAddress
      ? {
          street: newAddress.address,
          city: newAddress.city,
          state: newAddress.state,
          country: newAddress.country || "India",
          zipCode: newAddress.zip,
          phone: newAddress.phone,
          label: newAddress.label,
          name: newAddress.name,
        }
      : addr
        ? {
            street: addr.address || addr.street || "",
            city: addr.city || "",
            state: addr.state || "",
            country: addr.country || "India",
            zipCode: addr.zipCode || addr.zip || "",
            phone: addr.phone || "",
            label: addr.label,
            name: addr.name,
          }
        : null;

    const order = {
      items: itemsToCheckout.map((item) => ({
        product: item.id,
        quantity: Number(item.quantity || 1),
        price: Number(item.price || 0),
        title: item.title,
        image: item.image,
      })),
      shippingAddress,
      subtotal: parseFloat(itemsSubtotal.toFixed(2)),
      tax: parseFloat(tax.toFixed(2)),
      shippingCost: parseFloat(effectiveShipping.toFixed(2)),
      discount: parseFloat(discount.toFixed(2)),
      paymentMethod,
      notes: "",
      couponCode: (couponCode || "").trim().toUpperCase() || undefined,
      deliveryMethod,
    };

    dispatch(placeOrder(order))
      .unwrap()
      .then(() => {
        if (!buyNowItem) {
          dispatch(clearCart());
        }
        setOrderPlaced(true);
        toast.success("Order placed successfully");
      })
      .catch((err) => {
        setErrors({
          submit:
            typeof err === "string"
              ? err
              : err?.message || "Failed to place order",
        });
        toast.error(
          typeof err === "string"
            ? err
            : err?.message || "Failed to place order",
        );
      });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen py-8 sm:py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/cart"
            className="inline-flex items-center text-gray-900 font-semibold mb-6 hover:text-indigo-600"
          >
            <FaArrowLeft className="mr-2" /> Back to Cart
          </Link>
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center">
            <p className="text-xl text-gray-900 mb-4">
              Please log in to proceed with checkout
            </p>
            <Link
              to="/login"
              className="inline-block bg-gray-900 text-white px-6 py-3 rounded-xl font-semibold hover:bg-black"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen py-8 sm:py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-10 shadow-sm border border-gray-100 text-center">
            <FaCheckCircle className="mx-auto text-6xl text-green-600 mb-4" />
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Order Placed Successfully!
            </h1>
            <p className="text-gray-600 mb-8">
              Your order has been confirmed and will be delivered soon.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/product"
                className="px-6 py-3 rounded-xl bg-gray-900 text-white font-semibold hover:bg-black"
              >
                Continue Shopping
              </Link>
              <Link
                to="/profile"
                className="px-6 py-3 rounded-xl border border-gray-300 text-gray-900 font-semibold hover:bg-gray-100"
              >
                View Orders
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to={buyNowItem ? "/product" : "/cart"}
          className="inline-flex items-center text-gray-900 font-semibold mb-6 hover:text-indigo-600"
        >
          <FaArrowLeft className="mr-2" /> Back to Cart
        </Link>

        {/* Stepper */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {["Address", "Payment", "Review"].map((label, idx) => {
              const step = idx + 1;
              const active = currentStep === step;
              const done = currentStep > step;
              return (
                <div key={label} className="flex-1 flex items-center gap-2">
                  <div
                    className={`h-9 w-9 rounded-full flex items-center justify-center font-bold text-sm ${done ? "bg-green-500 text-white" : active ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-700"}`}
                  >
                    {done ? "✓" : step}
                  </div>
                  <span
                    className={`text-xs sm:text-sm font-semibold ${active ? "text-gray-900" : "text-gray-600"}`}
                  >
                    {label}
                  </span>
                  {step < 3 && (
                    <div className="hidden sm:block h-px flex-1 bg-gray-200 mx-2" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Checkout Form */}
          <div className="lg:col-span-2">
            {currentStep === 1 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <FaHome /> Shipping Address
                </h2>
                {errors.address && (
                  <p className="text-red-600 text-sm mb-4">{errors.address}</p>
                )}
                <div className="flex items-center gap-3 mb-4">
                  <label className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                    <input
                      type="checkbox"
                      checked={useNewAddress}
                      onChange={(e) => setUseNewAddress(e.target.checked)}
                    />
                    Use a different address
                  </label>
                </div>
                {!useNewAddress ? (
                  addresses.length === 0 ? (
                    <p className="text-gray-600 mb-4">
                      No saved addresses.{" "}
                      <Link
                        to="/profile"
                        className="text-indigo-600 font-semibold"
                      >
                        Add one now
                      </Link>
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {addresses.map((addr) => (
                        <label
                          key={addr.id}
                          className="flex items-start p-4 border-2 rounded-xl cursor-pointer hover:border-indigo-600 transition"
                          style={{
                            borderColor:
                              selectedAddress === addr.id
                                ? "#4f46e5"
                                : "#e5e7eb",
                          }}
                        >
                          <input
                            type="radio"
                            name="address"
                            value={addr.id}
                            checked={selectedAddress === addr.id}
                            onChange={(e) => setSelectedAddress(e.target.value)}
                            className="mt-1 mr-3 w-4 h-4"
                          />
                          <div className="flex-1">
                            <p className="font-semibold text-gray-900">
                              {addr.label}{" "}
                              {addr.isDefault && (
                                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                                  Default
                                </span>
                              )}
                            </p>
                            <p className="text-sm text-gray-700">{addr.name}</p>
                            <p className="text-sm text-gray-600">
                              {addr.address}
                            </p>
                            <p className="text-sm text-gray-600">
                              {addr.phone}
                            </p>
                          </div>
                        </label>
                      ))}
                    </div>
                  )
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {errors.name && (
                      <p className="text-red-600 text-sm md:col-span-2">
                        {errors.name}
                      </p>
                    )}
                    <input
                      className="border rounded-xl px-3 py-2"
                      placeholder="Full name"
                      value={newAddress.name}
                      onChange={(e) =>
                        setNewAddress({ ...newAddress, name: e.target.value })
                      }
                    />
                    <input
                      className="border rounded-xl px-3 py-2"
                      placeholder="Phone"
                      value={newAddress.phone}
                      onChange={(e) =>
                        setNewAddress({ ...newAddress, phone: e.target.value })
                      }
                    />
                    {errors.address && (
                      <p className="text-red-600 text-sm md:col-span-2">
                        {errors.address}
                      </p>
                    )}
                    <input
                      className="md:col-span-2 border rounded-xl px-3 py-2"
                      placeholder="Address"
                      value={newAddress.address}
                      onChange={(e) =>
                        setNewAddress({
                          ...newAddress,
                          address: e.target.value,
                        })
                      }
                    />
                    <input
                      className="border rounded-xl px-3 py-2"
                      placeholder="City"
                      value={newAddress.city}
                      onChange={(e) =>
                        setNewAddress({ ...newAddress, city: e.target.value })
                      }
                    />
                    <input
                      className="border rounded-xl px-3 py-2"
                      placeholder="State"
                      value={newAddress.state}
                      onChange={(e) =>
                        setNewAddress({ ...newAddress, state: e.target.value })
                      }
                    />
                    <input
                      className="border rounded-xl px-3 py-2"
                      placeholder="ZIP/Postal Code"
                      value={newAddress.zip}
                      onChange={(e) =>
                        setNewAddress({ ...newAddress, zip: e.target.value })
                      }
                    />
                    <input
                      className="border rounded-xl px-3 py-2"
                      placeholder="Country"
                      value={newAddress.country}
                      onChange={(e) =>
                        setNewAddress({
                          ...newAddress,
                          country: e.target.value,
                        })
                      }
                    />
                  </div>
                )}
                <div className="mt-6 flex flex-col sm:flex-row sm:justify-end gap-3">
                  <button
                    onClick={nextStep}
                    className="w-full sm:w-auto px-5 py-3 rounded-xl bg-gray-900 text-white font-semibold"
                  >
                    Continue to Payment
                  </button>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <FaCreditCard /> Payment Method
                </h2>
                {errors.payment && (
                  <p className="text-red-600 text-sm mb-4">{errors.payment}</p>
                )}
                <div className="space-y-3 mb-6">
                  {[
                    { id: "credit_card", label: "Credit/Debit Card" },
                    { id: "debit_card", label: "Debit Card" },
                    { id: "upi", label: "UPI" },
                    { id: "net_banking", label: "Net Banking" },
                    { id: "cod", label: "Cash on Delivery" },
                  ].map((m) => (
                    <label
                      key={m.id}
                      className="flex items-center p-4 border-2 rounded-xl cursor-pointer hover:border-indigo-600 transition"
                      style={{
                        borderColor:
                          paymentMethod === m.id ? "#4f46e5" : "#e5e7eb",
                      }}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={m.id}
                        checked={paymentMethod === m.id}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="w-4 h-4 mr-3"
                      />
                      <span className="font-semibold text-gray-900">
                        {m.label}
                      </span>
                    </label>
                  ))}
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <FaTruck /> Delivery
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                  <label
                    className="p-4 border-2 rounded-xl cursor-pointer hover:border-indigo-600 transition"
                    style={{
                      borderColor:
                        deliveryMethod === "standard" ? "#4f46e5" : "#e5e7eb",
                    }}
                  >
                    <input
                      type="radio"
                      name="delivery"
                      className="mr-2"
                      checked={deliveryMethod === "standard"}
                      onChange={() => setDeliveryMethod("standard")}
                    />
                    <span className="font-semibold text-gray-900">
                      Standard
                    </span>
                    <span className="ml-2 text-sm text-gray-600">
                      {itemsSubtotal >= 1000 ? "Free" : formatINR(99)}
                    </span>
                  </label>
                  <label
                    className="p-4 border-2 rounded-xl cursor-pointer hover:border-indigo-600 transition"
                    style={{
                      borderColor:
                        deliveryMethod === "express" ? "#4f46e5" : "#e5e7eb",
                    }}
                  >
                    <input
                      type="radio"
                      name="delivery"
                      className="mr-2"
                      checked={deliveryMethod === "express"}
                      onChange={() => setDeliveryMethod("express")}
                    />
                    <span className="font-semibold text-gray-900">Express</span>
                    <span className="ml-2 text-sm text-gray-600">
                      {itemsSubtotal >= 1000 ? "Free" : formatINR(199)}
                    </span>
                  </label>
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <FaTag /> Coupon
                </h3>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Enter code (SAVE10 / FREESHIP)"
                    className="flex-1 border rounded-xl px-3 py-2"
                  />
                  <button
                    onClick={() => setCouponCode((couponCode || "").trim())}
                    className="w-full sm:w-auto px-4 py-2 rounded-xl border border-gray-300 text-gray-900 font-semibold hover:bg-gray-50"
                  >
                    Apply
                  </button>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row sm:justify-between gap-3">
                  <button
                    onClick={prevStep}
                    className="w-full sm:w-auto px-5 py-3 rounded-xl border border-gray-300 text-gray-900 font-semibold"
                  >
                    Back
                  </button>
                  <button
                    onClick={nextStep}
                    className="w-full sm:w-auto px-5 py-3 rounded-xl bg-gray-900 text-white font-semibold"
                  >
                    Review Order
                  </button>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Review & Confirm
                </h2>
                <p className="text-sm text-gray-600 mb-4">
                  Ensure your address, delivery, and payment details are
                  correct.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row sm:justify-between gap-3">
                  <button
                    onClick={prevStep}
                    className="w-full sm:w-auto px-5 py-3 rounded-xl border border-gray-300 text-gray-900 font-semibold"
                  >
                    Back
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    className="w-full sm:w-auto px-5 py-3 rounded-xl bg-linear-to-r from-emerald-500 to-sky-500 text-white font-bold hover:from-emerald-600 hover:to-sky-600"
                  >
                    Place Order
                  </button>
                </div>
                {errors.submit && (
                  <p className="text-red-600 text-sm mt-3">{errors.submit}</p>
                )}
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 lg:sticky lg:top-4">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <FaBox /> Order Summary
              </h2>
              <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                {itemsToCheckout.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between pb-3 border-b border-gray-100"
                  >
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        {item.title}
                      </p>
                      <p className="text-xs text-gray-600">
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <p className="font-semibold text-gray-900">
                      {formatINR(
                        typeof item.totalPrice === "number"
                          ? item.totalPrice
                          : Number(item.price || 0) *
                              Number(item.quantity || 1),
                      )}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-2 mb-4 pt-3 border-t border-gray-100">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span>{formatINR(itemsSubtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-700">
                    <span>Discount</span>
                    <span>-{formatINR(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-700">
                  <span>Tax (10%)</span>
                  <span>{formatINR(tax)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Shipping</span>
                  <span>
                    {effectiveShipping === 0
                      ? "Free"
                      : formatINR(effectiveShipping)}
                  </span>
                </div>
              </div>

              <div className="mb-6 pt-3 border-t border-gray-100 flex justify-between text-lg font-bold text-gray-900">
                <span>Total</span>
                <span>{formatINR(total)}</span>
              </div>
              {errors.cart && (
                <p className="text-red-600 text-sm mb-2">{errors.cart}</p>
              )}
              {errors.auth && (
                <p className="text-red-600 text-sm mb-2">{errors.auth}</p>
              )}
              {errors.submit && (
                <p className="text-red-600 text-sm mb-2">{errors.submit}</p>
              )}
              {currentStep < 3 ? (
                <button
                  onClick={nextStep}
                  className="w-full bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-black transition"
                >
                  Continue
                </button>
              ) : (
                <button
                  onClick={handlePlaceOrder}
                  className="w-full bg-linear-to-r from-emerald-500 to-sky-500 text-white py-3 rounded-xl font-bold hover:from-emerald-600 hover:to-sky-600 transition"
                >
                  Place Order
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
