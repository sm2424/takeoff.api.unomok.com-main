import { SetMetadata } from '@nestjs/common';
import { ROLE_NAMES } from '../enum/roles.enum';
export const ROLES_KEY = 'roles';
export const Roles = (...roles: ROLE_NAMES[]) => SetMetadata(ROLES_KEY, roles);
