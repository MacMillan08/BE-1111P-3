import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRolePermissionsDto } from './dto/update-role-permissions.dto';
import {
  ALL_PERMISSIONS_LIST,
  PERMISSIONS,
} from '../authorization/constants/permissions.constants';

@Injectable()
export class RolesService {
  constructor(private prisma: PrismaService) {}

  findAllPermissions() {
    return {
      grouped: PERMISSIONS,
      flat: ALL_PERMISSIONS_LIST,
    };
  }

  async create(createRoleDto: CreateRoleDto) {
    return this.prisma.role.create({
      data: {
        name: createRoleDto.name,
      },
    });
  }

  async findAll() {
    return this.prisma.role.findMany({
      include: {
        permissions: {
          select: { permissionKey: true },
        },
      },
    });
  }

  async findOne(id: number) {
    const role = await this.prisma.role.findUnique({
      where: { id },
      include: { permissions: true },
    });
    if (!role) {
      throw new NotFoundException(`Role with ID ${id} not found`);
    }
    return role;
  }

  async updateRolePermissions(
    roleId: number,
    dto: UpdateRolePermissionsDto,
  ) {
    const roleExists = await this.prisma.role.findUnique({
      where: { id: roleId },
    });
    if (!roleExists) {
      throw new NotFoundException(`Role with ID ${roleId} not found`);
    }

    const invalidPermissions = dto.permissionKeys.filter(
      (key) => !ALL_PERMISSIONS_LIST.includes(key),
    );
    if (invalidPermissions.length > 0) {
      throw new NotFoundException(
        `Geçersiz izinler: ${invalidPermissions.join(', ')}`,
      );
    }

    const permissionData = dto.permissionKeys.map((key) => ({
      roleId: roleId,
      permissionKey: key,
    }));

    return this.prisma.$transaction(async (tx) => {
      await tx.rolesPermissions.deleteMany({
        where: { roleId: roleId },
      });

      if (permissionData.length > 0) {
        await tx.rolesPermissions.createMany({
          data: permissionData,
        });
      }

      return tx.role.findUnique({
        where: { id: roleId },
        include: { permissions: true },
      });
    });
  }
}