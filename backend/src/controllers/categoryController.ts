import { Request, Response, NextFunction } from "express";
import { AppDataSource } from "../config/database";
import { Category } from "../entities/Category";
import { ResponseHelper } from "../utils/response";
import { CreateCategoryDto, UpdateCategoryDto } from "../dto/category.dto";

export class CategoryController {
  static async getAllCategories(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const categoryRepository = AppDataSource.getRepository(Category);
      const categories = await categoryRepository.find({
        relations: ["products"],
        order: { name: "ASC" },
      });

      return ResponseHelper.success(res, { categories });
    } catch (error) {
      next(error);
    }
  }

  static async getCategoryById(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { id } = req.params;
      const categoryRepository = AppDataSource.getRepository(Category);

      const category = await categoryRepository.findOne({
        where: { id },
        relations: ["products"],
      });

      if (!category) {
        return ResponseHelper.notFound(res, "Category not found");
      }

      return ResponseHelper.success(res, { category });
    } catch (error) {
      next(error);
    }
  }

  static async createCategory(req: Request, res: Response, next: NextFunction) {
    try {
      const { name }: CreateCategoryDto = req.body;
      const categoryRepository = AppDataSource.getRepository(Category);

      // Check if category already exists
      const existingCategory = await categoryRepository.findOne({
        where: { name },
      });
      if (existingCategory) {
        return ResponseHelper.conflict(res, "Category already exists");
      }

      const category = categoryRepository.create({ name });
      await categoryRepository.save(category);

      return ResponseHelper.created(
        res,
        { category },
        "Category created successfully"
      );
    } catch (error) {
      next(error);
    }
  }

  static async updateCategory(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { name }: UpdateCategoryDto = req.body;
      const categoryRepository = AppDataSource.getRepository(Category);

      const category = await categoryRepository.findOne({ where: { id } });
      if (!category) {
        return ResponseHelper.notFound(res, "Category not found");
      }

      // Check if new name already exists (excluding current category)
      if (name && name !== category.name) {
        const existingCategory = await categoryRepository.findOne({
          where: { name },
        });
        if (existingCategory) {
          return ResponseHelper.conflict(
            res,
            "Category with this name already exists"
          );
        }
      }

      category.name = name || category.name;
      await categoryRepository.save(category);

      return ResponseHelper.success(
        res,
        { category },
        "Category updated successfully"
      );
    } catch (error) {
      next(error);
    }
  }

  static async deleteCategory(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const categoryRepository = AppDataSource.getRepository(Category);

      const category = await categoryRepository.findOne({
        where: { id },
        relations: ["products"],
      });

      if (!category) {
        return ResponseHelper.notFound(res, "Category not found");
      }

      // Check if category has products
      if (category.products && category.products.length > 0) {
        return ResponseHelper.badRequest(
          res,
          "Cannot delete category with existing products"
        );
      }

      await categoryRepository.remove(category);

      return ResponseHelper.success(res, null, "Category deleted successfully");
    } catch (error) {
      next(error);
    }
  }
}
