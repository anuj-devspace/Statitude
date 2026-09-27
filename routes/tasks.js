import { Router } from "express";
import { body } from "express-validator";
import {
  searchTasks,
  getRecommendations,
  getMunicipalities,
  getTaskById,
  getTaskMap,
  getMultiTaskRoute,
  createTask,
  updateTask,
  getAllTasks,
} from "../controllers/taskController.js";
import { authenticate, requireAdmin } from "../middleware/auth.js";
import validate from "../middleware/validate.js";

const router = Router();

// Public
router.get("/", getAllTasks);
router.get("/search", searchTasks);
router.get("/recommendations", getRecommendations);
router.get("/meta/municipalities", getMunicipalities);
router.get("/meta/route", getMultiTaskRoute);
router.get("/:id/map", getTaskMap);
router.get("/:id", getTaskById);

// Admin only
router.post(
  "/",
  authenticate,
  requireAdmin,
  [
    body("title").trim().notEmpty().withMessage("Title is required"),
    body("municipality")
      .trim()
      .notEmpty()
      .withMessage("Municipality is required (e.g. PMC, BMC, PCMC)"),
    body("category").trim().notEmpty().withMessage("Category is required"),
    body("steps")
      .isArray({ min: 1 })
      .withMessage("At least one step is required"),
    body("steps.*.stepId").notEmpty().withMessage("Each step needs a stepId"),
    body("steps.*.title").notEmpty().withMessage("Each step needs a title"),
    body("steps.*.officeType")
      .notEmpty()
      .withMessage("Each step needs an officeType"),
    body("steps.*.address")
      .notEmpty()
      .withMessage("Each step needs an address"),
    body("steps.*.geo.lat").isFloat().withMessage("geo.lat must be a number"),
    body("steps.*.geo.lng").isFloat().withMessage("geo.lng must be a number"),
    body("keywords").optional().isArray(),
  ],
  validate,
  createTask
);

router.patch(
  "/:id",
  authenticate,
  requireAdmin,
  [
    body("title").optional().trim().notEmpty(),
    body("category").optional().trim().notEmpty(),
    body("steps").optional().isArray(),
  ],
  validate,
  updateTask
);

export default router;
