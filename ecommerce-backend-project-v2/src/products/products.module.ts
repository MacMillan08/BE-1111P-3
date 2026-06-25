import { Module, forwardRef } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { PrismaModule } from '../../prisma/prisma.module';
import { CategoriesModule } from '../categories/categories.module';
import { ProductPhotosModule } from '../product-photos/product-photos.module';

@Module({
  imports: [
    PrismaModule,
    CategoriesModule,
    forwardRef(() => ProductPhotosModule),
  ],
  controllers: [ProductsController],
  providers: [ProductsService],
  exports: [ProductsService],
})
export class ProductsModule {}