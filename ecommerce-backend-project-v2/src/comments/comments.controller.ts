import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  ParseIntPipe,
  Req,
} from '@nestjs/common';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { JwtAuthGuard } from '../auth/guard/jwt-auth.guard/jwt-auth.guard';
import { PermissionsGuard } from '../authorization/guards/permissions.guard';
import { RequirePermission } from '../authorization/decorators/require-permission.decorator';
import { PERMISSIONS } from '../authorization/constants/permissions.constants';
import type { Request } from 'express';
import { JwtPayload } from '../auth/types'; // Doğru JwtPayload yolu
import { AuthorizationService } from '../authorization/authorization.service';

@Controller('comments')
export class CommentsController {
  constructor(
    private readonly commentsService: CommentsService,
    private readonly authzService: AuthorizationService,
  ) {}

  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @Post()
  @RequirePermission(PERMISSIONS.COMMENTS.CREATE)
  create(@Req() req: Request, @Body() createCommentDto: CreateCommentDto) {
    const user = req.user as JwtPayload;
    return this.commentsService.create(user.sub, createCommentDto);
  }

  @Get('product/:productId')
  findAllByProduct(@Param('productId', ParseIntPipe) productId: number) {
    return this.commentsService.findAllByProduct(productId);
  }

  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @Patch(':id')
  @RequirePermission(PERMISSIONS.COMMENTS.UPDATE_OWN)
  updateOwn(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: Request,
    @Body() updateCommentDto: UpdateCommentDto,
  ) {
    const user = req.user as JwtPayload;
    return this.commentsService.updateOwn(id, user.sub, updateCommentDto);
  }

  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @Delete(':id')
  @RequirePermission(
    PERMISSIONS.COMMENTS.DELETE_OWN,
    PERMISSIONS.COMMENTS.DELETE_ANY,
  )
  async deleteComment(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: Request,
  ) {
    const user = req.user as JwtPayload;
    const userPermissions = await this.authzService.getUserPermissions(user.sub);

    if (userPermissions.has(PERMISSIONS.COMMENTS.DELETE_ANY)) {
      return this.commentsService.deleteAny(id);
    }

    return this.commentsService.deleteOwn(id, user.sub);
  }
}