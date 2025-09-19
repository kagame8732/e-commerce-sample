import {
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsOptional,
  IsString,
  IsUUID,
} from "class-validator";

export class CreateProductDto {
  @IsNotEmpty({ message: "Name is required" })
  @IsString({ message: "Name must be a string" })
  name: string;

  @IsNotEmpty({ message: "Description is required" })
  @IsString({ message: "Description must be a string" })
  description: string;

  @IsNumber({}, { message: "Price must be a number" })
  @IsPositive({ message: "Price must be positive" })
  price: number;

  @IsNumber({}, { message: "Stock must be a number" })
  @IsPositive({ message: "Stock must be positive" })
  stock: number;

  @IsNotEmpty({ message: "SKU is required" })
  @IsString({ message: "SKU must be a string" })
  sku: string;

  @IsNotEmpty({ message: "Category ID is required" })
  @IsUUID("4", { message: "Invalid category ID format" })
  categoryId: string;
}

export class UpdateProductDto {
  @IsOptional()
  @IsString({ message: "Name must be a string" })
  name?: string;

  @IsOptional()
  @IsString({ message: "Description must be a string" })
  description?: string;

  @IsOptional()
  @IsNumber({}, { message: "Price must be a number" })
  @IsPositive({ message: "Price must be positive" })
  price?: number;

  @IsOptional()
  @IsNumber({}, { message: "Stock must be a number" })
  @IsPositive({ message: "Stock must be positive" })
  stock?: number;

  @IsOptional()
  @IsString({ message: "SKU must be a string" })
  sku?: string;

  @IsOptional()
  @IsUUID("4", { message: "Invalid category ID format" })
  categoryId?: string;
}

export class ProductQueryDto {
  @IsOptional()
  @IsNumber({}, { message: "Page must be a number" })
  @IsPositive({ message: "Page must be positive" })
  page?: number;

  @IsOptional()
  @IsNumber({}, { message: "Limit must be a number" })
  @IsPositive({ message: "Limit must be positive" })
  limit?: number;

  @IsOptional()
  @IsString({ message: "Category must be a string" })
  category?: string;

  @IsOptional()
  @IsString({ message: "Search must be a string" })
  search?: string;

  @IsOptional()
  @IsString({ message: "Sort by must be a string" })
  sortBy?: string;

  @IsOptional()
  @IsString({ message: "Sort order must be a string" })
  sortOrder?: "ASC" | "DESC";
}
