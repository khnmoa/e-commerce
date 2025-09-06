import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';
import { inject } from '@angular/core';

export const adminGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);


  if (authService.isUserLoggedin()) {
    const role = authService.getUserRole(); 

    if (role === 'admin') {
      return true; 
    } else {
      router.navigate(['/home']); 
      return false;
    }
  } else {
    router.navigate(['/login']);
    return false;
  }
};
