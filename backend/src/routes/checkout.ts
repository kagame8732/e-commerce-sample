import { Router } from "express";
import { CheckoutController } from "../controllers/checkoutController";
import { WebhookController } from "../controllers/webhookController";
import { authenticate } from "../middlewares/auth";
import { validateRequest } from "../utils/validation";
import { CreatePaymentIntentDto, ConfirmPaymentDto } from "../dto/order.dto";

const router = Router();

// Webhook route (no authentication required)
router.post("/webhook", WebhookController.handleStripeWebhook);

// Protected routes
router.post(
  "/create-payment-intent",
  authenticate,
  validateRequest(CreatePaymentIntentDto),
  CheckoutController.createPaymentIntent
);

router.post(
  "/confirm-payment",
  authenticate,
  validateRequest(ConfirmPaymentDto),
  CheckoutController.confirmPayment
);

export default router;
