import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import {AuthService} from '../services/auth-service';

/**
 * Guard de autenticación
 * Verifica si el usuario está autenticado y si el token es válido
 */
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Verificar si está autenticado (esto ya valida si el token está expirado)
  if (authService.isAuthenticated()) {
    console.log('✅ Usuario autenticado:', authService.getUsername());
    return true;
  }

  // No autenticado o token expirado - redirigir al login
  console.warn('⚠️ Usuario no autenticado, redirigiendo al login');
  router.navigate(['/login'], {
    queryParams: { returnUrl: state.url } // Guardar URL para redirigir después del login
  });

  return false;
};

/**
 * Guard de roles
 * Verifica si el usuario tiene los roles necesarios
 * Uso: canActivate: [roleGuard], data: { roles: ['ADMIN', 'CAJERO'] }
 */
export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Primero verificar autenticación
  if (!authService.isAuthenticated()) {
    router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
    return false;
  }

  // Obtener roles requeridos de la configuración de la ruta
  const requiredRoles = route.data['roles'] as string[];

  if (!requiredRoles || requiredRoles.length === 0) {
    return true; // No hay roles requeridos
  }

  // Verificar si tiene alguno de los roles requeridos
  if (authService.hasAnyRole(requiredRoles)) {
    console.log('✅ Acceso permitido con roles:', authService.getRoles());
    return true;
  }

  // No tiene permisos
  console.error('❌ Acceso denegado. Requerido:', requiredRoles, '| Usuario tiene:', authService.getRoles());
  router.navigate(['/access-denied']);
  return false;
};
