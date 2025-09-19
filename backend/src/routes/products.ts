import { Router } from "express";
import multer from "multer";
import { ProductController } from "../controllers/productController";
import { authenticate, authorize } from "../middlewares/auth";
import { validateRequest, validateQuery } from "../utils/validation";
import {
  CreateProductDto,
  UpdateProductDto,
  ProductQueryDto,
} from "../dto/product.dto";
import { UserRole } from "../entities/User";

const router = Router();

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(), // Use memory storage for direct upload to Cloudinary
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  },
});

// Public routes
router.get(
  "/",
  validateQuery(ProductQueryDto),
  ProductController.getAllProducts
);
router.get("/:id", ProductController.getProductById);

// Admin only routes
router.post(
  "/",
  authenticate,
  authorize([UserRole.ADMIN]),
  upload.array("images", 5),
  validateRequest(CreateProductDto),
  ProductController.createProduct
);

router.put(
  "/:id",
  authenticate,
  authorize([UserRole.ADMIN]),
  upload.array("images", 5),
  validateRequest(UpdateProductDto),
  ProductController.updateProduct
);

router.delete(
  "/:id",
  authenticate,
  authorize([UserRole.ADMIN]),
  ProductController.deleteProduct
);

export default router;
