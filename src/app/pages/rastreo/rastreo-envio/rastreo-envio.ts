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
  NbLayoutModule,
  NbProgressBarModule,
  NbTableModule,
  NbToastrService
} from '@nebular/theme';
import {FormsModule} from '@angular/forms';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-rastreo-envio',
  imports: [
    NbLayoutModule,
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
  
  numeroSerie = '';

  private envioService = inject(EnvioService);
  private pedidoService = inject(PedidoService);
  private toaster = inject(NbToastrService);

  buscar() {
    if (!this.numeroSerie.trim()) {
      this.toaster.warning('Ingrese un número de serie', 'Advertencia');
      return;
    }

    this.buscarPorNumeroSerie();
  }

  private buscarPorNumeroSerie() {
    this.envioService.getByNumeroGuia(this.numeroSerie).subscribe({
      next: (envio) => {
        this.$envio.set(envio);
        if (envio.idPedido) {
          this.cargarPedido(envio.idPedido);
        }
        this.toaster.success('Envío encontrado', 'Éxito');
      },
      error: () => {
        this.$envio.set(null);
        this.$pedido.set(null);
        this.toaster.danger('No se encontró envío con ese número de serie', 'Error');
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
}

