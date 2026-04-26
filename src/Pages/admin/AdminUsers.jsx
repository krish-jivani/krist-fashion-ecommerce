import { useState, useEffect } from "react";
import {
  getUsersAdmin,
  updateUserRole,
  deleteUser,
} from "../../api/adminService";
import { FaTrash } from "react-icons/fa";
import "./AdminUsers.css";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");

  useEffect(() => {
    fetchUsers();
  }, [search, roleFilter]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await getUsersAdmin({ search, role: roleFilter });
      setUsers(data.users);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleRoleUpdate = async (userId, newRole) => {
    try {
      await updateUserRole(userId, newRole);
      fetchUsers();
    } catch (error) {
      console.error("Error updating user role:", error);
      alert("Failed to update user role");
    }
  };

  const handleDelete = async (userId) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await deleteUser(userId);
      fetchUsers();
    } catch (error) {
      console.error("Error deleting user:", error);
      alert(error.response?.data?.message || "Failed to delete user");
    }
  };

  const getRoleMeta = (role) => {
    if (role === "admin") {
      return {
        emoji: "👑",
        label: "Admin",
        className: "role-badge role-badge-admin",
      };
    }

    return {
      emoji: "✨",
      label: "Member",
      className: "role-badge role-badge-member",
    };
  };

  const getAvatarUrl = (user) => {
    if (user?.avatar) {
      return user.avatar;
    }

    const seed = encodeURIComponent(
      user?.email || user?.name || user?._id || "user",
    );
    return `https://api.dicebear.com/9.x/notionists-neutral/svg?seed=${seed}`;
  };

  return (
    <div className="admin-page">
      <div className="page-header">
        <h1>Users Management</h1>
        <p>Manage registered users and their roles</p>
      </div>

      <div className="page-actions">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-control"
          />
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="form-control"
          >
            <option value="">All Roles</option>
            <option value="user">Users</option>
            <option value="admin">Admins</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading users...</div>
      ) : (
        <div className="card">
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Avatar</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Joined</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id}>
                    <td>
                      <div className="user-avatar-sm">
                        <img
                          src={getAvatarUrl(user)}
                          alt={user.name || "User"}
                        />
                      </div>
                    </td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.phone || "N/A"}</td>
                    <td>
                      <div className="role-cell">
                        <span className={getRoleMeta(user.role).className}>
                          {getRoleMeta(user.role).emoji}{" "}
                          {getRoleMeta(user.role).label}
                        </span>
                        <select
                          className="role-select"
                          value={user.role}
                          onChange={(e) =>
                            handleRoleUpdate(user._id, e.target.value)
                          }
                        >
                          <option value="user">Member</option>
                          <option value="admin">Admin</option>
                        </select>
                      </div>
                    </td>
                    <td>
                      <span
                        className={`badge ${user.isActive ? "badge-success" : "badge-danger"}`}
                      >
                        {user.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn-icon btn-delete"
                          onClick={() => handleDelete(user._id)}
                          title="Delete User"
                          aria-label="Delete User"
                          disabled={user.role === "admin"}
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
