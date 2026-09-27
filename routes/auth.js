import { Router } from "express";
import { body } from "express-validator";
import { register, login } from "../controllers/authController.js";
import validate from "../middleware/validate.js";

const router = Router();

router.post(
  "/register",
  [
    body("name").trim().notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email is required"),
    body("password")
      .isLength({ min: 8 })
      .withMessage("Password must be at least 8 characters"),
    body("language").optional().isIn(["en", "hi", "mr", "ta", "te", "kn", "bn", "gu"]),
    body("municipality").optional().trim().notEmpty(),
  ],
  validate,
  register
);

router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Valid email is required"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  validate,
  login
);

export default router;
