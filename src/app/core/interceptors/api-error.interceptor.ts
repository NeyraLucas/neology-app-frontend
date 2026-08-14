import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { ApiError } from '../models/api-error';

/**
 * Interceptor centralizado que transforma errores HTTP en mensajes legibles.
 * Elimina la necesidad de duplicar el cast `error as { error?: ApiError }`
 * en cada componente.
 */
export const apiErrorInterceptor: HttpInterceptorFn = (req, next) =>
  next(req).pipe(
    catchError((httpError: unknown) => {
      const message = resolveErrorMessage(httpError);
      return throwError(() => new Error(message));
    }),
  );

function resolveErrorMessage(httpError: unknown): string {
  if (httpError instanceof HttpErrorResponse) {
    const body = httpError.error as ApiError | undefined;
    if (body?.message) {
      return body.message;
    }
    if (httpError.status === 0) {
      return 'No se pudo conectar con el servidor. Verifica tu conexión.';
    }
    return `Error ${httpError.status}: ${httpError.statusText}`;
  }
  return 'Ocurrió un error inesperado.';
}
