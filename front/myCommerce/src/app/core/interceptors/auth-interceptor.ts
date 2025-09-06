import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req);
  const withCred = req.clone({ withCredentials: true });
  return next(withCred);
};


