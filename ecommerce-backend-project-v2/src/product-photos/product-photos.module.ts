import { Module, forwardRef } from '@nestjs/common';
import { ProductPhotosService } from './product-photos.service';
import { ProductPhotosController } from './product-photos.controller';
import { PrismaModule } from '../../prisma/prisma.module';
import { ProductsModule } from '../products/products.module';

@Module({
  imports: [PrismaModule, forwardRef(() => ProductsModule)],
  controllers: [ProductPhotosController],
  providers: [ProductPhotosService],
  exports: [ProductPhotosService],
})
export class ProductPhotosModule {}