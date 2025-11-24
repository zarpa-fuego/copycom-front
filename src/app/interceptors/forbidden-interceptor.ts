import {HttpErrorResponse, HttpInterceptorFn} from '@angular/common/http';
import {inject} from '@angular/core';
import {NbToastrService} from '@nebular/theme';
import {catchError, throwError} from 'rxjs';

export const forbiddenInterceptor: HttpInterceptorFn = (req, next) => {
  const toastrService = inject(NbToastrService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 403) {
        toastrService.danger(
          'Ud, no tiene permisos para esta acción',
          'Acceso Denegado'
        );
      }
      return throwError(() => error);
    })
  );
};
