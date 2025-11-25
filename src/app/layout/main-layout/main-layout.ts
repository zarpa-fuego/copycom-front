import {Component, inject, OnInit} from '@angular/core';
import {
  NbActionsModule, NbButtonModule,
  NbContextMenuModule,
  NbIconModule,
  NbLayoutModule, NbMenuItem, NbMenuModule, NbMenuService,
  NbSearchModule, NbSidebarModule,
  NbUserModule
} from '@nebular/theme';
import {RouterOutlet} from '@angular/router';
import {filter} from 'rxjs/operators';
import {AuthService} from '../../services/auth-service';

@Component({
  selector: 'app-main-layout',
  imports: [
    NbLayoutModule,
    NbIconModule,
    NbActionsModule,
    NbSearchModule,
    NbUserModule,
    NbContextMenuModule,
    NbMenuModule,
    NbSidebarModule,
    NbButtonModule,
    RouterOutlet
  ],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
})
export class MainLayout implements OnInit {
  // Inyectar servicios
  private authService = inject(AuthService);
  private menuService = inject(NbMenuService);

  // Datos del usuario
  userName: string = 'Usuario';
  userRole: string = 'Invitado';
  userPicture: string = 'https://i.pravatar.cc/150?img=3';

  menuItems: NbMenuItem[] = [
    {
      title: 'Dashboard',
      icon: 'home-outline',
      link: '/dashboard',
      home: true
    },

    {
      title: 'Producto',
      icon: 'people-outline',
      children: [
        {
          title: 'Categorias',
          link: '/categoria/lista'
        },
        {
          title: 'Crear Nuevo',
          link: '/producto/nuevo'
        }
      ]
    },
    {
      title: 'Pedidos',
      icon: 'shopping-cart-outline',
      children: [
        {
          title: 'Lista de Pedidos',
          link: '/pedidos/lista'
        }
      ]
    },
    {
      title: 'Envíos',
      icon: 'car-outline',
      children: [
        {
          title: 'Lista de Envíos',
          link: '/envios/lista'
        },
        {
          title: 'Rastreo de Envíos',
          link: '/rastreo'
        }
      ]
    },

    {
      title: 'Reportes',
      icon: 'bar-chart-outline',
      children: [
        {
          title: 'Ventas',
          link: '/reportes/ventas'
        },
        {
          title: 'Inventario',
          link: '/reportes/inventario'
        }
      ]
    },
    {
      title: 'Configuración',
      icon: 'settings-outline',
      link: '/configuracion'
    }
  ];

  userMenu = [
    {title: 'Perfil', icon: 'person-outline', data: 'profile'},
    {title: 'Configuración', icon: 'settings-outline', data: 'settings'},
    {title: 'Cerrar Sesión', icon: 'log-out-outline', data: 'logout'}
  ];

  ngOnInit() {
    // Cargar datos del usuario desde AuthService
    this.loadUserData();

    // Escuchar eventos del menú de usuario
    this.menuService.onItemClick()
      .pipe(filter(({tag}) => tag === 'user-context-menu'))
      .subscribe(({item}) => {
        this.handleUserMenuClick(item.data);
      });
  }

  /**
   * Carga los datos del usuario autenticado
   */
  private loadUserData(): void {
    const username = this.authService.getUsername();
    const roles = this.authService.getRoles();

    if (username) {
      this.userName = username;
    }

    if (roles && roles.length > 0) {
      // Mostrar el primer rol o mapear a un título más amigable
      this.userRole = this.mapRoleToTitle(roles[0]);
    }

    console.log('👤 Usuario cargado:', this.userName);
    console.log('🎭 Rol:', this.userRole);
  }

  /**
   * Mapea el rol técnico a un título más amigable
   */
  private mapRoleToTitle(role: string): string {
    const roleMap: { [key: string]: string } = {
      'ROLE_ADMIN': 'Administrador',
      'ADMIN': 'Administrador',
      'ROLE_CAJERO': 'Cajero',
      'CAJERO': 'Cajero',
      'ROLE_CLIENTE': 'Cliente',
      'CLIENTE': 'Cliente',
      'ROLE_USER': 'Usuario',
      'USER': 'Usuario'
    };

    return roleMap[role] || role;
  }

  /**
   * Maneja los clics en el menú de usuario
   */
  private handleUserMenuClick(action: string): void {
    switch (action) {
      case 'profile':
        console.log('Ir a perfil');
        // this.router.navigate(['/perfil']);
        break;

      case 'settings':
        console.log('Ir a configuración');
        // this.router.navigate(['/configuracion']);
        break;

      case 'logout':
        this.onLogout();
        break;

      default:
        console.log('Acción no reconocida:', action);
    }
  }

  /**
   * Cierra la sesión del usuario
   */
  onLogout(): void {
    console.log('🚪 Cerrando sesión...');
    this.authService.logout();
  }
}
