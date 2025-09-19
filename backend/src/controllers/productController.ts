import { Request, Response, NextFunction } from "express";
import { ProductService } from "../services/product.service";
import { ResponseHelper } from "../utils/response";
import {
  CreateProductDto,
  UpdateProductDto,
  ProductQueryDto,
} from "../dto/product.dto";

export class ProductController {
  static async getAllProducts(req: Request, res: Response, next: NextFunction) {
    try {
      const filters: ProductQueryDto = req.query;
      const result = await ProductService.getAllProducts(filters);

      return ResponseHelper.paginated(res, result.products, result.pagination);
    } catch (error) {
      next(error);
    }
  }

  static async getProductById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const product = await ProductService.getProductById(id);

      return ResponseHelper.success(res, { product });
    } catch (error) {
      next(error);
    }
  }

  static async createProduct(req: Request, res: Response, next: NextFunction) {
    try {
      const productData: CreateProductDto = req.body;
      const images = req.files as Express.Multer.File[];

      const product = await ProductService.createProduct(productData, images);

      return ResponseHelper.created(
        res,
        { product },
        "Product created successfully"
      );
    } catch (error) {
      next(error);
    }
  }

  static async updateProduct(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const productData: UpdateProductDto = req.body;
      const newImages = req.files as Express.Multer.File[];

      const product = await ProductService.updateProduct(
        id,
        productData,
        newImages
      );

      return ResponseHelper.success(
        res,
        { product },
        "Product updated successfully"
      );
    } catch (error) {
      next(error);
    }
  }

  static async deleteProduct(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      await ProductService.deleteProduct(id);

      return ResponseHelper.success(res, null, "Product deleted successfully");
    } catch (error) {
      next(error);
    }
  }
}
