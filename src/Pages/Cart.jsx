import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from "../redux/feature/cartSlice";
import { formatINR } from "../utils/currency";
import toast from "react-hot-toast";
import PageSpinner from "../component/PageSpinner.jsx";

const Cart = () => {
  const navigate = useNavigate();
  const { loading: authLoading } = useSelector((state) => state.auth || {});
  const cartItems = useSelector((state) => state.cart.items);
  const [isPageReady, setIsPageReady] = useState(false);

  const totalPrice = useSelector((state) => state.cart.totalPrice);
  const dispatch = useDispatch();

  useEffect(() => {
    setIsPageReady(true);
  }, []);

  if (!isPageReady || authLoading) {
    return <PageSpinner label="Loading cart..." />;
  }

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
    toast("Item removed from cart");
  };
  const handleIncrease = (id) => {
    dispatch(increaseQuantity(id));
  };

  const handleDecrease = (id) => {
    dispatch(decreaseQuantity(id));
  };

  const handleClearCart = () => {
    if (window.confirm("Are you sure you want to clear the cart?")) {
      dispatch(clearCart());
      toast("Cart cleared");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Banner */}
      <div className="bg-linear-to-r from-indigo-600 to-purple-600 text-white py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold">Shopping Cart</h1>
          <p className="text-white opacity-90 mt-2">
            {cartItems.length} {cartItems.length === 1 ? "item" : "items"}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Empty Cart Message */}
        {cartItems.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl shadow-lg mx-auto max-w-md">
            <div className="text-6xl mb-4">🛒</div>
            <p className="text-xl text-gray-600 mb-4">Your cart is empty</p>
            <p className="text-gray-500 mb-6">
              Add items to your cart and come back to checkout
            </p>
            <a
              href="/product"
              className="bg-linear-to-r from-emerald-500 to-sky-500 text-white px-8 py-3 rounded-lg inline-block hover:from-emerald-600 hover:to-sky-600 transition-all font-medium"
            >
              Continue Shopping
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items Column */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                {cartItems.map((item, index) => (
                  <div
                    key={item.id}
                    className={`p-5 sm:p-6 flex flex-col sm:flex-row gap-4 sm:gap-6 border-b last:border-b-0 hover:bg-gray-50 transition-colors ${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50"
                    }`}
                  >
                    {/* Product Image */}
                    <div className="shrink-0">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-20 h-20 sm:w-24 sm:h-24 object-contain bg-linear-to-br from-gray-50 to-gray-100 rounded-lg p-2"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="flex-1">
                      <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-2xl font-bold text-indigo-600 mb-4">
                        {formatINR(item.price)}
                      </p>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2 bg-gray-100 rounded-lg w-fit p-1">
                        <button
                          onClick={() => handleDecrease(item.id)}
                          className="bg-white w-8 h-8 rounded hover:bg-gray-200 font-bold text-lg transition-colors"
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="font-bold text-lg w-8 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => handleIncrease(item.id)}
                          className="bg-white w-8 h-8 rounded hover:bg-gray-200 font-bold text-lg transition-colors"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Subtotal and Remove */}
                    <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between gap-4 w-full sm:w-auto">
                      <div className="text-left sm:text-right">
                        <p className="text-sm text-gray-600">Subtotal</p>
                        <p className="font-bold text-xl text-gray-900">
                          {formatINR(item.totalPrice)}
                        </p>
                      </div>
                      <button
                        onClick={() => handleRemove(item.id)}
                        className="text-red-500 hover:text-red-700 font-medium transition-colors"
                        aria-label="Remove from cart"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cart Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-lg p-6 lg:sticky lg:top-24">
                <h2 className="text-xl sm:text-2xl font-bold mb-6 text-gray-900">
                  Order Summary
                </h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-medium">{formatINR(totalPrice)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className="font-medium text-green-600">Free</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Tax (Est.)</span>
                    <span className="font-medium">
                      {formatINR(totalPrice * 0.1)}
                    </span>
                  </div>
                  <div className="border-t pt-4 flex justify-between text-xl font-bold text-gray-900">
                    <span>Total</span>
                    <span>{formatINR(totalPrice * 1.1)}</span>
                  </div>
                </div>

                <button className="w-full bg-linear-to-r from-emerald-500 to-sky-500 text-white py-3 rounded-lg font-bold text-lg hover:from-emerald-600 hover:to-sky-600 transition-all shadow-md hover:shadow-lg mb-3">
                  <Link to="/checkout" className="block">
                    Proceed to Checkout
                  </Link>
                </button>

                {cartItems.length > 0 && (
                  <button
                    onClick={handleClearCart}
                    className="w-full bg-red-50 text-red-600 py-2 rounded-lg font-medium hover:bg-red-100 transition-colors"
                  >
                    Clear Cart
                  </button>
                )}

                <p className="text-xs text-gray-500 text-center mt-4">
                  ✓ Free shipping on orders over {formatINR(50)}
                  <br />
                  ✓ 30-day returns
                  <br />✓ Secure checkout
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
