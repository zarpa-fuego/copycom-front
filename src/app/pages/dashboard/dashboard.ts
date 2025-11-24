import { Component } from '@angular/core';
import {
  NbAlertModule,
  NbButtonModule,
  NbCardModule,
  NbIconModule,
  NbListModule,
  NbProgressBarModule,
  NbUserModule
} from '@nebular/theme';
import {NgForOf} from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [
    NbCardModule,
    NbIconModule,
    NbListModule,
    NbUserModule,
    NgForOf,
    NbButtonModule,
    NbProgressBarModule,
    NbAlertModule
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  stats = [
    { title: 'Usuarios', value: '1,234', icon: 'people-outline', status: 'primary' },
    { title: 'Ventas', value: '$45,678', icon: 'trending-up-outline', status: 'success' },
    { title: 'Pedidos', value: '892', icon: 'shopping-cart-outline', status: 'info' },
    { title: 'Productos', value: '567', icon: 'cube-outline', status: 'warning' }
  ];

  recentActivities = [
    { user: 'Juan Pérez', action: 'realizó una compra', time: 'Hace 5 minutos' },
    { user: 'María García', action: 'se registró', time: 'Hace 10 minutos' },
    { user: 'Carlos López', action: 'actualizó su perfil', time: 'Hace 15 minutos' },
    { user: 'Ana Martínez', action: 'dejó un comentario', time: 'Hace 20 minutos' }
  ];
}
