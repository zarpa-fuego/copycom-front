import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Router } from '@angular/router';

export interface JwtResponse {
  token: string;
  type?: string;
  username?: string;
  roles?: string[];
}

export interface LoginRequest {
  username: string;
  password: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private urlApi = "/api/auth";
  private http = inject(HttpClient);
  private router = inject(Router);

  // Keys para localStorage
  private readonly TOKEN_KEY = 'access_token';
  private readonly USERNAME_KEY = 'username';
  private readonly ROLES_KEY = 'roles';

  /**
   * Realiza el login y guarda el token en localStorage
   */
  login(username: string, password: string): Observable<JwtResponse> {
    const loginRequest: LoginRequest = { username, password };

    return this.http.post<JwtResponse>(`${this.urlApi}/login`, loginRequest).pipe(
      tap(response => {
        if (response.token) {
          // Guardar token
          localStorage.setItem(this.TOKEN_KEY, response.token);
          console.log('✅ Token guardado correctamente');

          // Guardar username si viene
          if (response.username) {
            localStorage.setItem(this.USERNAME_KEY, response.username);
          }

          // Guardar roles si vienen
          if (response.roles && response.roles.length > 0) {
            localStorage.setItem(this.ROLES_KEY, JSON.stringify(response.roles));
          }
        }
      })
    );
  }

  /**
   * Registra un nuevo usuario
   */
  register(username: string, email: string, password: string): Observable<string> {
    return this.http.post<string>(`${this.urlApi}/register`, {
      username,
      email,
      password
    });
  }

  /**
   * Cierra sesión y limpia el localStorage
   */
  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USERNAME_KEY);
    localStorage.removeItem(this.ROLES_KEY);
    this.router.navigate(['/login']);
  }

  /**
   * Obtiene el token almacenado
   */
  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  /**
   * Obtiene el username almacenado
   */
  getUsername(): string | null {
    return localStorage.getItem(this.USERNAME_KEY);
  }

  /**
   * Obtiene los roles del usuario
   */
  getRoles(): string[] {
    const rolesStr = localStorage.getItem(this.ROLES_KEY);
    if (!rolesStr) return [];

    try {
      return JSON.parse(rolesStr);
    } catch (e) {
      console.error('Error parseando roles:', e);
      return [];
    }
  }

  /**
   * Verifica si el usuario está autenticado
   */
  isAuthenticated(): boolean {
    const token = this.getToken();

    if (!token) {
      return false;
    }

    // Opcional: Verificar si el token está expirado
    if (this.isTokenExpired(token)) {
      this.logout();
      return false;
    }

    return true;
  }

  /**
   * Verifica si el usuario tiene un rol específico
   */
  hasRole(role: string): boolean {
    const roles = this.getRoles();
    return roles.includes(role) || roles.includes(`ROLE_${role}`);
  }

  /**
   * Verifica si el usuario tiene alguno de los roles especificados
   */
  hasAnyRole(roles: string[]): boolean {
    return roles.some(role => this.hasRole(role));
  }

  /**
   * Verifica si el token JWT está expirado
   */
  private isTokenExpired(token: string): boolean {
    try {
      // Decodificar el payload del JWT
      const payload = JSON.parse(atob(token.split('.')[1]));

      // Verificar la fecha de expiración (exp viene en segundos)
      if (payload.exp) {
        const expirationDate = new Date(payload.exp * 1000);
        return expirationDate < new Date();
      }

      return false;
    } catch (e) {
      console.error('Error verificando expiración del token:', e);
      return true;
    }
  }

  /**
   * Obtiene información del token decodificado
   */
  getTokenInfo(): any {
    const token = this.getToken();
    if (!token) return null;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload;
    } catch (e) {
      console.error('Error decodificando token:', e);
      return null;
    }
  }
}
