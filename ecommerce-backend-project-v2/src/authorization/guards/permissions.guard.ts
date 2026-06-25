import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthorizationService } from '../authorization.service';
import { PERMISSIONS_KEY } from '../decorators/require-permission.decorator';
import { JwtPayload } from '../../auth/types.js';

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private authzService: AuthorizationService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requiredPermissions = this.reflector.getAllAndOverride<string[]>(
      PERMISSIONS_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!requiredPermissions || requiredPermissions.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user as JwtPayload;

    if (!user || !user.sub) {
      return false;
    }

    const userPermissions = await this.authzService.getUserPermissions(user.sub);

    const hasPermission = requiredPermissions.some((reqPerm) => {
      if (userPermissions.has(reqPerm)) {
        return true;
      }

      if (reqPerm.endsWith(':own')) {
        const anyPermission = reqPerm.replace(':own', ':any');
        if (userPermissions.has(anyPermission)) {
          return true;
        }
      }

      return false;
    });

    if (!hasPermission) {
      throw new ForbiddenException('Bu işlemi yapmak için yeterli yetkiniz yok.');
    }

    return true;
  }
}