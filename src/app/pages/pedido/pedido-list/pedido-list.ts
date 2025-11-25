import {Component, inject, OnInit, signal, TemplateRef} from '@angular/core';
import {PedidoService} from '../../../services/pedido-service';
import {PedidoModel} from '../../../models/pedido-model';
import {
  NbButtonModule,
  NbCardModule,
  NbDialogRef,
  NbDialogService,
  NbIconModule,
  NbInputModule,
  NbListModule,
  NbSelectModule,
  NbToastrService
} from '@nebular/theme';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {PEDIDO_ESTADO_OPTIONS, PEDIDO_PRIORIDAD_OPTIONS} from '../../../models/pedido-estados';

@Component({
  selector: 'app-pedido-list',
  imports: [
    NbButtonModule,
    NbIconModule,
    NbCardModule,
    NbInputModule,
    ReactiveFormsModule,
    NbListModule,
    NbSelectModule
  ],
  templateUrl: './pedido-list.html',
  styleUrl: './pedido-list.scss',
})
export class PedidoList implements OnInit {

  $pedidoList = signal<PedidoModel[]>([]);
  private pedidoService = inject(PedidoService);
  private dialogService = inject(NbDialogService);
  private toastService = inject(NbToastrService);
  private dialogRef?: NbDialogRef<any>;
  pedidoIdToEdit?: number;

  estadoOptions = PEDIDO_ESTADO_OPTIONS;
  prioridadOptions = PEDIDO_PRIORIDAD_OPTIONS;

  form = new FormGroup({
    numeroPedido: new FormControl('', [Validators.required]),
    estadoPedido: new FormControl('PENDIENTE', [Validators.required]),
    prioridad: new FormControl('NORMAL', [Validators.required]),
    subtotal: new FormControl('0.00', [Validators.required]),
    descuento: new FormControl('0.00'),
    total: new FormControl('0.00', [Validators.required]),
    idCliente: new FormControl('', [Validators.required]),
    fechaEntregaEstimada: new FormControl(''),
    observaciones: new FormControl(''),
  });

  ngOnInit(): void {
    this.loadPedidos();
  }

  openForm(dialog: TemplateRef<any>, pedido?: PedidoModel) {
    if (pedido) {
      this.pedidoIdToEdit = pedido.id;
      this.form.patchValue({
        numeroPedido: pedido.numeroPedido,
        estadoPedido: pedido.estadoPedido,
        prioridad: pedido.prioridad,
        subtotal: pedido.subtotal,
        descuento: pedido.descuento,
        total: pedido.total,
        idCliente: pedido.idCliente,
        fechaEntregaEstimada: pedido.fechaEntregaEstimada?.toString().split('T')[0] || '',
        observaciones: pedido.observaciones || ''
      });
    } else {
      this.pedidoIdToEdit = undefined;
      this.form.reset({
        estadoPedido: 'PENDIENTE',
        prioridad: 'NORMAL',
        subtotal: '0.00',
        descuento: '0.00',
        total: '0.00'
      });
    }

    this.dialogRef = this.dialogService.open(dialog);
  }

  openDeleteConfirmation(deleteDialog: TemplateRef<any>, pedido: PedidoModel) {
    this.dialogRef = this.dialogService.open(deleteDialog, {
      context: pedido
    });
  }

  private loadPedidos(): void {
    this.pedidoService.list().subscribe({
      next: data => {
        this.$pedidoList.set(data);
      },
      error: err => {
        this.toastService.danger('Error al cargar pedidos', 'Error');
      }
    });
  }

  save() {
    const pedido = this.form.getRawValue() as PedidoModel;
    
    // Calcular total si no está calculado
    if (!pedido.total || pedido.total === '0.00') {
      const subtotal = parseFloat(pedido.subtotal || '0');
      const descuento = parseFloat(pedido.descuento || '0');
      pedido.total = (subtotal - descuento).toFixed(2);
    }

    if (this.pedidoIdToEdit) {
      this.pedidoService.update(this.pedidoIdToEdit, pedido).subscribe({
        next: () => {
          this.loadPedidos();
          this.form.reset();
          this.toastService.success('Pedido actualizado!');
          this.dialogRef?.close();
          this.pedidoIdToEdit = undefined;
        },
        error: err => {
          this.toastService.danger('Error al actualizar pedido', 'Error');
        }
      });
    } else {
      this.pedidoService.save(pedido).subscribe({
        next: () => {
          this.loadPedidos();
          this.form.reset();
          this.toastService.success('Pedido creado!');
          this.dialogRef?.close();
        },
        error: err => {
          this.toastService.danger('Error al crear pedido', 'Error');
        }
      });
    }
  }

  delete(id: number) {
    this.pedidoService.delete(id).subscribe({
      next: () => {
        this.loadPedidos();
        this.toastService.success('Pedido eliminado!');
        this.dialogRef?.close();
      },
      error: err => {
        this.toastService.danger('Error al eliminar pedido', 'Error');
      }
    });
  }

  getEstadoBadgeClass(estado: string): string {
    switch (estado) {
      case 'COMPLETADO': return 'bg-light-success text-success';
      case 'EN_PROCESO': return 'bg-light-info text-info';
      case 'CANCELADO': return 'bg-light-danger text-danger';
      default: return 'bg-light-warning text-warning';
    }
  }
}

