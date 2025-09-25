import { SetMetadata } from '@nestjs/common';

export enum UserRole {
  EMPLOYEE = 'EMPLOYEE',
  MANAGER = 'MANAGER',
  IT_MANAGER = 'IT_MANAGER',
  PROCUREMENT = 'PROCUREMENT',
  ADMIN = 'ADMIN',
}

export const ROLES_KEY = 'roles';
export const Roles = (...roles: UserRole[]) => SetMetadata(ROLES_KEY, roles);
