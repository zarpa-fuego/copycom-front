import {Component, inject, signal} from '@angular/core';
import {PedidoConsultaService} from './pedido-consulta-service';
import {PedidoConsultaModel} from './pedido-consulta-model';
import {
  NbAlertModule,
  NbButtonModule,
  NbCardModule,
  NbIconModule, NbInputModule,
  NbLayoutModule,  // ⬅️ Agregar
  NbToastrService
} from '@nebular/theme';
import {FormsModule} from '@angular/forms';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-pedido-consulta',
  imports: [
    NbButtonModule,
    NbIconModule,
    FormsModule,
    DatePipe,
    NbCardModule,
    NbAlertModule,
    NbLayoutModule,
    NbInputModule,
    // ⬅️ Agregar
  ],
  templateUrl: './pedido-consulta.html',
  styleUrl: './pedido-consulta.scss',
})
export class PedidoConsulta {

  $pedidoConsultaModel = signal<PedidoConsultaModel | null>(null)

  serieNumeroSearch = '';

  private pedidoConsultaService = inject(PedidoConsultaService);
  private toaster = inject(NbToastrService);

  searchPedido() {
    if (!this.serieNumeroSearch.trim()) {
      this.toaster.warning('Ingrese un número de serie');
      return;
    }
    this.searchPedidoConsulta();
  }

  private searchPedidoConsulta() {
    this.pedidoConsultaService.getPedidoConsultaBySerieNumero(this.serieNumeroSearch).subscribe(
      {
        next: data => {
          this.$pedidoConsultaModel.set(data);
          this.toaster.success('Pedido encontrado');
        },
        error: error => {
          this.$pedidoConsultaModel.set(null);
          this.toaster.danger('Pedido no encontrado');
        }
      }
    )
  }
}
