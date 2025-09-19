import { Request, Response, NextFunction } from "express";
import { AppDataSource } from "../config/database";
import { Product } from "../entities/Product";
import { ResponseHelper } from "../utils/response";

export class CartController {
  static async addToCart(req: Request, res: Response, next: NextFunction) {
    try {
      const { productId, quantity } = req.body;
      const productRepository = AppDataSource.getRepository(Product);

      const product = await productRepository.findOne({
        where: { id: productId },
      });
      if (!product) {
        return ResponseHelper.notFound(res, "Product not found");
      }

      if (product.stock < quantity) {
        return ResponseHelper.badRequest(res, "Insufficient stock");
      }

      // In a real application, you would store cart items in a database
      // For now, we'll just return the product information
      return ResponseHelper.success(
        res,
        {
          product: {
            id: product.id,
            name: product.name,
            price: product.price,
            quantity,
            total: product.price * quantity,
          },
        },
        "Item added to cart"
      );
    } catch (error) {
      next(error);
    }
  }

  static async removeFromCart(req: Request, res: Response, next: NextFunction) {
    try {
      const { productId } = req.params;

      // In a real application, you would remove the item from the database
      return ResponseHelper.success(res, null, "Item removed from cart");
    } catch (error) {
      next(error);
    }
  }

  static async updateCartItem(req: Request, res: Response, next: NextFunction) {
    try {
      const { productId } = req.params;
      const { quantity } = req.body;

      // In a real application, you would update the quantity in the database
      return ResponseHelper.success(
        res,
        {
          productId,
          quantity,
        },
        "Cart item updated"
      );
    } catch (error) {
      next(error);
    }
  }

  static async getCart(req: Request, res: Response, next: NextFunction) {
    try {
      // In a real application, you would fetch cart items from the database
      return ResponseHelper.success(
        res,
        {
          items: [],
          total: 0,
        },
        "Cart retrieved"
      );
    } catch (error) {
      next(error);
    }
  }
}
