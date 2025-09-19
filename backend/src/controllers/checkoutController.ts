import { Request, Response, NextFunction } from "express";
import { StripeService } from "../services/stripe";
import { ResponseHelper } from "../utils/response";
import { CreatePaymentIntentDto, ConfirmPaymentDto } from "../dto/order.dto";

export class CheckoutController {
  static async createPaymentIntent(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { items }: CreatePaymentIntentDto = req.body;

      // Calculate total amount
      let totalAmount = 0;
      for (const item of items) {
        // In a real application, you would fetch the product price from the database
        totalAmount += item.quantity * 100; // Placeholder price
      }

      const paymentIntent = await StripeService.createPaymentIntent(
        totalAmount
      );

      return ResponseHelper.success(
        res,
        {
          clientSecret: paymentIntent.client_secret,
          paymentIntentId: paymentIntent.id,
        },
        "Payment intent created"
      );
    } catch (error) {
      next(error);
    }
  }

  static async confirmPayment(req: Request, res: Response, next: NextFunction) {
    try {
      const { paymentIntentId }: ConfirmPaymentDto = req.body;

      const paymentIntent = await StripeService.confirmPaymentIntent(
        paymentIntentId
      );

      return ResponseHelper.success(
        res,
        {
          paymentIntent,
        },
        "Payment confirmed"
      );
    } catch (error) {
      next(error);
    }
  }
}
