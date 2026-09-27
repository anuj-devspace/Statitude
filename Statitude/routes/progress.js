import { Router } from "express";
import { body } from "express-validator";
import {
  getProgress,
  updateProgress,
  uploadProof,
} from "../controllers/progressController.js";
import { authenticate } from "../middleware/auth.js";
import validate from "../middleware/validate.js";
import upload from "../middleware/upload.js";

const router = Router();

// All progress routes require authentication
router.use(authenticate);

router.get("/:taskId", getProgress);

router.post(
  "/:taskId",
  [body("stepId").notEmpty().withMessage("stepId is required")],
  validate,
  updateProgress
);

router.post(
  "/:taskId/steps/:stepId/upload",
  upload.single("proof"),
  uploadProof
);

export default router;
