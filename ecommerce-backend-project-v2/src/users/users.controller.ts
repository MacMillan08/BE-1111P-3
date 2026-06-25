import {
  Controller,
  Get,
  Body,
  Param,
  UseGuards,
  Put,
  ParseIntPipe,
  Req,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/guard/jwt-auth.guard/jwt-auth.guard';
import { PermissionsGuard } from '../authorization/guards/permissions.guard';
import { RequirePermission } from '../authorization/decorators/require-permission.decorator';
import { PERMISSIONS } from '../authorization/constants/permissions.constants';
import { UpdateUserRolesDto } from './dto/update-user.dto';
import type { Request } from 'express';
import { JwtPayload } from '../auth/types';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @UseGuards(JwtAuthGuard)
  @Get('me')
  getMe(@Req() req: Request) {
    const user = req.user as JwtPayload;
    return this.usersService.findById(user.sub);
  }

  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @Put(':id/roles')
  @RequirePermission(PERMISSIONS.USERS.ASSIGN_ROLE)
  updateUserRoles(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserRolesDto: UpdateUserRolesDto,
  ) {
    return this.usersService.updateUserRoles(id, updateUserRolesDto);
  }
}