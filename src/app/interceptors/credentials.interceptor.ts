import { HttpInterceptorFn } from '@angular/common/http';

// The API uses Windows Authentication. withCredentials makes the browser send the signed-in
// Windows user's credentials on cross-origin calls; it has no effect on same-origin calls.
export const credentialsInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req.clone({ withCredentials: true }));
};
