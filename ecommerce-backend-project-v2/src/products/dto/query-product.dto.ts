import { IsInt, IsNumber, IsOptional, IsString } from 'class-validator';

export class QueryProductDto {
  @IsNumber()
  @IsOptional()
  min_price?: number;

  @IsNumber()
  @IsOptional()
  max_price?: number;

  @IsInt()
  @IsOptional()
  category_id?: number;

  @IsString()
  @IsOptional()
  sort?: string;
}