import { Request, Response, NextFunction } from "express";
import { OrderService } from "../services/order.service";
import { ResponseHelper } from "../utils/response";
import {
  CreateOrderDto,
  OrderQueryDto,
  UpdateOrderStatusDto,
} from "../dto/order.dto";

export class OrderController {
  static async createOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = (req as any).user.id;
      const orderData: CreateOrderDto = req.body;

      const order = await OrderService.createOrder(userId, orderData);

      return ResponseHelper.created(
        res,
        { order },
        "Order created successfully"
      );
    } catch (error) {
      next(error);
    }
  }

  static async getUserOrders(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = (req as any).user.id;
      const filters: OrderQueryDto = req.query;

      const result = await OrderService.getUserOrders(userId, filters);

      return ResponseHelper.paginated(res, result.orders, result.pagination);
    } catch (error) {
      next(error);
    }
  }

  static async getOrderById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const userId = (req as any).user.id;

      const order = await OrderService.getOrderById(id, userId);

      return ResponseHelper.success(res, { order });
    } catch (error) {
      next(error);
    }
  }

  static async updateOrderStatus(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { id } = req.params;
      const { status } = req.body;

      const order = await OrderService.updateOrderStatus(id, status as any);

      return ResponseHelper.success(
        res,
        { order },
        "Order status updated successfully"
      );
    } catch (error) {
      next(error);
    }
  }

  static async getAllOrders(req: Request, res: Response, next: NextFunction) {
    try {
      const filters: OrderQueryDto = req.query;

      const result = await OrderService.getAllOrders(filters);

      return ResponseHelper.paginated(res, result.orders, result.pagination);
    } catch (error) {
      next(error);
    }
  }
}
