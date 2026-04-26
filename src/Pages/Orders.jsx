import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowRight, FaBox, FaCalendarAlt } from "react-icons/fa";
import { fetchOrders } from "../redux/feature/orderSlice";
import OrderDetailsCard from "../component/OrderDetailsCard";

const Orders = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { orders = [], loading, error } = useSelector((s) => s.orders || {});
  const { isAuthenticated } = useSelector((s) => s.auth || {});
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchOrders());
    }
  }, [dispatch, isAuthenticated]);

  const defaultOrderId = orders[0]
    ? orders[0].orderNumber || orders[0]._id || orders[0].id
    : null;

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

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 sm:py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            My Orders
          </h1>
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center">
            <p className="text-lg text-gray-700 mb-4">
              Please log in to view your orders.
            </p>
            <Link
              to="/login"
              className="inline-flex items-center bg-gray-900 text-white px-6 py-3 rounded-xl font-semibold hover:bg-black gap-2"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 sm:py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-600">
          Loading orders...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 sm:py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-red-600">
          {error}
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 sm:py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
            My Orders
          </h1>
          <div className="bg-white rounded-2xl p-12 shadow-sm border border-gray-100 text-center">
            <FaBox className="mx-auto text-5xl text-gray-400 mb-4" />
            <p className="text-xl text-gray-600 mb-6">No orders yet</p>
            <Link
              to="/product"
              className="inline-flex items-center bg-gray-900 text-white px-6 py-3 rounded-xl font-semibold hover:bg-black gap-2"
            >
              Start Shopping <FaArrowRight />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const currentOrder = orders.find(
    (o) => (o.orderNumber || o._id || o.id) === (selectedOrder || defaultOrderId),
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
          My Orders
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Orders List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              {orders.map((order) => (
                <button
                  key={order.orderNumber || order._id || order.id}
                  onClick={() =>
                    setSelectedOrder(order.orderNumber || order._id || order.id)
                  }
                  className={`w-full p-4 border-b border-gray-100 text-left hover:bg-gray-50 transition ${
                    selectedOrder ===
                    (order.orderNumber || order._id || order.id)
                      ? "bg-indigo-50 border-l-4 border-l-indigo-600"
                      : ""
                  }`}
                >
                  <p className="font-bold text-gray-900">
                    {order.orderNumber || order._id || order.id}
                  </p>
                  <p className="text-xs text-gray-600 mt-1">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                  <p
                    className={`text-xs font-semibold mt-2 px-2 py-1 rounded-full inline-block ${getStatusColor(order.orderStatus)}`}
                  >
                    {order.orderStatus || "pending"}
                  </p>
                  <p className="text-sm font-semibold text-gray-900 mt-2">
                    ₹{(order.total || 0).toFixed(0)}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Order Details */}
          <div className="lg:col-span-2">
            {currentOrder ? (
              <OrderDetailsCard order={currentOrder} />
            ) : (
              <div className="bg-white rounded-2xl p-12 shadow-sm border border-gray-100 text-center">
                <p className="text-gray-600">Select an order to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Orders;
