import React from "react";
import { FaCalendarAlt, FaBox, FaMapMarkerAlt, FaTruck } from "react-icons/fa";
import { VscPackage } from "react-icons/vsc";
import { formatINR } from "../utils/currency";

const OrderDetailsCard = ({ order }) => {
  const getStatusColor = (status) => {
    const colors = {
      pending: "bg-yellow-100 text-yellow-700",
      confirmed: "bg-blue-100 text-blue-700",
      shipped: "bg-blue-100 text-blue-700",
      delivered: "bg-green-100 text-green-700",
      cancelled: "bg-red-100 text-red-700",
    };
    return colors[status?.toLowerCase()] || "bg-gray-100 text-gray-700";
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending: <FaBox />,
      confirmed: <VscPackage />,
      shipped: <FaTruck />,
      delivered: <FaBox />,
      cancelled: <FaBox />,
    };
    return icons[status?.toLowerCase()] || <FaBox />;
  };

  return (
    <div className="space-y-6">
      {/* Order Header */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Order #{order.orderNumber || order._id || order.id}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Order ID: {order._id || order.id}
            </p>
          </div>
          <span
            className={`text-sm font-semibold px-4 py-2 rounded-full flex items-center gap-2 ${getStatusColor(
              order.orderStatus,
            )}`}
          >
            {getStatusIcon(order.orderStatus)} {order.orderStatus || "pending"}
          </span>
        </div>
        <p className="text-gray-600 flex items-center gap-2">
          <FaCalendarAlt className="text-indigo-600" />
          {new Date(order.createdAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </p>
      </div>

      {/* Order Items */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <FaBox className="text-indigo-600" />
          Order Items
        </h3>
        <div className="space-y-4">
          {order.items && order.items.length > 0 ? (
            order.items.map((item, index) => (
              <div
                key={item.product?._id || item.product || item.id || index}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-100 last:border-b-0"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-lg bg-gray-100 overflow-hidden shrink-0">
                    <img
                      src={
                        item.product?.images?.[0]?.url ||
                        item.image ||
                        "https://via.placeholder.com/64"
                      }
                      alt={item.product?.name || item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">
                      {item.product?.name || item.title}
                    </p>
                    <p className="text-sm text-gray-600">
                      Qty: {item.quantity} × {formatINR(item.price)}
                    </p>
                  </div>
                </div>
                <p className="font-bold text-gray-900 whitespace-nowrap sm:ml-4">
                  {formatINR((item.price || 0) * (item.quantity || 1))}
                </p>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center py-4">
              No items in this order
            </p>
          )}
        </div>
      </div>

      {/* Shipping Address */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <FaMapMarkerAlt className="text-indigo-600" />
          Shipping Address
        </h3>
        {order.shippingAddress ? (
          <div className="space-y-1 text-sm text-gray-700">
            <p className="font-semibold text-gray-900">
              {order.shippingAddress.name}
            </p>
            <p>
              {order.shippingAddress.street || order.shippingAddress.address}
            </p>
            <p>
              {order.shippingAddress.city} {order.shippingAddress.state}{" "}
              {order.shippingAddress.zipCode}
            </p>
            <p>{order.shippingAddress.country}</p>
            <p className="font-semibold text-gray-900 mt-2">
              {order.shippingAddress.phone}
            </p>
          </div>
        ) : (
          <p className="text-gray-500">No shipping address provided</p>
        )}
      </div>

      {/* Price Breakdown */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Price Details</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between text-gray-700">
            <span>Subtotal</span>
            <span>{formatINR(order.subtotal)}</span>
          </div>
          <div className="flex justify-between text-gray-700">
            <span>Tax</span>
            <span>{formatINR(order.tax)}</span>
          </div>
          <div className="flex justify-between text-gray-700">
            <span>Shipping</span>
            <span>
              {(order.shippingCost ?? order.shipping ?? 0) === 0
                ? "Free"
                : formatINR(order.shippingCost ?? order.shipping ?? 0)}
            </span>
          </div>
          <div className="pt-3 border-t-2 border-gray-200 flex justify-between font-bold text-lg text-gray-900">
            <span>Total</span>
            <span className="text-indigo-600">{formatINR(order.total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsCard;
