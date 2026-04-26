import { useState, useEffect } from "react";
import { getOrdersAdmin, updateOrderStatus } from "../../api/adminService";
import { FaEye, FaSyncAlt, FaTimes } from "react-icons/fa";
import "./AdminOrders.css";
import { formatINR } from "../../utils/currency";
import { resolveImageUrl } from "../../utils/imageUtils";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("");
  const [search, setSearch] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);

  const statuses = [
    "pending",
    "confirmed",
    "shipped",
    "delivered",
    "cancelled",
  ];

  useEffect(() => {
    fetchOrders();
  }, [statusFilter, search]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const data = await getOrdersAdmin({ status: statusFilter, search });
      setOrders(data.orders);
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
      fetchOrders();
    } catch (error) {
      console.error("Error updating order status:", error);
      alert("Failed to update order status");
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: "warning",
      confirmed: "info",
      shipped: "info",
      delivered: "success",
      cancelled: "danger",
    };
    return colors[status] || "secondary";
  };

  return (
    <div className="admin-page">
      <div className="page-header">
        <h1>Orders Management</h1>
        <p>Manage customer orders and track shipments</p>
      </div>

      <div className="page-actions">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search by customer name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-control"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="form-control"
          >
            <option value="">All Statuses</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading orders...</div>
      ) : (
        <div className="card">
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td>#{order._id.slice(-8)}</td>
                    <td>
                      <div>
                        <div className="customer-name">
                          {order.user?.name || "Guest"}
                        </div>
                        <div className="customer-email">
                          {order.user?.email}
                        </div>
                      </div>
                    </td>
                    <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td>{order.items?.length || 0} items</td>
                    <td>{formatINR(order.total)}</td>
                    <td>
                      <span
                        className={`badge badge-${getStatusColor(order.orderStatus || "pending")}`}
                      >
                        {order.orderStatus || "pending"}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn-icon btn-view"
                          onClick={() => setSelectedOrder(order)}
                          title="View Details"
                          aria-label="View Order Details"
                        >
                          <FaEye />
                        </button>
                        <div className="status-action" title="Update status">
                          <FaSyncAlt />
                          <select
                            className="status-select"
                            value={order.orderStatus || "pending"}
                            onChange={(e) =>
                              handleStatusUpdate(order._id, e.target.value)
                            }
                            aria-label="Update order status"
                          >
                            {statuses.map((status) => (
                              <option key={status} value={status}>
                                {status.charAt(0).toUpperCase() +
                                  status.slice(1)}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div
            className="modal-content order-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2>Order Details #{selectedOrder._id.slice(-8)}</h2>
              <button
                className="modal-close"
                onClick={() => setSelectedOrder(null)}
              >
                <FaTimes />
              </button>
            </div>
            <div className="order-details">
              <div className="detail-section">
                <h3>Customer Information</h3>
                <p>
                  <strong>Name:</strong> {selectedOrder.user?.name}
                </p>
                <p>
                  <strong>Email:</strong> {selectedOrder.user?.email}
                </p>
                <p>
                  <strong>Phone:</strong>{" "}
                  {selectedOrder.shippingAddress?.phone || "N/A"}
                </p>
              </div>

              <div className="detail-section">
                <h3>Shipping Address</h3>
                <p>{selectedOrder.shippingAddress?.street}</p>
                <p>
                  {selectedOrder.shippingAddress?.city},{" "}
                  {selectedOrder.shippingAddress?.state}
                </p>
                <p>
                  {selectedOrder.shippingAddress?.country} -{" "}
                  {selectedOrder.shippingAddress?.zipCode}
                </p>
              </div>

              <div className="detail-section">
                <h3>Order Items</h3>
                <div className="order-items">
                  {selectedOrder.items?.map((item, index) => (
                    <div key={index} className="order-item">
                      <img
                        src={resolveImageUrl(item.product?.images?.[0], {
                          placeholder: "/api/placeholder?h=64&w=64",
                        })}
                        alt={item.product?.name}
                      />
                      <div className="item-details">
                        <h4>{item.product?.name}</h4>
                        <p>Quantity: {item.quantity}</p>
                        <p>Price: {formatINR(item.price)}</p>
                      </div>
                      <div className="item-total">
                        {formatINR(item.price * item.quantity)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="detail-section">
                <h3>Order Summary</h3>
                <div className="order-summary">
                  <div className="summary-row">
                    <span>Subtotal:</span>
                    <span>
                      {formatINR(selectedOrder.subtotal || selectedOrder.total)}
                    </span>
                  </div>
                  <div className="summary-row">
                    <span>Shipping:</span>
                    <span>{formatINR(selectedOrder.shipping)}</span>
                  </div>
                  <div className="summary-row total">
                    <span>Total:</span>
                    <span>{formatINR(selectedOrder.total)}</span>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h3>Update Status</h3>
                <select
                  className="form-control"
                  value={selectedOrder.orderStatus || "pending"}
                  onChange={(e) => {
                    handleStatusUpdate(selectedOrder._id, e.target.value);
                    setSelectedOrder({
                      ...selectedOrder,
                      orderStatus: e.target.value,
                    });
                  }}
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
