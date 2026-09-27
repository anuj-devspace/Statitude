import { Router } from "express";
import { body } from "express-validator";
import {
  submitFeedback,
  listFeedback,
  updateFeedback,
} from "../controllers/feedbackController.js";
import { authenticate, requireAdmin } from "../middleware/auth.js";
import validate from "../middleware/validate.js";

const router = Router();

// User feedback submission
router.post(
  "/feedback",
  authenticate,
  [
    body("taskId").isMongoId().withMessage("Valid taskId is required"),
    body("stepId").optional(),
    body("rating")
      .isInt({ min: 1, max: 5 })
      .withMessage("Rating must be 1–5"),
    body("comment").optional().isString().isLength({ max: 2000 }),
    body("flaggedOutdated").optional().isBoolean(),
  ],
  validate,
  submitFeedback
);

// Admin feedback management
router.get("/admin/feedback", authenticate, requireAdmin, listFeedback);

router.patch(
  "/admin/feedback/:id",
  authenticate,
  requireAdmin,
  [
    body("status")
      .isIn(["pending", "reviewed"])
      .withMessage('Status must be "pending" or "reviewed"'),
  ],
  validate,
  updateFeedback
);

export default router;
