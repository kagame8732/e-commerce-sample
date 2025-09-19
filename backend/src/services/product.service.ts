import { AppDataSource } from "../config/database";
import { Product } from "../entities/Product";
import { Category } from "../entities/Category";
import { NotFoundError, BadRequestError, ConflictError } from "../types/errors";
import {
  CreateProductDto,
  UpdateProductDto,
  ProductQueryDto,
} from "../dto/product.dto";
import { CloudinaryService } from "./cloudinary";
import logger from "../utils/logger";

export class ProductService {
  private static productRepository = AppDataSource.getRepository(Product);
  private static categoryRepository = AppDataSource.getRepository(Category);

  static async getAllProducts(filters: ProductQueryDto): Promise<{
    products: Product[];
    pagination: { page: number; limit: number; total: number; pages: number };
  }> {
    const {
      page = 1,
      limit = 10,
      category,
      search,
      sortBy = "createdAt",
      sortOrder = "DESC",
    } = filters;

    const queryBuilder = this.productRepository
      .createQueryBuilder("product")
      .leftJoinAndSelect("product.category", "category")
      .leftJoinAndSelect("product.orderItems", "orderItems");

    // Apply filters
    if (category) {
      queryBuilder.andWhere("category.id = :categoryId", {
        categoryId: category,
      });
    }

    if (search) {
      queryBuilder.andWhere(
        "(product.name ILIKE :search OR product.description ILIKE :search OR product.sku ILIKE :search)",
        { search: `%${search}%` }
      );
    }

    // Apply sorting
    const validSortFields = ["name", "price", "createdAt", "stock"];
    const sortField = validSortFields.includes(sortBy) ? sortBy : "createdAt";
    queryBuilder.orderBy(`product.${sortField}`, sortOrder);

    // Apply pagination
    queryBuilder.skip((Number(page) - 1) * Number(limit)).take(Number(limit));

    const [products, total] = await queryBuilder.getManyAndCount();

    // Transform images to include responsive URLs
    const transformedProducts = products.map((product) => ({
      ...product,
      images:
        product.images?.map((img) => ({
          ...img,
          responsive: CloudinaryService.generateResponsiveImageUrls(
            img.publicId
          ),
        })) || null,
    }));

    return {
      products: transformedProducts,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
      },
    };
  }

  static async getProductById(id: string): Promise<Product> {
    const product = await this.productRepository.findOne({
      where: { id },
      relations: ["category", "orderItems"],
    });

    if (!product) {
      throw new NotFoundError("Product");
    }

    // Transform images to include responsive URLs
    const transformedProduct = {
      ...product,
      images:
        product.images?.map((img) => ({
          ...img,
          responsive: CloudinaryService.generateResponsiveImageUrls(
            img.publicId
          ),
        })) || null,
    };

    return transformedProduct as Product;
  }

  static async createProduct(
    productData: CreateProductDto,
    images?: Express.Multer.File[]
  ): Promise<Product> {
    const { categoryId, sku, ...otherData } = productData;

    const category = await this.categoryRepository.findOne({
      where: { id: categoryId },
    });
    if (!category) {
      throw new NotFoundError("Category");
    }

    const existingProduct = await this.productRepository.findOne({
      where: { sku },
    });
    if (existingProduct) {
      throw new ConflictError("Product with this SKU already exists");
    }

    let uploadedImages: any[] = [];
    if (images && images.length > 0) {
      uploadedImages = await CloudinaryService.uploadMultipleImages(images);
    }

    const product = this.productRepository.create({
      ...otherData,
      sku,
      categoryId,
      images: uploadedImages,
    });

    return this.productRepository.save(product);
  }

  static async updateProduct(
    id: string,
    productData: UpdateProductDto,
    newImages?: Express.Multer.File[]
  ): Promise<Product> {
    const product = await this.productRepository.findOne({ where: { id } });

    if (!product) {
      throw new NotFoundError("Product");
    }

    const { categoryId, sku, ...updateData } = productData;

    // Check if SKU already exists (excluding current product)
    if (sku && sku !== product.sku) {
      const existingProduct = await this.productRepository.findOne({
        where: { sku },
      });
      if (existingProduct) {
        throw new ConflictError("Product with this SKU already exists");
      }
    }

    // Check if category exists if categoryId is provided
    if (categoryId && categoryId !== product.categoryId) {
      const category = await this.categoryRepository.findOne({
        where: { id: categoryId },
      });
      if (!category) {
        throw new NotFoundError("Category");
      }
      product.categoryId = categoryId;
    }

    Object.assign(product, updateData);
    product.sku = sku || product.sku;

    if (newImages && newImages.length > 0) {
      // Delete old images
      if (product.images && product.images.length > 0) {
        const oldPublicIds = product.images.map((img) => img.publicId);
        await CloudinaryService.deleteMultipleImages(oldPublicIds);
      }

      // Upload new images
      const uploadedImages: any[] =
        await CloudinaryService.uploadMultipleImages(newImages);
      product.images = uploadedImages;
    }

    return this.productRepository.save(product);
  }

  static async deleteProduct(id: string): Promise<void> {
    const product = await this.productRepository.findOne({ where: { id } });

    if (!product) {
      throw new NotFoundError("Product");
    }

    // Delete images from Cloudinary
    if (product.images && product.images.length > 0) {
      const publicIds = product.images.map((img) => img.publicId);
      await CloudinaryService.deleteMultipleImages(publicIds);
    }

    await this.productRepository.remove(product);
  }
}
