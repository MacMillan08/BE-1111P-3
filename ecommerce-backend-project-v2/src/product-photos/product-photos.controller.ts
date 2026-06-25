import {
  Controller,
  Post,
  Body,
  Param,
  Delete,
  ParseIntPipe,
  Get,
  Put,
  UseGuards,
} from '@nestjs/common';
import { ProductPhotosService } from './product-photos.service';
import { CreateProductPhotoDto } from './dto/create-product-photo.dto';
import { JwtAuthGuard } from '../auth/guard/jwt-auth.guard/jwt-auth.guard';
import { PermissionsGuard } from '../authorization/guards/permissions.guard';
import { RequirePermission } from '../authorization/decorators/require-permission.decorator';
import { PERMISSIONS } from '../authorization/constants/permissions.constants';

@Controller('product-photos')
export class ProductPhotosController {
  constructor(private readonly productPhotosService: ProductPhotosService) {}

  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @Post()
  @RequirePermission(PERMISSIONS.PRODUCTS.UPDATE)
  addPhoto(@Body() createProductPhotoDto: CreateProductPhotoDto) {
    return this.productPhotosService.addPhoto(createProductPhotoDto);
  }

  @Get('product/:productId')
  getPhotosByProduct(@Param('productId', ParseIntPipe) productId: number) {
    return this.productPhotosService.getPhotosByProduct(productId);
  }

  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @Put('product/:productId/set-primary/:photoId')
  @RequirePermission(PERMISSIONS.PRODUCTS.UPDATE)
  setPrimaryPhoto(
    @Param('productId', ParseIntPipe) productId: number,
    @Param('photoId', ParseIntPipe) photoId: number,
  ) {
    return this.productPhotosService.setPrimaryPhoto(productId, photoId);
  }

  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @Delete('product/:productId/delete/:photoId')
  @RequirePermission(PERMISSIONS.PRODUCTS.UPDATE)
  deletePhoto(
    @Param('productId', ParseIntPipe) productId: number,
    @Param('photoId', ParseIntPipe) photoId: number,
  ) {
    return this.productPhotosService.deletePhoto(productId, photoId);
  }
}