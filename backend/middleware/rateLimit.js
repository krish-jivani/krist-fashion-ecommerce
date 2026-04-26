import rateLimit from "express-rate-limit";

const baseOptions = {
  windowMs: 15 * 60 * 1000,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many attempts. Please try again later." },
};

export const loginRateLimiter = rateLimit({
  ...baseOptions,
  max: 5,
});

export const registerRateLimiter = rateLimit({
  ...baseOptions,
  max: 3,
});
