import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  UseGuards,
  Req,
} from '@nestjs/common';
import { CartService } from './cart.service';
import { CreateCartItemDto } from './dto/create-cart-item.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';
import { JwtAuthGuard } from '../auth/guard/jwt-auth.guard/jwt-auth.guard';
import type { Request } from 'express';
import { JwtPayload } from '../auth/types'; 

@UseGuards(JwtAuthGuard)
@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Post()
  addItem(
    @Req() req: Request,
    @Body() createCartItemDto: CreateCartItemDto,
  ) {
    const user = req.user as JwtPayload;
    return this.cartService.addItem(user.sub, createCartItemDto);
  }

  @Get()
  getCart(@Req() req: Request) {
    const user = req.user as JwtPayload;
    return this.cartService.getCart(user.sub);
  }

  @Patch(':id')
  updateItem(
    @Req() req: Request,
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCartItemDto: UpdateCartItemDto,
  ) {
    const user = req.user as JwtPayload;
    return this.cartService.updateItem(user.sub, id, updateCartItemDto);
  }

  @Delete('clear')
  clearCart(@Req() req: Request) {
    const user = req.user as JwtPayload;
    return this.cartService.clearCart(user.sub);
  }

  @Delete(':id')
  removeItem(@Req() req: Request, @Param('id', ParseIntPipe) id: number) {
    const user = req.user as JwtPayload;
    return this.cartService.removeItem(user.sub, id);
  }
}