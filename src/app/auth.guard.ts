import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = () => {

  const authService = inject(AuthService);
  const router = inject(Router);

  const user = authService.user();

  if (user) {
    return true;
  }

  router.navigate(['/login']);
  return false;
};

export const redirectLoggedUserGuard: CanActivateFn = () => {

  const authService = inject(AuthService);
  const router = inject(Router);

  const user = authService.user();

  if (user) {
    router.navigate(['/']);
    return false;
  }

  return true;
};