import sgMail from "@sendgrid/mail";
import { config } from "dotenv";

config();

sgMail.setApiKey(process.env.SENDGRID_API_KEY!);

export class EmailService {
  static async sendOrderConfirmation(
    order: any,
    orderItems: any[],
    userEmail: string,
    userName: string
  ): Promise<void> {
    const msg = {
      to: userEmail,
      from: process.env.SENDGRID_FROM_EMAIL!,
      subject: "Order Confirmation",
      html: `
        <h2>Order Confirmation</h2>
        <p>Hello ${userName},</p>
        <p>Thank you for your order! Your order #${
          order.id
        } has been confirmed.</p>
        <h3>Order Details:</h3>
        <ul>
          ${orderItems
            .map(
              (item) => `
            <li>${item.product.name} x ${
                item.quantity
              } - ${item.unitPrice.toLocaleString()} RWF</li>
          `
            )
            .join("")}
        </ul>
        <p><strong>Total: ${order.totalAmount.toLocaleString()} RWF</strong></p>
        <p>We'll send you another email when your order ships.</p>
      `,
    };

    await sgMail.send(msg);
  }

  static async sendPasswordReset(
    userEmail: string,
    resetToken: string
  ): Promise<void> {
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;

    const msg = {
      to: userEmail,
      from: process.env.SENDGRID_FROM_EMAIL!,
      subject: "Password Reset Request",
      html: `
        <h2>Password Reset Request</h2>
        <p>You requested a password reset. Click the link below to reset your password:</p>
        <a href="${resetUrl}">Reset Password</a>
        <p>This link will expire in 1 hour.</p>
        <p>If you didn't request this, please ignore this email.</p>
      `,
    };

    await sgMail.send(msg);
  }

  static async sendAdminNotification(
    order: any,
    orderItems: any[]
  ): Promise<void> {
    const msg = {
      to: process.env.ADMIN_EMAIL!,
      from: process.env.SENDGRID_FROM_EMAIL!,
      subject: "New Order Received",
      html: `
        <h2>New Order Received</h2>
        <p>Order #${order.id} has been placed.</p>
        <h3>Order Details:</h3>
        <ul>
          ${orderItems
            .map(
              (item) => `
            <li>${item.product.name} x ${
                item.quantity
              } - ${item.unitPrice.toLocaleString()} RWF</li>
          `
            )
            .join("")}
        </ul>
        <p><strong>Total: ${order.totalAmount.toLocaleString()} RWF</strong></p>
      `,
    };

    await sgMail.send(msg);
  }
}
