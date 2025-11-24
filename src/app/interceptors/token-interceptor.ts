import {HttpErrorResponse, HttpInterceptorFn} from '@angular/common/http';
import {catchError, throwError} from 'rxjs';
import {inject} from '@angular/core';
import {AuthService} from '../services/auth-service';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  // ✅ Endpoints públicos que NO requieren token
  const publicEndpoints = ['/api/auth/login', '/api/auth/register', '/api/public','/api/pedido-consulta'];
  const isPublicEndpoint = publicEndpoints.some(endpoint => req.url.includes(endpoint));
  const authService = inject(AuthService);

  if (isPublicEndpoint) {
    console.log('🌐 Petición pública:', req.url);
    return next(req);
  }

  // ✅ Verificar autenticación usando el AuthService
  if (!authService.isAuthenticated()) {
    console.warn('⚠️ Usuario no autenticado o token expirado');
    authService.logout(); // Esto limpia el localStorage y redirige al login
    return throwError(() => new Error('No autenticado'));
  }

  // ✅ Obtener el token del servicio
  const token = authService.getToken();

  if (!token) {
    console.warn('⚠️ No hay token disponible');
    return next(req);
  }

  // ✅ Clonar la petición y agregar el header Authorization
  const authReq = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });

  console.log('🔑 Petición autenticada a:', authReq.url);
  console.log('👤 Usuario:', authService.getUsername());
  console.log('🎭 Roles:', authService.getRoles());

  // ✅ Continuar con la petición y manejar errores
  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {

      if (error.status === 401) {
        // Token inválido o expirado
        console.error('❌ 401 Unauthorized - Sesión expirada');
        authService.logout();

      } else if (error.status === 403) {
        // Usuario autenticado pero sin permisos
        console.error('❌ 403 Forbidden - Sin permisos para:', req.url);
        console.error('   Roles del usuario:', authService.getRoles());

      } else if (error.status === 0) {
        // Error de red o CORS
        console.error('❌ Error de conexión con el servidor');

      } else {
        console.error(`❌ Error ${error.status}:`, error.message);
      }

      return throwError(() => error);
    })
  );
};
