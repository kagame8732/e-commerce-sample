import { Request, Response, NextFunction } from "express";
import { StripeService } from "../services/stripe";
import { AppDataSource } from "../config/database";
import { Payment, PaymentStatus } from "../entities/Payment";
import { Order, OrderStatus } from "../entities/Order";
import { ResponseHelper } from "../utils/response";

export class WebhookController {
  static async handleStripeWebhook(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const sig = req.headers["stripe-signature"] as string;
      const body = req.body;

      let event;

      try {
        event = StripeService.constructWebhookEvent(body, sig);
      } catch (err) {
        return ResponseHelper.badRequest(res, "Invalid webhook signature");
      }

      const paymentRepository = AppDataSource.getRepository(Payment);
      const orderRepository = AppDataSource.getRepository(Order);

      switch (event.type) {
        case "payment_intent.succeeded":
          const paymentIntent = event.data.object;

          // Find the payment record
          const payment = await paymentRepository.findOne({
            where: { stripePaymentId: paymentIntent.id },
            relations: ["order"],
          });

          if (payment) {
            // Update payment status
            payment.status = PaymentStatus.COMPLETED;
            await paymentRepository.save(payment);

            // Update order status
            if (payment.order) {
              payment.order.status = OrderStatus.CONFIRMED;
              await orderRepository.save(payment.order);
            }
          }
          break;

        case "payment_intent.payment_failed":
          const failedPaymentIntent = event.data.object;

          const failedPayment = await paymentRepository.findOne({
            where: { stripePaymentId: failedPaymentIntent.id },
            relations: ["order"],
          });

          if (failedPayment) {
            // Update payment status
            failedPayment.status = PaymentStatus.FAILED;
            await paymentRepository.save(failedPayment);

            // Update order status
            if (failedPayment.order) {
              failedPayment.order.status = OrderStatus.CANCELLED;
              await orderRepository.save(failedPayment.order);
            }
          }
          break;

        default:
          console.log(`Unhandled event type ${event.type}`);
      }

      return ResponseHelper.success(res, null, "Webhook processed");
    } catch (error) {
      next(error);
    }
  }
}
