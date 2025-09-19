import { AppDataSource } from "../config/database";
import { Order, OrderStatus } from "../entities/Order";
import { OrderItem } from "../entities/OrderItem";
import { Product } from "../entities/Product";
import { Payment, PaymentStatus } from "../entities/Payment";
import { User } from "../entities/User";
import {
  NotFoundError,
  BadRequestError,
  InternalServerError,
} from "../types/errors";
import { CreateOrderDto, OrderQueryDto } from "../dto/order.dto";
import { EmailService } from "./email";
import logger from "../utils/logger";

export class OrderService {
  private static orderRepository = AppDataSource.getRepository(Order);
  private static orderItemRepository = AppDataSource.getRepository(OrderItem);
  private static productRepository = AppDataSource.getRepository(Product);
  private static paymentRepository = AppDataSource.getRepository(Payment);
  private static userRepository = AppDataSource.getRepository(User);

  static async createOrder(
    userId: string,
    orderData: CreateOrderDto
  ): Promise<Order> {
    const { items, paymentIntentId } = orderData;

    if (!items || items.length === 0) {
      throw new BadRequestError("Order must contain at least one item");
    }

    const queryRunner = AppDataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      let totalAmount = 0;
      const productsInOrder: Product[] = [];

      for (const item of items) {
        const product = await queryRunner.manager.findOne(Product, {
          where: { id: item.productId },
        });

        if (!product) {
          throw new NotFoundError(`Product with ID ${item.productId}`);
        }

        if (product.stock < item.quantity) {
          throw new BadRequestError(
            `Insufficient stock for product ${product.name}. Available: ${product.stock}`
          );
        }

        totalAmount += product.price * item.quantity;
        productsInOrder.push(product);
      }

      const order = queryRunner.manager.create(Order, {
        userId,
        totalAmount,
        status: OrderStatus.PENDING,
        paymentIntentId,
      });
      const savedOrder = await queryRunner.manager.save(order);

      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const product = productsInOrder[i];

        const orderItem = queryRunner.manager.create(OrderItem, {
          orderId: savedOrder.id,
          productId: product.id,
          quantity: item.quantity,
          unitPrice: product.price,
        });
        await queryRunner.manager.save(orderItem);

        // Decrease product stock
        product.stock -= item.quantity;
        await queryRunner.manager.save(product);
      }

      const payment = queryRunner.manager.create(Payment, {
        orderId: savedOrder.id,
        amount: totalAmount,
        status: PaymentStatus.PENDING,
        stripePaymentId: paymentIntentId,
      });
      await queryRunner.manager.save(payment);

      await queryRunner.commitTransaction();

      // Send confirmation email (non-blocking)
      this.sendOrderConfirmationEmail(savedOrder.id).catch((error) => {
        logger.error("Failed to send order confirmation email:", error);
      });

      return savedOrder;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      logger.error("Error creating order:", error);
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  static async getUserOrders(
    userId: string,
    filters: OrderQueryDto
  ): Promise<{
    orders: Order[];
    pagination: { page: number; limit: number; total: number; pages: number };
  }> {
    const { page = 1, limit = 10, status } = filters;

    const queryBuilder = this.orderRepository
      .createQueryBuilder("order")
      .leftJoinAndSelect("order.orderItems", "orderItems")
      .leftJoinAndSelect("orderItems.product", "product")
      .where("order.userId = :userId", { userId });

    if (status) {
      queryBuilder.andWhere("order.status = :status", { status });
    }

    queryBuilder
      .orderBy("order.createdAt", "DESC")
      .skip((Number(page) - 1) * Number(limit))
      .take(Number(limit));

    const [orders, total] = await queryBuilder.getManyAndCount();

    return {
      orders,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
      },
    };
  }

  static async getOrderById(id: string, userId: string): Promise<Order> {
    const order = await this.orderRepository.findOne({
      where: { id, userId },
      relations: ["orderItems", "orderItems.product", "payments"],
    });

    if (!order) {
      throw new NotFoundError("Order");
    }

    return order;
  }

  static async updateOrderStatus(
    id: string,
    status: OrderStatus
  ): Promise<Order> {
    const order = await this.orderRepository.findOne({ where: { id } });

    if (!order) {
      throw new NotFoundError("Order");
    }

    order.status = status;
    await this.orderRepository.save(order);

    return order;
  }

  static async getAllOrders(
    filters: OrderQueryDto
  ): Promise<{
    orders: Order[];
    pagination: { page: number; limit: number; total: number; pages: number };
  }> {
    const { page = 1, limit = 10, status, userId } = filters;

    const queryBuilder = this.orderRepository
      .createQueryBuilder("order")
      .leftJoinAndSelect("order.user", "user")
      .leftJoinAndSelect("order.orderItems", "orderItems")
      .leftJoinAndSelect("orderItems.product", "product");

    if (status) {
      queryBuilder.andWhere("order.status = :status", { status });
    }

    if (userId) {
      queryBuilder.andWhere("order.userId = :userId", { userId });
    }

    queryBuilder
      .orderBy("order.createdAt", "DESC")
      .skip((Number(page) - 1) * Number(limit))
      .take(Number(limit));

    const [orders, total] = await queryBuilder.getManyAndCount();

    return {
      orders,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
      },
    };
  }

  private static async sendOrderConfirmationEmail(
    orderId: string
  ): Promise<void> {
    try {
      const order = await this.orderRepository.findOne({
        where: { id: orderId },
        relations: ["orderItems", "orderItems.product", "user"],
      });

      if (order && order.user) {
        await EmailService.sendOrderConfirmation(
          order,
          order.orderItems,
          order.user.email,
          order.user.name
        );
        await EmailService.sendAdminNotification(order, order.orderItems);
      }
    } catch (error) {
      logger.error("Email sending failed:", error);
    }
  }
}
