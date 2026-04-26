import { useState, useEffect } from "react";
import {
  getProductsAdmin,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../../api/adminService";
import { FaEdit, FaPlus, FaTimes, FaTrash } from "react-icons/fa";
import "./AdminProducts.css";
import { formatINR } from "../../utils/currency";
import { resolveImageUrl } from "../../utils/imageUtils";

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    shortDescription: "",
    price: "",
    originalPrice: "",
    discount: "",
    category: "",
    subcategory: "",
    stock: "",
    brand: "",
    material: "",
    colors: [],
    sizes: [],
    images: null,
    specifications: {
      fabric: "",
      fit: "",
      pattern: "",
      sleeve: "",
      neck: "",
      length: "",
      occasion: "",
    },
    careInstructions: "",
    sku: "",
  });
  const [colorInput, setColorInput] = useState({ name: "", hex: "#000000" });
  const [, setSizeInput] = useState("");
  const [imageColors, setImageColors] = useState({});
  const availableSizes = [
    "XS",
    "S",
    "M",
    "L",
    "XL",
    "XXL",
    "32",
    "34",
    "36",
    "38",
    "40",
    "42",
    "44",
  ];

  const categories = [
    "men",
    "women",
    "kids",
    "accessories",
    "footwear",
    "ethnic",
    "sports",
  ];
  const subcategories = {
    men: ["shirts", "tshirts", "jeans", "jackets", "pants", "shorts"],
    women: ["dresses", "tops", "jeans", "sarees", "suits", "lehenga"],
    kids: ["boys", "girls"],
    accessories: ["bags", "watches", "jewelry", "belts", "scarves"],
    footwear: ["shoes", "sandals", "heels", "sneakers"],
    ethnic: ["sarees", "kurtis", "suits", "sherwanis"],
    sports: ["activewear", "shoes", "accessories"],
  };

  useEffect(() => {
    fetchProducts();
  }, [search, category]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await getProductsAdmin({ search, category });
      setProducts(data.products);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();

      // Add basic fields
      data.append("name", formData.name);
      data.append("description", formData.description);
      data.append("shortDescription", formData.shortDescription || "");
      data.append("price", formData.price);
      data.append("originalPrice", formData.originalPrice || formData.price);
      data.append("discount", formData.discount || 0);
      data.append("category", formData.category);
      data.append("subcategory", formData.subcategory);
      data.append("stock", formData.stock);
      data.append("brand", formData.brand || "");
      data.append("material", formData.material || "");
      data.append("careInstructions", formData.careInstructions || "");
      data.append("sku", formData.sku || "");

      // Add colors as JSON
      data.append("colors", JSON.stringify(formData.colors || []));

      // Add sizes as JSON
      data.append("sizes", JSON.stringify(formData.sizes || []));

      // Add specifications as JSON
      const specs = {
        fabric: formData.specifications?.fabric || "",
        fit: formData.specifications?.fit || "",
        pattern: formData.specifications?.pattern || "",
        sleeve: formData.specifications?.sleeve || "",
        neck: formData.specifications?.neck || "",
        length: formData.specifications?.length || "",
        occasion: formData.specifications?.occasion || "",
      };
      data.append("specifications", JSON.stringify(specs));

      // Add images with color mapping
      if (formData.images && formData.images.length > 0) {
        Array.from(formData.images).forEach((file, index) => {
          data.append("images", file);
          data.append(`imageColor_${index}`, imageColors[index] || "default");
        });
      }

      if (editingProduct) {
        await updateProduct(editingProduct._id, data);
        alert("Product updated successfully!");
      } else {
        await createProduct(data);
        alert("Product created successfully!");
      }

      setShowModal(false);
      resetForm();
      fetchProducts();
    } catch (error) {
      console.error("Error saving product:", error);
      const errorMsg = error.response?.data?.details
        ? error.response.data.details
            .map((d) => `${d.field}: ${d.message}`)
            .join(", ")
        : error.response?.data?.message || error.message;
      alert("Failed to save product: " + errorMsg);
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name || "",
      description: product.description || "",
      shortDescription: product.shortDescription || "",
      price: product.price || "",
      originalPrice: product.originalPrice || "",
      discount: product.discount || 0,
      category: product.category || "",
      subcategory: product.subcategory || "",
      stock: product.stock || "",
      brand: product.brand || "",
      material: product.material || "",
      colors: product.colors || [],
      sizes: product.sizes || [],
      images: null,
      specifications: product.specifications || {
        fabric: "",
        fit: "",
        pattern: "",
        sleeve: "",
        neck: "",
        length: "",
        occasion: "",
      },
      careInstructions: product.careInstructions || "",
      sku: product.sku || "",
    });
    setImageColors({});
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;

    try {
      await deleteProduct(id);
      fetchProducts();
    } catch (error) {
      console.error("Error deleting product:", error);
      alert("Failed to delete product");
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      shortDescription: "",
      price: "",
      originalPrice: "",
      discount: "",
      category: "",
      subcategory: "",
      stock: "",
      brand: "",
      material: "",
      colors: [],
      sizes: [],
      images: null,
      specifications: {
        fabric: "",
        fit: "",
        pattern: "",
        sleeve: "",
        neck: "",
        length: "",
        occasion: "",
      },
      careInstructions: "",
      sku: "",
    });
    setEditingProduct(null);
    setColorInput({ name: "", hex: "#000000" });
    setSizeInput("");
    setImageColors({});
  };

  const addColor = () => {
    if (colorInput.name.trim()) {
      setFormData({
        ...formData,
        colors: [...formData.colors, colorInput],
      });
      setColorInput({ name: "", hex: "#000000" });
    }
  };

  const removeColor = (index) => {
    setFormData({
      ...formData,
      colors: formData.colors.filter((_, i) => i !== index),
    });
  };

  const addSize = (size) => {
    if (!formData.sizes.includes(size)) {
      setFormData({
        ...formData,
        sizes: [...formData.sizes, size],
      });
    }
  };

  const removeSize = (size) => {
    setFormData({
      ...formData,
      sizes: formData.sizes.filter((s) => s !== size),
    });
  };

  const toggleSize = (size) => {
    if (formData.sizes.includes(size)) {
      removeSize(size);
    } else {
      addSize(size);
    }
  };

  return (
    <div className="admin-page">
      <div className="page-header">
        <h1>Products Management</h1>
        <p>Manage your product catalog</p>
      </div>

      <div className="page-actions">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-control"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="form-control"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
        >
          <FaPlus />
          Add Product
        </button>
      </div>

      {loading ? (
        <div className="loading">Loading products...</div>
      ) : (
        <div className="card">
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product._id}>
                    <td>
                      <img
                        src={resolveImageUrl(
                          product.images[0]?.url || product.images[0],
                          {
                            placeholder: "/api/placeholder?h=80&w=80",
                          },
                        )}
                        alt={product.name}
                        className="product-thumb"
                      />
                    </td>
                    <td>{product.name}</td>
                    <td>
                      {product.category}/{product.subcategory}
                    </td>
                    <td>{formatINR(product.price)}</td>
                    <td>
                      <span
                        className={`badge ${product.stock > 10 ? "badge-success" : "badge-warning"}`}
                      >
                        {product.stock}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn-icon btn-edit"
                          onClick={() => handleEdit(product)}
                          title="Edit"
                        >
                          <FaEdit />
                        </button>
                        <button
                          className="btn-icon btn-delete"
                          onClick={() => handleDelete(product._id)}
                          title="Delete"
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

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div
            className="modal-content modal-large"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2>{editingProduct ? "Edit Product" : "Add New Product"}</h2>
              <button
                className="modal-close"
                onClick={() => setShowModal(false)}
              >
                <FaTimes />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="product-form">
              {/* Basic Information */}
              <div className="form-section">
                <h3>Basic Information</h3>

                <div className="form-group">
                  <label>Product Name *</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Short Description</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.shortDescription}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        shortDescription: e.target.value,
                      })
                    }
                    maxLength={120}
                  />
                  <small>{formData.shortDescription.length}/120</small>
                </div>

                <div className="form-group">
                  <label>Full Description *</label>
                  <textarea
                    className="form-control"
                    rows={4}
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>SKU</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.sku}
                      onChange={(e) =>
                        setFormData({ ...formData, sku: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>Brand</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.brand}
                      onChange={(e) =>
                        setFormData({ ...formData, brand: e.target.value })
                      }
                    />
                  </div>
                </div>
              </div>

              {/* Pricing & Stock */}
              <div className="form-section">
                <h3>Pricing & Stock</h3>

                <div className="form-row">
                  <div className="form-group">
                    <label>Price (Selling) *</label>
                    <input
                      type="number"
                      step="0.01"
                      className="form-control"
                      value={formData.price}
                      onChange={(e) =>
                        setFormData({ ...formData, price: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Original Price</label>
                    <input
                      type="number"
                      step="0.01"
                      className="form-control"
                      value={formData.originalPrice}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          originalPrice: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>Discount (%)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      className="form-control"
                      value={formData.discount}
                      onChange={(e) =>
                        setFormData({ ...formData, discount: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Stock Quantity *</label>
                  <input
                    type="number"
                    min="0"
                    className="form-control"
                    value={formData.stock}
                    onChange={(e) =>
                      setFormData({ ...formData, stock: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              {/* Category */}
              <div className="form-section">
                <h3>Category</h3>

                <div className="form-row">
                  <div className="form-group">
                    <label>Category *</label>
                    <select
                      className="form-control"
                      value={formData.category}
                      onChange={(e) => {
                        setFormData({
                          ...formData,
                          category: e.target.value,
                          subcategory: "",
                        });
                      }}
                      required
                    >
                      <option value="">Select Category</option>
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat.charAt(0).toUpperCase() + cat.slice(1)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Subcategory *</label>
                    <select
                      className="form-control"
                      value={formData.subcategory}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          subcategory: e.target.value,
                        })
                      }
                      disabled={!formData.category}
                      required
                    >
                      <option value="">Select Subcategory</option>
                      {formData.category &&
                        subcategories[formData.category]?.map((sub) => (
                          <option key={sub} value={sub}>
                            {sub.charAt(0).toUpperCase() + sub.slice(1)}
                          </option>
                        ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Colors */}
              <div className="form-section">
                <h3>Available Colors</h3>

                <div className="color-input-row">
                  <input
                    type="text"
                    placeholder="Color name (e.g., Red, Blue)"
                    value={colorInput.name}
                    onChange={(e) =>
                      setColorInput({ ...colorInput, name: e.target.value })
                    }
                    className="form-control"
                  />
                  <input
                    type="color"
                    value={colorInput.hex}
                    onChange={(e) =>
                      setColorInput({ ...colorInput, hex: e.target.value })
                    }
                    className="color-picker"
                  />
                  <button
                    type="button"
                    className="btn btn-sm btn-secondary"
                    onClick={addColor}
                  >
                    Add Color
                  </button>
                </div>

                <div className="tags-container">
                  {formData.colors.map((color, index) => (
                    <div key={index} className="color-tag">
                      <span
                        className="color-dot"
                        style={{
                          backgroundColor:
                            typeof color === "object" ? color.hex : "#999",
                        }}
                      ></span>
                      <span>
                        {typeof color === "object" ? color.name : color}
                      </span>
                      <button
                        type="button"
                        className="btn-remove"
                        onClick={() => removeColor(index)}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div className="form-section">
                <h3>Available Sizes</h3>
                <p
                  style={{
                    marginBottom: "10px",
                    fontSize: "0.9rem",
                    color: "#666",
                  }}
                >
                  Select sizes available for this product:
                </p>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(80px, 1fr))",
                    gap: "10px",
                  }}
                >
                  {availableSizes.map((size) => (
                    <label
                      key={size}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        padding: "8px 12px",
                        border: formData.sizes.includes(size)
                          ? "2px solid #4f46e5"
                          : "1px solid #ddd",
                        borderRadius: "6px",
                        backgroundColor: formData.sizes.includes(size)
                          ? "#eef2ff"
                          : "transparent",
                        cursor: "pointer",
                        transition: "all 0.2s",
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={formData.sizes.includes(size)}
                        onChange={() => toggleSize(size)}
                        style={{ cursor: "pointer" }}
                      />
                      <span>{size}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Images */}
              <div className="form-section">
                <h3>Product Images (with Color Selection)</h3>
                {editingProduct &&
                  editingProduct.images &&
                  editingProduct.images.length > 0 && (
                    <div
                      style={{
                        marginBottom: "15px",
                        padding: "10px",
                        backgroundColor: "#f3f4f6",
                        borderRadius: "6px",
                      }}
                    >
                      <p
                        style={{
                          marginBottom: "10px",
                          fontWeight: "500",
                          fontSize: "0.9rem",
                        }}
                      >
                        Existing Images ({editingProduct.images.length}):
                      </p>
                      <div
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: "10px",
                        }}
                      >
                        {editingProduct.images.map((img, idx) => (
                          <div
                            key={idx}
                            style={{ textAlign: "center", fontSize: "0.85rem" }}
                          >
                            <img
                              src={
                                img.url?.startsWith("http")
                                  ? img.url
                                  : resolveImageUrl(img.url, {
                                      placeholder: "/api/placeholder?h=60&w=60",
                                    })
                              }
                              alt="existing"
                              style={{
                                width: "60px",
                                height: "60px",
                                objectFit: "cover",
                                borderRadius: "4px",
                              }}
                            />
                            <p style={{ marginTop: "4px", color: "#666" }}>
                              {img.color || "default"}
                            </p>
                          </div>
                        ))}
                      </div>
                      <p
                        style={{
                          marginTop: "10px",
                          fontSize: "0.85rem",
                          color: "#666",
                          fontStyle: "italic",
                        }}
                      >
                        Upload new images below to add more or replace existing
                        ones.
                      </p>
                    </div>
                  )}

                <div className="form-group">
                  <label>
                    Upload New Images {editingProduct ? "(Optional)" : "*"}
                  </label>
                  <input
                    type="file"
                    className="form-control"
                    accept="image/*"
                    multiple
                    onChange={(e) => {
                      setFormData({ ...formData, images: e.target.files });
                      setImageColors({});
                    }}
                    required={!editingProduct}
                  />
                  <small>
                    {editingProduct
                      ? "Upload new images to add to this product. Old images will be kept unless replaced."
                      : "Upload unlimited images. Assign each image to a color variant."}
                  </small>
                </div>

                {formData.images && formData.images.length > 0 && (
                  <div className="image-color-mapping">
                    <h4>Assign Colors to New Images:</h4>
                    {Array.from(formData.images).map((file, index) => (
                      <div key={index} className="image-color-item">
                        <span>
                          {index + 1}. {file.name}
                        </span>
                        <select
                          value={imageColors[index] || "default"}
                          onChange={(e) =>
                            setImageColors({
                              ...imageColors,
                              [index]: e.target.value,
                            })
                          }
                          className="form-control"
                        >
                          <option value="default">Default</option>
                          {formData.colors.map((color, colorIndex) => (
                            <option
                              key={colorIndex}
                              value={
                                typeof color === "object" ? color.name : color
                              }
                            >
                              {typeof color === "object" ? color.name : color}
                            </option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Material & Care */}
              <div className="form-section">
                <h3>Material & Care</h3>

                <div className="form-row">
                  <div className="form-group">
                    <label>Material</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g., Cotton, Polyester, Blend"
                      value={formData.material}
                      onChange={(e) =>
                        setFormData({ ...formData, material: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>Fit</label>
                    <select
                      className="form-control"
                      value={formData.specifications.fit}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          specifications: {
                            ...formData.specifications,
                            fit: e.target.value,
                          },
                        })
                      }
                    >
                      <option value="">Select Fit</option>
                      <option value="Regular">Regular</option>
                      <option value="Slim">Slim</option>
                      <option value="Loose">Loose</option>
                      <option value="Oversized">Oversized</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Fabric Type</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g., Denim, Cotton"
                      value={formData.specifications.fabric}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          specifications: {
                            ...formData.specifications,
                            fabric: e.target.value,
                          },
                        })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>Pattern</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g., Solid, Striped, Printed"
                      value={formData.specifications.pattern}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          specifications: {
                            ...formData.specifications,
                            pattern: e.target.value,
                          },
                        })
                      }
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Care Instructions</label>
                  <textarea
                    className="form-control"
                    rows={2}
                    placeholder="e.g., Machine wash in cold water, tumble dry low"
                    value={formData.careInstructions}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        careInstructions: e.target.value,
                      })
                    }
                  />
                </div>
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
                  {editingProduct ? "Update Product" : "Create Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
