import { IsNotEmpty, IsString, IsOptional } from "class-validator";

export class CreateCategoryDto {
  @IsNotEmpty({ message: "Name is required" })
  @IsString({ message: "Name must be a string" })
  name: string;
}

export class UpdateCategoryDto {
  @IsOptional()
  @IsString({ message: "Name must be a string" })
  name?: string;
}
