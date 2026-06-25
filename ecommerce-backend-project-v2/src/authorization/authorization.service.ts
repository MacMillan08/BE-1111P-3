import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AuthorizationService {
  constructor(private prisma: PrismaService) {}

  async getUserPermissions(userId: number): Promise<Set<string>> {
    const userRoles = await this.prisma.usersRoles.findMany({
      where: { userId },
      select: { roleId: true },
    });

    const roleIds = userRoles.map((ur) => ur.roleId);

    if (roleIds.length === 0) {
      return new Set();
    }

    const permissions = await this.prisma.rolesPermissions.findMany({
      where: {
        roleId: {
          in: roleIds,
        },
      },
      select: {
        permissionKey: true,
      },
    });

    return new Set(permissions.map((p) => p.permissionKey));
  }
}