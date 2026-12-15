import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { ToastService } from '../services/toast.service';
import { catchError, throwError } from 'rxjs';
import { errorMessage } from '../utils/http-error';

export const errorToastInterceptor: HttpInterceptorFn = (req, next) => {
  const toastService = inject(ToastService);

  return next(req).pipe(
   catchError((error) => {
     toastService.show(errorMessage(error), 'error', 5000);
     return throwError(() => error);
   }),
  );
};
