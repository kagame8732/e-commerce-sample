import {
  IsNotEmpty,
  IsArray,
  ValidateNested,
  IsUUID,
  IsNumber,
  IsPositive,
  IsOptional,
  IsString,
} from "class-validator";
import { Type } from "class-transformer";

export class OrderItemDto {
  @IsNotEmpty({ message: "Product ID is required" })
  @IsUUID("4", { message: "Invalid product ID format" })
  productId: string;

  @IsNumber({}, { message: "Quantity must be a number" })
  @IsPositive({ message: "Quantity must be positive" })
  quantity: number;
}

export class CreateOrderDto {
  @IsArray({ message: "Items must be an array" })
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items: OrderItemDto[];

  @IsOptional()
  @IsString({ message: "Payment intent ID must be a string" })
  paymentIntentId?: string;
}

export class CreatePaymentIntentDto {
  @IsArray({ message: "Items must be an array" })
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items: OrderItemDto[];
}

export class ConfirmPaymentDto {
  @IsNotEmpty({ message: "Payment intent ID is required" })
  @IsString({ message: "Payment intent ID must be a string" })
  paymentIntentId: string;
}

export class UpdateOrderStatusDto {
  @IsNotEmpty({ message: "Status is required" })
  @IsString({ message: "Status must be a string" })
  status: string;
}

export class OrderQueryDto {
  @IsOptional()
  @IsNumber({}, { message: "Page must be a number" })
  @IsPositive({ message: "Page must be positive" })
  page?: number;

  @IsOptional()
  @IsNumber({}, { message: "Limit must be a number" })
  @IsPositive({ message: "Limit must be positive" })
  limit?: number;

  @IsOptional()
  @IsString({ message: "Status must be a string" })
  status?: string;

  @IsOptional()
  @IsUUID("4", { message: "Invalid user ID format" })
  userId?: string;
}
