import { Router } from "express";
import { CategoryController } from "../controllers/categoryController";
import { authenticate, authorize } from "../middlewares/auth";
import { validateRequest } from "../utils/validation";
import { CreateCategoryDto, UpdateCategoryDto } from "../dto/category.dto";
import { UserRole } from "../entities/User";

const router = Router();

// Public routes
router.get("/", CategoryController.getAllCategories);
router.get("/:id", CategoryController.getCategoryById);

// Admin only routes
router.post(
  "/",
  authenticate,
  authorize([UserRole.ADMIN]),
  validateRequest(CreateCategoryDto),
  CategoryController.createCategory
);

router.put(
  "/:id",
  authenticate,
  authorize([UserRole.ADMIN]),
  validateRequest(UpdateCategoryDto),
  CategoryController.updateCategory
);

router.delete(
  "/:id",
  authenticate,
  authorize([UserRole.ADMIN]),
  CategoryController.deleteCategory
);

export default router;
