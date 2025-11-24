import {Component, inject} from '@angular/core';
import {
  NbAlertModule,
  NbButtonModule,
  NbCardModule,
  NbCheckboxModule,
  NbIconModule,
  NbInputModule,
  NbLayoutModule, NbToast, NbToastrService
} from '@nebular/theme';
import {NgIf} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {Router, RouterLink} from '@angular/router';
import {AuthService} from '../../services/auth-service';
import {PedidoService} from '../../services/pedido-service';


@Component({
  selector: 'app-login',
  imports: [
    NbLayoutModule,
    NbCardModule,
    NbIconModule,
    NbAlertModule,
    NgIf,
    FormsModule,
    NbInputModule,
    NbButtonModule,
    NbCheckboxModule,
    RouterLink
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  // Formulario
  email: string = '';
  password: string = '';
  rememberMe: boolean = false;

  // UI States
  showPassword: boolean = false;
  errorMessage: string = '';
  showError: boolean = false;
  isLoading: boolean = false;
  isLoggedIn: boolean = false;

  // Services
  private authService = inject(AuthService);
  private pedidoService = inject(PedidoService);
  private router = inject(Router);
  private toast = inject(NbToastrService);

  constructor() {
    // Verificar si ya está autenticado al cargar el componente
    this.isLoggedIn = this.authService.isAuthenticated();

    if (this.isLoggedIn) {
      console.log('✅ Usuario ya autenticado');
      console.log('👤 Username:', this.authService.getUsername());
      console.log('🎭 Roles:', this.authService.getRoles());
    }
  }

  /**
   * Alterna la visibilidad de la contraseña
   */
  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  /**
   * Maneja el proceso de login
   */
  onLogin(): void {
    this.showError = false;
    this.isLoading = true;

    // Validación básica
    if (!this.email || !this.password) {
      this.errorMessage = 'Por favor, completa todos los campos';
      this.showError = true;
      this.isLoading = false;
      return;
    }

    // Realizar login
    this.authService.login(this.email, this.password).subscribe({
      next: (response) => {
        this.toast.success("Acceso Correcto", "Login");
        this.isLoggedIn = true;
        this.isLoading = false;

        // Redirigir según el rol
        this.redirectByRole();
      },
      error: (error) => {
        console.error('❌ Error en login:', error);

        this.isLoading = false;
        this.showError = true;

        // Mensajes de error específicos
        if (error.status === 401) {
          this.errorMessage = 'Usuario o contraseña incorrectos';
        } else if (error.status === 403) {
          this.errorMessage = 'Acceso denegado';
        } else if (error.status === 0) {
          this.errorMessage = 'Error de conexión. Verifica que el servidor esté activo';
        } else {
          this.errorMessage = 'Error al iniciar sesión. Intenta nuevamente';
        }
      }
    });
  }

  /**
   * Redirige al usuario según su rol
   */
  private redirectByRole(): void {

      this.router.navigate(['/dashboard']);

  }

  /**
   * Maneja la recuperación de contraseña
   */
  onForgotPassword(): void {
    console.log('Recuperar contraseña para:', this.email);
    // Aquí iría la lógica de recuperación de contraseña
    this.router.navigate(['/forgot-password']);
  }

  /**
   * Navega a la página de registro
   */
  onRegister(): void {
    this.router.navigate(['/register']);
  }

  /**
   * Método de prueba para verificar endpoints protegidos
   */
  probar(): void {
    console.log('🔍 Probando endpoint protegido...');

    // Verificar si hay token
    if (!this.authService.isAuthenticated()) {
      console.error('❌ No estás autenticado. Haz login primero.');
      this.errorMessage = 'Debes iniciar sesión primero';
      this.showError = true;
      return;
    }

    const token = this.authService.getToken();
    console.log('🔑 Token encontrado:', token?.substring(0, 30) + '...');
    console.log('🎭 Roles:', this.authService.getRoles());

    // Hacer petición al endpoint de admin
    this.pedidoService.getAllPedidosAdmin().subscribe({
      next: (data) => {
        console.log('✅ Respuesta exitosa del servidor:', data);
        alert('✅ Petición exitosa! Revisa la consola para ver la respuesta.');
      },
      error: (error) => {
        console.error('❌ Error en la petición:', error);

        if (error.status === 403) {
          console.error('❌ FORBIDDEN: No tienes permisos de ADMIN');
          this.errorMessage = 'No tienes permisos de ADMIN';
        } else if (error.status === 401) {
          console.error('❌ UNAUTHORIZED: Token inválido o expirado');
          this.errorMessage = 'Tu sesión ha expirado. Vuelve a iniciar sesión';
          this.authService.logout();
        } else if (error.status === 0) {
          console.error('❌ Error de red o CORS');
          this.errorMessage = 'Error de conexión con el servidor';
        } else {
          this.errorMessage = `Error ${error.status}: ${error.message}`;
        }

        this.showError = true;
      }
    });
  }

}
