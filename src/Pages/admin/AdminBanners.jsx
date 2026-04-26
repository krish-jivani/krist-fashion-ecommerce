import { useState, useEffect } from "react";
import {
  getBanners,
  createBanner,
  updateBanner,
  deleteBanner,
} from "../../api/adminService";
import { resolveImageUrl } from "../../utils/imageUtils";
import "./AdminBanners.css";

const AdminBanners = () => {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingBanner, setEditingBanner] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    description: "",
    link: "",
    buttonText: "Shop Now",
    position: "hero",
    isActive: true,
    order: 0,
    image: null,
  });

  const positions = ["hero", "featured", "promotion", "sidebar"];

  useEffect(() => {
    fetchBanners();
  }, []);

  const fetchBanners = async () => {
    try {
      setLoading(true);
      const data = await getBanners();
      setBanners(data);
    } catch (error) {
      console.error("Error fetching banners:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        if (key === "image" && formData[key]) {
          data.append("image", formData[key]);
        } else if (formData[key] !== null) {
          data.append(key, formData[key]);
        }
      });

      if (editingBanner) {
        await updateBanner(editingBanner._id, data);
      } else {
        await createBanner(data);
      }

      setShowModal(false);
      resetForm();
      fetchBanners();
    } catch (error) {
      console.error("Error saving banner:", error);
      alert("Failed to save banner");
    }
  };

  const handleEdit = (banner) => {
    setEditingBanner(banner);
    setFormData({
      title: banner.title,
      subtitle: banner.subtitle || "",
      description: banner.description || "",
      link: banner.link || "",
      buttonText: banner.buttonText,
      position: banner.position,
      isActive: banner.isActive,
      order: banner.order,
      image: null,
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this banner?")) return;

    try {
      await deleteBanner(id);
      fetchBanners();
    } catch (error) {
      console.error("Error deleting banner:", error);
      alert("Failed to delete banner");
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      subtitle: "",
      description: "",
      link: "",
      buttonText: "Shop Now",
      position: "hero",
      isActive: true,
      order: 0,
      image: null,
    });
    setEditingBanner(null);
  };

  return (
    <div className="admin-page">
      <div className="page-header">
        <h1>Banner Management</h1>
        <p>Manage your website banners and hero sections</p>
      </div>

      <div className="page-actions">
        <button
          className="btn btn-primary"
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
        >
          <i className="fas fa-plus"></i>
          Add Banner
        </button>
      </div>

      {loading ? (
        <div className="loading">Loading banners...</div>
      ) : (
        <div className="banners-grid">
          {banners.map((banner) => (
            <div key={banner._id} className="banner-card">
              <div className="banner-image">
                <img
                  src={resolveImageUrl(banner.image, {
                    placeholder: "/api/placeholder?h=400&w=700",
                  })}
                  alt={banner.title}
                />
                {!banner.isActive && (
                  <div className="inactive-overlay">Inactive</div>
                )}
              </div>
              <div className="banner-info">
                <h3>{banner.title}</h3>
                <p>{banner.subtitle}</p>
                <div className="banner-meta">
                  <span className="badge badge-info">{banner.position}</span>
                  <span
                    className={`badge ${banner.isActive ? "badge-success" : "badge-danger"}`}
                  >
                    {banner.isActive ? "Active" : "Inactive"}
                  </span>
                </div>
              </div>
              <div className="banner-actions">
                <button
                  className="btn-icon btn-edit"
                  onClick={() => handleEdit(banner)}
                  title="Edit"
                >
                  <i className="fas fa-edit"></i>
                </button>
                <button
                  className="btn-icon btn-delete"
                  onClick={() => handleDelete(banner._id)}
                  title="Delete"
                >
                  <i className="fas fa-trash"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingBanner ? "Edit Banner" : "Add New Banner"}</h2>
              <button
                className="modal-close"
                onClick={() => setShowModal(false)}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Title *</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>Subtitle</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.subtitle}
                  onChange={(e) =>
                    setFormData({ ...formData, subtitle: e.target.value })
                  }
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  className="form-control"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  rows="3"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Link URL</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="/products/category"
                    value={formData.link}
                    onChange={(e) =>
                      setFormData({ ...formData, link: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label>Button Text</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.buttonText}
                    onChange={(e) =>
                      setFormData({ ...formData, buttonText: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Position *</label>
                  <select
                    className="form-control"
                    value={formData.position}
                    onChange={(e) =>
                      setFormData({ ...formData, position: e.target.value })
                    }
                    required
                  >
                    {positions.map((pos) => (
                      <option key={pos} value={pos}>
                        {pos.charAt(0).toUpperCase() + pos.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Order</label>
                  <input
                    type="number"
                    className="form-control"
                    value={formData.order}
                    onChange={(e) =>
                      setFormData({ ...formData, order: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) =>
                      setFormData({ ...formData, isActive: e.target.checked })
                    }
                  />
                  <span>Active</span>
                </label>
              </div>

              <div className="form-group">
                <label>Banner Image {!editingBanner && "*"}</label>
                <input
                  type="file"
                  className="form-control"
                  accept="image/*"
                  onChange={(e) =>
                    setFormData({ ...formData, image: e.target.files[0] })
                  }
                  required={!editingBanner}
                />
                <small>Recommended size: 1920x600px for hero banners</small>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingBanner ? "Update Banner" : "Create Banner"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminBanners;
