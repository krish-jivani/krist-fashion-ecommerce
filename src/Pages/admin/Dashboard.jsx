import { useState, useEffect } from "react";
import { getDashboardStats } from "../../api/adminService";
import "./Dashboard.css";
import { formatINR } from "../../utils/currency";

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const data = await getDashboardStats();
      setStats(data);
    } catch (error) {
      console.error("Error fetching dashboard stats:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading dashboard...</div>;
  if (!stats)
    return <div className="empty-state">Failed to load dashboard</div>;

  const {
    stats: metrics,
    recentOrders,
    lowStockProducts,
    ordersByStatus,
  } = stats;

  return (
    <div className="admin-page dashboard">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Welcome to your admin dashboard</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card stat-primary">
          <div className="stat-icon">
            <i className="fas fa-box"></i>
          </div>
          <div className="stat-info">
            <h3>{metrics.totalProducts}</h3>
            <p>Total Products</p>
          </div>
        </div>

        <div className="stat-card stat-success">
          <div className="stat-icon">
            <i className="fas fa-shopping-cart"></i>
          </div>
          <div className="stat-info">
            <h3>{metrics.totalOrders}</h3>
            <p>Total Orders</p>
          </div>
        </div>

        <div className="stat-card stat-info">
          <div className="stat-icon">
            <i className="fas fa-users"></i>
          </div>
          <div className="stat-info">
            <h3>{metrics.totalUsers}</h3>
            <p>Total Users</p>
          </div>
        </div>

        <div className="stat-card stat-warning">
          <div className="stat-icon">
            <i className="fas fa-dollar-sign"></i>
          </div>
          <div className="stat-info">
            <h3>{formatINR(metrics.totalRevenue)}</h3>
            <p>Total Revenue</p>
          </div>
        </div>
      </div>

      {/* Charts and Tables */}
      <div className="dashboard-grid">
        {/* Recent Orders */}
        <div className="card">
          <div className="card-header">
            <h3>Recent Orders</h3>
          </div>
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order._id}>
                    <td>#{order._id.slice(-8)}</td>
                    <td>{order.user?.name || "Guest"}</td>
                    <td>{formatINR(order.total)}</td>
                    <td>
                      <span
                        className={`badge badge-${getStatusColor(order.orderStatus || "pending")}`}
                      >
                        {order.orderStatus || "pending"}
                      </span>
                    </td>
                    <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Low Stock Products */}
        <div className="card">
          <div className="card-header">
            <h3>Low Stock Alert</h3>
          </div>
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Stock</th>
                </tr>
              </thead>
              <tbody>
                {lowStockProducts.map((product) => (
                  <tr key={product._id}>
                    <td>{product.name}</td>
                    <td>{product.category}</td>
                    <td>
                      <span
                        className={`badge badge-${product.stock === 0 ? "danger" : "warning"} stock-count-badge`}
                      >
                        {product.stock === 0
                          ? "Out of stock"
                          : `${product.stock} left`}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Order Status Breakdown */}
        <div className="card">
          <div className="card-header">
            <h3>Order Status Breakdown</h3>
          </div>
          <div className="status-breakdown">
            {ordersByStatus.map((item) => (
              <div key={item._id} className="status-item">
                <span className="status-label">{item._id}</span>
                <span className="status-count">{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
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

export default Dashboard;
