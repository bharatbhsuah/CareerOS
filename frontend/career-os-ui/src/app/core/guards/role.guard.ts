import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { CurrentUserService } from '../services/current-user.service';

export const roleGuard: CanActivateFn = (route) => {
  const currentUserService = inject(CurrentUserService);
  const router = inject(Router);
  const allowedRoles = (route.data?.['roles'] as string[]) || [];
  const roleCode = currentUserService.user()?.role?.code;

  return !allowedRoles.length || (roleCode && allowedRoles.includes(roleCode))
    ? true
    : router.createUrlTree(['/dashboard']);
};
