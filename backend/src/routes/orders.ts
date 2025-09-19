import { Router } from "express";
import { OrderController } from "../controllers/orderController";
import { authenticate, authorize } from "../middlewares/auth";
import { validateRequest, validateQuery } from "../utils/validation";
import {
  CreateOrderDto,
  OrderQueryDto,
  UpdateOrderStatusDto,
} from "../dto/order.dto";
import { UserRole } from "../entities/User";

const router = Router();

// Customer routes
router.post(
  "/",
  authenticate,
  validateRequest(CreateOrderDto),
  OrderController.createOrder
);
router.get(
  "/my-orders",
  authenticate,
  validateQuery(OrderQueryDto),
  OrderController.getUserOrders
);
router.get("/:id", authenticate, OrderController.getOrderById);

// Admin routes
router.get(
  "/",
  authenticate,
  authorize([UserRole.ADMIN]),
  validateQuery(OrderQueryDto),
  OrderController.getAllOrders
);
router.put(
  "/:id/status",
  authenticate,
  authorize([UserRole.ADMIN]),
  validateRequest(UpdateOrderStatusDto),
  OrderController.updateOrderStatus
);

export default router;
