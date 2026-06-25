import { IsInt, IsNotEmpty, IsString } from 'class-validator';

export class CreateProductPhotoDto {
  @IsString()
  @IsNotEmpty()
  url: string;

  @IsInt()
  @IsNotEmpty()
  productId: number;
}