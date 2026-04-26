import express from "express";
import {
  register,
  login,
  logout,
  getMe,
} from "../controllers/authController.js";
import { authenticate } from "../middleware/auth.js";
import {
  loginRateLimiter,
  registerRateLimiter,
} from "../middleware/rateLimit.js";

const router = express.Router();

router.post("/register", registerRateLimiter, register);
router.post("/login", loginRateLimiter, login);
router.post("/logout", authenticate, logout);
router.get("/me", authenticate, getMe);

export default router;
