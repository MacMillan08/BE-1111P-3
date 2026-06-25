import {
  Controller,
  Get,
  Post,
  Param,
  UseGuards,
  Req,
  ParseIntPipe,
} from '@nestjs/common';
import { OrdersService } from './order.service';
import { JwtAuthGuard } from '../auth/guard/jwt-auth.guard/jwt-auth.guard';
import { PermissionsGuard } from '../authorization/guards/permissions.guard';
import { RequirePermission } from '../authorization/decorators/require-permission.decorator';
import { PERMISSIONS } from '../authorization/constants/permissions.constants';
import type { Request } from 'express';
import { JwtPayload } from '../auth/types';
import { AuthorizationService } from '../authorization/authorization.service';

@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('orders')
export class OrdersController {
  constructor(
    private readonly ordersService: OrdersService,
    private readonly authzService: AuthorizationService,
  ) {}

  @Post()
  create(@Req() req: Request) {
    const user = req.user as JwtPayload;
    return this.ordersService.createOrderFromCart(user.sub);
  }

  @Get()
  @RequirePermission(PERMISSIONS.ORDERS.READ_ANY)
  findAll() {
    return this.ordersService.findAll();
  }

  @Get(':id')
  @RequirePermission(PERMISSIONS.ORDERS.READ_ANY, PERMISSIONS.ORDERS.READ_OWN)
  async findOne(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
    const user = req.user as JwtPayload;

    const userPermissions = await this.authzService.getUserPermissions(user.sub);

    if (userPermissions.has(PERMISSIONS.ORDERS.READ_ANY)) {
      return this.ordersService.findOneAsAdmin(id);
    }

    return this.ordersService.findOneForUser(id, user.sub);
  }
}