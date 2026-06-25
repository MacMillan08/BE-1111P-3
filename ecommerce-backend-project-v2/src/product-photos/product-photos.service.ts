import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateProductPhotoDto } from './dto/create-product-photo.dto';
import { ProductsService } from '../products/products.service';

@Injectable()
export class ProductPhotosService {
  constructor(
    private prisma: PrismaService,
    private productsService: ProductsService,
  ) {}

  async addPhoto(createProductPhotoDto: CreateProductPhotoDto) {
    const { productId, url } = createProductPhotoDto;

    const product = await this.prisma.product.findUnique({
      where: { id: productId },
    });
    if (!product) {
      throw new NotFoundException('Ürün bulunamadı.');
    }

    const newPhoto = await this.prisma.productPhoto.create({
      data: {
        productId,
        url,
      },
    });

    if (!product.primaryPhotoUrl) {
      await this.prisma.product.update({
        where: { id: productId },
        data: { primaryPhotoUrl: newPhoto.url },
      });
    }

    return newPhoto;
  }

  async getPhotosByProduct(productId: number) {
    return this.prisma.productPhoto.findMany({
      where: { productId },
    });
  }

  async setPrimaryPhoto(productId: number, photoId: number) {
    const photo = await this.prisma.productPhoto.findUnique({
      where: { id: photoId },
    });

    if (!photo || photo.productId !== productId) {
      throw new NotFoundException('Fotoğraf bulunamadı veya ürünle eşleşmiyor.');
    }

    return this.prisma.product.update({
      where: { id: productId },
      data: { primaryPhotoUrl: photo.url },
    });
  }

  async deletePhoto(productId: number, photoId: number) {
    const photoToDelete = await this.prisma.productPhoto.findUnique({
      where: { id: photoId },
    });

    if (!photoToDelete || photoToDelete.productId !== productId) {
      throw new NotFoundException('Fotoğraf bulunamadı veya ürünle eşleşmiyor.');
    }

    await this.prisma.productPhoto.delete({
      where: { id: photoId },
    });

    const product = await this.productsService.findOne(productId);
    if (product.primaryPhotoUrl === photoToDelete.url) {
      const remainingPhoto = await this.prisma.productPhoto.findFirst({
        where: { productId },
        orderBy: { createdAt: 'asc' },
      });

      await this.prisma.product.update({
        where: { id: productId },
        data: { primaryPhotoUrl: remainingPhoto ? remainingPhoto.url : null },
      });
    }
  }
}