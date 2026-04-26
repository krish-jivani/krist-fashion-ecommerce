import express from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import { authenticate, authorize } from "../middleware/auth.js";
import {
  getDashboardStats,
  getAllProductsAdmin,
  createProduct,
  updateProduct,
  deleteProduct,
  getAllBanners,
  createBanner,
  updateBanner,
  deleteBanner,
  getAllOrdersAdmin,
  updateOrderStatus,
  getAllUsersAdmin,
  updateUserRole,
  deleteUser,
} from "../controllers/adminController.js";

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../public/uploads"));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp|avif|svg|bmp|tiff|ico/;
    const extname = allowedTypes.test(
      path.extname(file.originalname).toLowerCase(),
    );
    const mimetype =
      /image\/(jpeg|jpg|png|gif|webp|avif|svg\+xml|bmp|tiff|x-icon)/.test(
        file.mimetype,
      );

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  },
});

// All routes require authentication and admin role
router.use(authenticate, authorize("admin"));

// ============= DASHBOARD =============
router.get("/dashboard", getDashboardStats);

// ============= PRODUCTS =============
router.get("/products", getAllProductsAdmin);
router.post("/products", upload.array("images"), createProduct);
router.put("/products/:id", upload.array("images"), updateProduct);
router.delete("/products/:id", deleteProduct);

// ============= BANNERS =============
router.get("/banners", getAllBanners);
router.post("/banners", upload.single("image"), createBanner);
router.put("/banners/:id", upload.single("image"), updateBanner);
router.delete("/banners/:id", deleteBanner);

// ============= ORDERS =============
router.get("/orders", getAllOrdersAdmin);
router.put("/orders/:id/status", updateOrderStatus);

// ============= USERS =============
router.get("/users", getAllUsersAdmin);
router.put("/users/:id/role", updateUserRole);
router.delete("/users/:id", deleteUser);

export default router;
