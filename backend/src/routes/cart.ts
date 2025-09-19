import { Router } from "express";
import { CartController } from "../controllers/cartController";
import { authenticate } from "../middlewares/auth";

const router = Router();

// All cart routes require authentication
router.use(authenticate);

router.post("/add", CartController.addToCart);
router.delete("/remove/:productId", CartController.removeFromCart);
router.put("/update/:productId", CartController.updateCartItem);
router.get("/", CartController.getCart);

export default router;
