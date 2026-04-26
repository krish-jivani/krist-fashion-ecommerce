import Product from "../models/Product.js";
import Order from "../models/Order.js";
import User from "../models/User.js";
import Banner from "../models/Banner.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ============= DASHBOARD =============
export const getDashboardStats = async (req, res) => {
  try {
    const [totalProducts, totalOrders, totalUsers, totalRevenue] =
      await Promise.all([
        Product.countDocuments(),
        Order.countDocuments(),
        User.countDocuments({ role: "user" }),
        Order.aggregate([
          { $match: { orderStatus: { $ne: "cancelled" } } },
          { $group: { _id: null, total: { $sum: "$total" } } },
        ]),
      ]);

    // Recent orders
    const recentOrders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 })
      .limit(5);

    // Low stock products
    const lowStockProducts = await Product.find({ stock: { $lt: 10 } })
      .sort({ stock: 1 })
      .limit(5);

    // Order status breakdown
    const ordersByStatus = await Order.aggregate([
      { $group: { _id: "$orderStatus", count: { $sum: 1 } } },
    ]);

    res.json({
      stats: {
        totalProducts,
        totalOrders,
        totalUsers,
        totalRevenue: totalRevenue[0]?.total || 0,
      },
      recentOrders,
      lowStockProducts,
      ordersByStatus,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ============= PRODUCTS =============
export const getAllProductsAdmin = async (req, res) => {
  try {
    const { page = 1, limit = 20, search, category, inStock } = req.query;

    const query = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }
    if (category) query.category = category;
    if (inStock !== undefined) {
      query.stock = inStock === "true" ? { $gt: 0 } : 0;
    }

    const products = await Product.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await Product.countDocuments(query);

    res.json({
      products,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      total: count,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const createProduct = async (req, res) => {
  try {
    const productData = {
      name: req.body.name,
      description: req.body.description,
      shortDescription: req.body.shortDescription || "",
      price: Number(req.body.price),
      originalPrice: Number(req.body.originalPrice) || Number(req.body.price),
      discount: Number(req.body.discount) || 0,
      category: req.body.category,
      subcategory: req.body.subcategory,
      stock: Number(req.body.stock),
      brand: req.body.brand || "",
      material: req.body.material || "",
      careInstructions: req.body.careInstructions || "",
      sku: req.body.sku || "",
    };

    // Parse colors if sent as JSON string
    if (req.body.colors) {
      try {
        productData.colors =
          typeof req.body.colors === "string"
            ? JSON.parse(req.body.colors)
            : req.body.colors;
      } catch (e) {
        console.error("Error parsing colors:", e);
        productData.colors = [];
      }
    } else {
      productData.colors = [];
    }

    // Parse sizes if sent as JSON string
    if (req.body.sizes) {
      try {
        productData.sizes =
          typeof req.body.sizes === "string"
            ? JSON.parse(req.body.sizes)
            : req.body.sizes;
      } catch (e) {
        console.error("Error parsing sizes:", e);
        productData.sizes = [];
      }
    } else {
      productData.sizes = [];
    }

    // Parse specifications if sent as JSON string
    if (req.body.specifications) {
      try {
        productData.specifications =
          typeof req.body.specifications === "string"
            ? JSON.parse(req.body.specifications)
            : req.body.specifications;
      } catch (e) {
        console.error("Error parsing specifications:", e);
        productData.specifications = {};
      }
    } else {
      productData.specifications = {};
    }

    // Handle images with colors
    if (req.files && req.files.length > 0) {
      productData.images = req.files.map((file, index) => ({
        url: `/uploads/${file.filename}`,
        alt: req.body.name || "Product image",
        color: req.body[`imageColor_${index}`] || "default",
      }));
    } else {
      productData.images = [];
    }

    const product = await Product.create(productData);
    res.status(201).json({ message: "Product created successfully", product });
  } catch (error) {
    console.error("Create product error:", error);
    console.error("Error stack:", error.stack);
    res.status(500).json({
      message: "Server error",
      error: error.message,
      details: error.errors
        ? Object.keys(error.errors).map((key) => ({
            field: key,
            message: error.errors[key].message,
          }))
        : undefined,
    });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = {
      name: req.body.name,
      description: req.body.description,
      shortDescription: req.body.shortDescription || "",
      price: req.body.price !== undefined ? Number(req.body.price) : undefined,
      originalPrice:
        req.body.originalPrice !== undefined
          ? Number(req.body.originalPrice)
          : undefined,
      discount:
        req.body.discount !== undefined ? Number(req.body.discount) : undefined,
      category: req.body.category,
      subcategory: req.body.subcategory,
      stock: req.body.stock !== undefined ? Number(req.body.stock) : undefined,
      brand: req.body.brand || "",
      material: req.body.material || "",
      careInstructions: req.body.careInstructions || "",
      sku: req.body.sku || "",
    };

    // Parse colors if sent as JSON string
    if (req.body.colors) {
      try {
        updateData.colors =
          typeof req.body.colors === "string"
            ? JSON.parse(req.body.colors)
            : req.body.colors;
      } catch (e) {
        console.error("Error parsing colors:", e);
        updateData.colors = [];
      }
    }

    // Parse sizes if sent as JSON string
    if (req.body.sizes) {
      try {
        updateData.sizes =
          typeof req.body.sizes === "string"
            ? JSON.parse(req.body.sizes)
            : req.body.sizes;
      } catch (e) {
        console.error("Error parsing sizes:", e);
        updateData.sizes = [];
      }
    }

    // Parse specifications if sent as JSON string
    if (req.body.specifications) {
      try {
        updateData.specifications =
          typeof req.body.specifications === "string"
            ? JSON.parse(req.body.specifications)
            : req.body.specifications;
      } catch (e) {
        console.error("Error parsing specifications:", e);
        updateData.specifications = {};
      }
    }

    if (req.files && req.files.length > 0) {
      updateData.images = req.files.map((file, index) => ({
        url: `/uploads/${file.filename}`,
        alt: req.body.name || "Product image",
        color: req.body[`imageColor_${index}`] || "default",
      }));
    }

    // Remove undefined fields so we don't overwrite existing values
    Object.keys(updateData).forEach((key) => {
      if (updateData[key] === undefined) {
        delete updateData[key];
      }
    });

    const product = await Product.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product updated successfully", product });
  } catch (error) {
    console.error("Update product error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Delete associated images
    if (product.images && product.images.length > 0) {
      product.images.forEach((image) => {
        const imageUrl = typeof image === "string" ? image : image.url;
        if (imageUrl) {
          const imagePath = path.join(__dirname, "../public", imageUrl);
          if (fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
          }
        }
      });
    }

    await Product.findByIdAndDelete(id);
    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error("Delete product error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ============= BANNERS =============
export const getAllBanners = async (req, res) => {
  try {
    const banners = await Banner.find().sort({ order: 1, createdAt: -1 });
    res.json(banners);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const createBanner = async (req, res) => {
  try {
    const bannerData = {
      ...req.body,
      image: req.file ? `/uploads/${req.file.filename}` : null,
    };

    const banner = await Banner.create(bannerData);
    res.status(201).json({ message: "Banner created successfully", banner });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const updateBanner = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };

    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    }

    const banner = await Banner.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!banner) {
      return res.status(404).json({ message: "Banner not found" });
    }

    res.json({ message: "Banner updated successfully", banner });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const deleteBanner = async (req, res) => {
  try {
    const { id } = req.params;
    const banner = await Banner.findById(id);

    if (!banner) {
      return res.status(404).json({ message: "Banner not found" });
    }

    // Delete associated image
    if (banner.image) {
      const imagePath = path.join(__dirname, "../public", banner.image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await Banner.findByIdAndDelete(id);
    res.json({ message: "Banner deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ============= ORDERS =============
export const getAllOrdersAdmin = async (req, res) => {
  try {
    const { page = 1, limit = 20, status, search } = req.query;

    const query = {};
    if (status) query.orderStatus = status;
    if (search) {
      const users = await User.find({
        $or: [
          { name: { $regex: search, $options: "i" } },
          { email: { $regex: search, $options: "i" } },
        ],
      }).select("_id");
      query.user = { $in: users.map((u) => u._id) };
    }

    const orders = await Order.find(query)
      .populate("user", "name email")
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await Order.countDocuments(query);

    res.json({
      orders,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      total: count,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { orderStatus, paymentStatus, status } = req.body;
    const update = {};
    if (orderStatus) update.orderStatus = orderStatus;
    if (!orderStatus && status) update.orderStatus = status;
    if (paymentStatus) update.paymentStatus = paymentStatus;

    const order = await Order.findByIdAndUpdate(id, update, {
      new: true,
      runValidators: true,
    }).populate("user", "name email");

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json({ message: "Order status updated successfully", order });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ============= USERS =============
export const getAllUsersAdmin = async (req, res) => {
  try {
    const { page = 1, limit = 20, search, role } = req.query;

    const query = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }
    if (role) query.role = role;

    const users = await User.find(query)
      .select("-password")
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await User.countDocuments(query);

    res.json({
      users,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      total: count,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const updateUserRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    const user = await User.findByIdAndUpdate(
      id,
      { role },
      { new: true, runValidators: true },
    ).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User role updated successfully", user });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.role === "admin") {
      return res.status(403).json({ message: "Cannot delete admin users" });
    }

    await User.findByIdAndDelete(id);
    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
