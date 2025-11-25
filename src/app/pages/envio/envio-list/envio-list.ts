import {Component, inject, OnInit, signal, TemplateRef} from '@angular/core';
import {EnvioService} from '../../../services/envio-service';
import {EnvioModel} from '../../../models/envio-model';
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
import {ENVIO_ESTADO_OPTIONS} from '../../../models/envio-estados';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-envio-list',
  imports: [
    NbButtonModule,
    NbIconModule,
    NbCardModule,
    NbInputModule,
    ReactiveFormsModule,
    NbListModule,
    NbSelectModule,
    DatePipe
  ],
  templateUrl: './envio-list.html',
  styleUrl: './envio-list.scss',
})
export class EnvioList implements OnInit {

  $envioList = signal<EnvioModel[]>([]);
  $pedidos = signal<PedidoModel[]>([]);
  private envioService = inject(EnvioService);
  private pedidoService = inject(PedidoService);
  private dialogService = inject(NbDialogService);
  private toastService = inject(NbToastrService);
  private dialogRef?: NbDialogRef<any>;
  envioIdToEdit?: number;

  estadoOptions = ENVIO_ESTADO_OPTIONS;

  form = new FormGroup({
    idPedido: new FormControl<number | null>(null, [Validators.required]),
    direccionOrigen: new FormControl('', [Validators.required]),
    direccionDestino: new FormControl('', [Validators.required]),
    transportista: new FormControl('', [Validators.required]),
    numeroGuia: new FormControl('', [Validators.required]),
    estadoEnvio: new FormControl('EN_PREPARACION', [Validators.required]),
    fechaEstimadaEntrega: new FormControl(''),
    observaciones: new FormControl(''),
  });

  ngOnInit(): void {
    this.loadEnvios();
    this.loadPedidos();
  }

  openForm(dialog: TemplateRef<any>, envio?: EnvioModel) {
    if (envio) {
      this.envioIdToEdit = envio.id;
      this.form.patchValue({
        idPedido: envio.idPedido,
        direccionOrigen: envio.direccionOrigen,
        direccionDestino: envio.direccionDestino,
        transportista: envio.transportista,
        numeroGuia: envio.numeroGuia,
        estadoEnvio: envio.estadoEnvio,
        fechaEstimadaEntrega: envio.fechaEstimadaEntrega?.toString().split('T')[0] || '',
        observaciones: envio.observaciones || ''
      });
    } else {
      this.envioIdToEdit = undefined;
      this.form.reset({
        estadoEnvio: 'EN_PREPARACION'
      });
    }

    this.dialogRef = this.dialogService.open(dialog);
  }

  openDeleteConfirmation(deleteDialog: TemplateRef<any>, envio: EnvioModel) {
    this.dialogRef = this.dialogService.open(deleteDialog, {
      context: envio
    });
  }

  private loadEnvios(): void {
    this.envioService.list().subscribe({
      next: data => {
        this.$envioList.set(data);
      },
      error: err => {
        this.toastService.danger('Error al cargar envíos', 'Error');
      }
    });
  }

  private loadPedidos(): void {
    this.pedidoService.list().subscribe({
      next: data => {
        this.$pedidos.set(data);
      }
    });
  }

  save() {
    const envio = this.form.getRawValue() as EnvioModel;

    if (this.envioIdToEdit) {
      this.envioService.update(this.envioIdToEdit, envio).subscribe({
        next: () => {
          this.loadEnvios();
          this.form.reset();
          this.toastService.success('Envío actualizado!');
          this.dialogRef?.close();
          this.envioIdToEdit = undefined;
        },
        error: err => {
          this.toastService.danger('Error al actualizar envío', 'Error');
        }
      });
    } else {
      this.envioService.save(envio).subscribe({
        next: () => {
          this.loadEnvios();
          this.form.reset();
          this.toastService.success('Envío creado!');
          this.dialogRef?.close();
        },
        error: err => {
          this.toastService.danger('Error al crear envío', 'Error');
        }
      });
    }
  }

  delete(id: number) {
    this.envioService.delete(id).subscribe({
      next: () => {
        this.loadEnvios();
        this.toastService.success('Envío eliminado!');
        this.dialogRef?.close();
      },
      error: err => {
        this.toastService.danger('Error al eliminar envío', 'Error');
      }
    });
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
}

