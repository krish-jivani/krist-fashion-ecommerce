import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { logoutUser } from "../../redux/feature/authSlice";
import "./AdminLayout.css";

const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Redirect if not admin
  useEffect(() => {
    if (!user || user.role !== "admin") {
      navigate("/");
    }
  }, [user, navigate]);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate("/login");
  };

  // Don't render if not admin
  if (!user || user.role !== "admin") {
    return null;
  }

  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <div className={`admin-layout ${isSidebarOpen ? "sidebar-open" : ""}`}>
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-logo">
          <h2>KRIST Admin</h2>
        </div>

        <nav className="admin-nav">
          <Link
            to="/admin"
            onClick={() => setIsSidebarOpen(false)}
            className={
              isActive("/admin") && location.pathname === "/admin"
                ? "active"
                : ""
            }
          >
            <i className="fas fa-chart-line"></i>
            <span>Dashboard</span>
          </Link>
          <Link
            to="/admin/products"
            onClick={() => setIsSidebarOpen(false)}
            className={isActive("/admin/products") ? "active" : ""}
          >
            <i className="fas fa-box"></i>
            <span>Products</span>
          </Link>
          <Link
            to="/admin/orders"
            onClick={() => setIsSidebarOpen(false)}
            className={isActive("/admin/orders") ? "active" : ""}
          >
            <i className="fas fa-shopping-cart"></i>
            <span>Orders</span>
          </Link>
          <Link
            to="/admin/users"
            onClick={() => setIsSidebarOpen(false)}
            className={isActive("/admin/users") ? "active" : ""}
          >
            <i className="fas fa-users"></i>
            <span>Users</span>
          </Link>
        </nav>

        <div className="admin-footer">
          <button
            onClick={() => {
              setIsSidebarOpen(false);
              navigate("/");
            }}
            className="btn-view-site"
          >
            <i className="fas fa-external-link-alt"></i>
            View Site
          </button>
          <button
            onClick={async () => {
              setIsSidebarOpen(false);
              await handleLogout();
            }}
            className="btn-logout"
          >
            <i className="fas fa-sign-out-alt"></i>
            Logout
          </button>
        </div>
      </aside>

      {isSidebarOpen && (
        <div
          className="admin-overlay"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="admin-main">
        <header className="admin-header">
          <button
            className="admin-menu-btn"
            onClick={() => setIsSidebarOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            <i className="fas fa-bars"></i>
          </button>
          <div className="admin-user">
            <div className="user-avatar">{user?.name?.charAt(0)}</div>
            <div className="user-info">
              <span className="user-name">{user?.name}</span>
              <span className="user-role">Administrator</span>
            </div>
          </div>
        </header>

        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
