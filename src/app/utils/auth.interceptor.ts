import { HttpErrorResponse, HttpEvent, HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> => {
  const AuthToken =
    typeof localStorage !== 'undefined' ? localStorage.getItem('token') : null;

  const AuthRequest = AuthToken
    ? req.clone({
        setHeaders: {
          Authorization: `Bearer ${AuthToken}`,
        },
      })
    : req;

  return next(AuthRequest).pipe(
    catchError((err: any) => {
      if (err instanceof HttpErrorResponse) {
        if (err.status === 401) {
          console.log('Unauthorized Request : ', err);
        }
      } else {
        console.error('An error occured : ', err);
      }
      return throwError(() => err);
    })
  );
};
