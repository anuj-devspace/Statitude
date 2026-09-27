import { Router } from "express";
import { body } from "express-validator";
import { chatWithBot, getChatStatus } from "../controllers/chatController.js";
import validate from "../middleware/validate.js";

const router = Router();

// Check if Gemini AI is configured
router.get("/status", getChatStatus);

// Post citizen query to CivicBot AI
router.post(
  "/",
  [
    body("message")
      .trim()
      .notEmpty()
      .withMessage("Message is required"),
    body("history").optional().isArray(),
    body("taskId").optional().isString(),
    body("municipality").optional().isString(),
  ],
  validate,
  chatWithBot
);

export default router;
