import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service'; // Doğru Prisma yolu
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';

@Injectable()
export class CommentsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, createCommentDto: CreateCommentDto) {
    const { productId, text, rating } = createCommentDto;

    const product = await this.prisma.product.findUnique({
      where: { id: productId },
    });
    if (!product) {
      throw new NotFoundException('Ürün bulunamadı.');
    }

    const existingComment = await this.prisma.comment.findUnique({
      where: {
        userId_productId: {
          userId: userId,
          productId: productId,
        },
      },
    });

    if (existingComment) {
      throw new ConflictException('Bu ürüne zaten yorum yapmışsınız.');
    }

    return this.prisma.comment.create({
      data: {
        text,
        rating,
        userId,
        productId,
      },
    });
  }

  async findAllByProduct(productId: number) {
    return this.prisma.comment.findMany({
      where: { productId },
      include: {
        user: {
          select: { firstName: true, lastName: true },
        },
      },
    });
  }

  async updateOwn(
    commentId: number,
    userId: number,
    updateCommentDto: UpdateCommentDto,
  ) {
    const comment = await this.prisma.comment.findUnique({
      where: { id: commentId },
    });

    if (!comment) {
      throw new NotFoundException('Yorum bulunamadı.');
    }

    if (comment.userId !== userId) {
      throw new ForbiddenException('Bu yorumu düzenleme yetkiniz yok.');
    }

    return this.prisma.comment.update({
      where: { id: commentId },
      data: updateCommentDto,
    });
  }

  async deleteOwn(commentId: number, userId: number) {
    const comment = await this.prisma.comment.findUnique({
      where: { id: commentId },
    });

    if (!comment) {
      throw new NotFoundException('Yorum bulunamadı.');
    }

    if (comment.userId !== userId) {
      throw new ForbiddenException('Bu yorumu silme yetkiniz yok.');
    }

    await this.prisma.comment.delete({
      where: { id: commentId },
    });
  }

  async deleteAny(commentId: number) {
    const comment = await this.prisma.comment.findUnique({
      where: { id: commentId },
    });

    if (!comment) {
      throw new NotFoundException('Yorum bulunamadı.');
    }

    await this.prisma.comment.delete({
      where: { id: commentId },
    });
  }
}