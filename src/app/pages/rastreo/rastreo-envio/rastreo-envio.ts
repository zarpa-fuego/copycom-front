import {Component, inject, signal} from '@angular/core';
import {EnvioService} from '../../../services/envio-service';
import {PedidoService} from '../../../services/pedido-service';
import {EnvioModel} from '../../../models/envio-model';
import {PedidoModel} from '../../../models/pedido-model';
import {
  NbAlertModule,
  NbButtonModule,
  NbCardModule,
  NbIconModule,
  NbInputModule,
  NbProgressBarModule,
  NbTableModule,
  NbToastrService
} from '@nebular/theme';
import {FormsModule} from '@angular/forms';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-rastreo-envio',
  imports: [
    NbCardModule,
    NbInputModule,
    NbButtonModule,
    NbIconModule,
    NbAlertModule,
    NbProgressBarModule,
    NbTableModule,
    FormsModule,
    DatePipe
  ],
  templateUrl: './rastreo-envio.html',
  styleUrl: './rastreo-envio.scss',
})
export class RastreoEnvio {
  $envio = signal<EnvioModel | null>(null);
  $pedido = signal<PedidoModel | null>(null);
  $loading = signal<boolean>(false);
  
  numeroSerie = '';

  private envioService = inject(EnvioService);
  private pedidoService = inject(PedidoService);
  private toaster = inject(NbToastrService);

  buscar() {
    const numeroSerieTrimmed = this.numeroSerie.trim();
    
    if (!numeroSerieTrimmed) {
      this.toaster.warning('Ingrese un número de serie', 'Advertencia');
      return;
    }

    // Validación básica de formato (opcional)
    if (numeroSerieTrimmed.length < 3) {
      this.toaster.warning('El número de serie debe tener al menos 3 caracteres', 'Advertencia');
      return;
    }

    this.buscarPorNumeroSerie();
  }

  private buscarPorNumeroSerie() {
    this.$loading.set(true);
    this.$envio.set(null);
    this.$pedido.set(null);

    this.envioService.getByNumeroGuia(this.numeroSerie.trim()).subscribe({
      next: (envio) => {
        this.$envio.set(envio);
        if (envio.idPedido) {
          this.cargarPedido(envio.idPedido);
        }
        this.toaster.success('Envío encontrado', 'Éxito');
        this.$loading.set(false);
      },
      error: (err) => {
        this.$envio.set(null);
        this.$pedido.set(null);
        const errorMessage = err?.error?.message || 'No se encontró envío con ese número de serie';
        this.toaster.danger(errorMessage, 'Error');
        this.$loading.set(false);
      }
    });
  }

  private cargarPedido(pedidoId: number) {
    this.pedidoService.getById(pedidoId).subscribe({
      next: (pedido) => {
        this.$pedido.set(pedido);
      },
      error: () => {
        // Si no se puede cargar el pedido, no es crítico
      }
    });
  }

  getEstadoProgress(estado: string): number {
    switch (estado) {
      case 'EN_PREPARACION': return 20;
      case 'EN_TRANSITO': return 50;
      case 'EN_REPARTO': return 80;
      case 'ENTREGADO': return 100;
      case 'CANCELADO': return 0;
      default: return 0;
    }
  }

  getEstadoColor(estado: string): string {
    switch (estado) {
      case 'ENTREGADO': return 'success';
      case 'EN_TRANSITO': return 'info';
      case 'EN_REPARTO': return 'warning';
      case 'CANCELADO': return 'danger';
      default: return 'primary';
    }
  }

  getEstadoMensaje(estado: string): string {
    switch (estado) {
      case 'EN_PREPARACION': return 'Tu envío está siendo preparado en nuestro almacén';
      case 'EN_TRANSITO': return 'Tu envío está en camino hacia su destino';
      case 'EN_REPARTO': return 'Tu envío está siendo entregado en tu zona';
      case 'ENTREGADO': return '¡Tu envío ha sido entregado exitosamente!';
      case 'CANCELADO': return 'Este envío ha sido cancelado';
      default: return 'Estado desconocido';
    }
  }

  getEstadoBadgeClass(estado: string): string {
    switch (estado) {
      case 'ENTREGADO': return 'bg-light-success text-success';
      case 'EN_TRANSITO': return 'bg-light-info text-info';
      case 'EN_REPARTO': return 'bg-light-warning text-warning';
      case 'CANCELADO': return 'bg-light-danger text-danger';
      default: return 'bg-light-primary text-primary';
    }
  }

  getPedidoEstadoBadgeClass(estado: string): string {
    switch (estado) {
      case 'COMPLETADO': return 'bg-light-success text-success';
      case 'EN_PROCESO': return 'bg-light-info text-info';
      case 'CANCELADO': return 'bg-light-danger text-danger';
      default: return 'bg-light-warning text-warning';
    }
  }

  getEstadoLabel(estado: string): string {
    const estadoMap: { [key: string]: string } = {
      'EN_PREPARACION': 'En Preparación',
      'EN_TRANSITO': 'En Tránsito',
      'EN_REPARTO': 'En Reparto',
      'ENTREGADO': 'Entregado',
      'CANCELADO': 'Cancelado'
    };
    return estadoMap[estado] || estado;
  }

  getPedidoEstadoLabel(estado: string): string {
    const estadoMap: { [key: string]: string } = {
      'PENDIENTE': 'Pendiente',
      'EN_PROCESO': 'En Proceso',
      'COMPLETADO': 'Completado',
      'CANCELADO': 'Cancelado'
    };
    return estadoMap[estado] || estado;
  }

  formatFecha(fecha: string | Date | undefined): string {
    if (!fecha) return 'No especificada';
    const date = new Date(fecha);
    return date.toLocaleDateString('es-PE', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  calcularDiasRestantes(fechaEstimada: string | Date | undefined): number | null {
    if (!fechaEstimada) return null;
    const hoy = new Date();
    const estimada = new Date(fechaEstimada);
    const diffTime = estimada.getTime() - hoy.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  }

  abs(num: number): number {
    return Math.abs(num);
  }
}

