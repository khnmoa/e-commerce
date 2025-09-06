import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth';
import { map } from 'rxjs';

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);  // جبت AuthService
  const router = inject(Router);     // جبت Router

  return auth.isLoggedIn$().pipe(    // بشوف هل المستخدم مسجل دخول ولا لأ
    map(isIn => {
      if (!isIn) router.navigate(['/login']); // لو مش مسجل دخول → يروح صفحة login
      return isIn; // بيرجع true لو داخل، false لو مش داخل
    })
  );
};




