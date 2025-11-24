import {Component, inject, OnInit, signal, TemplateRef} from '@angular/core';
import {CategoriaService} from '../../../services/categoria-service';
import {CategoriaModel} from '../../../models/categoria-model';
import {
  NbButtonModule,
  NbCardModule,
  NbDialogRef,
  NbDialogService,
  NbIconModule,
  NbInputModule, NbListModule,
  NbToastrService
} from '@nebular/theme';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';

@Component({
  selector: 'app-categoria-list',
  imports: [
    NbButtonModule,
    NbIconModule,
    NbCardModule,
    NbInputModule,
    ReactiveFormsModule,
    NbListModule
  ],
  templateUrl: './categoria-list.html',
  styleUrl: './categoria-list.scss',
})
export class CategoriaList implements OnInit {

  $categoriaModelList = signal<CategoriaModel[]>([])
  private categoriaService = inject(CategoriaService);
  private dialogService = inject(NbDialogService);
  private toastService = inject(NbToastrService);
  private dialogRef?: NbDialogRef<any>;
   categoriaIdToEdit?: number;

  form = new FormGroup({
    nombre: new FormControl('', [Validators.required]),
    descripcion: new FormControl('', [Validators.required]),
  })

  ngOnInit(): void {
    this.loadCategorias();
  }

  openForm(dialog: TemplateRef<any>, categoria?: CategoriaModel) {
    if (categoria) {
      // Modo edición
      this.categoriaIdToEdit = categoria.id;
      this.form.patchValue({
        nombre: categoria.nombre,
        descripcion: categoria.descripcion
      });
    } else {
      // Modo creación
      this.categoriaIdToEdit = undefined;
      this.form.reset();
    }

    this.dialogRef = this.dialogService.open(dialog, {
      context: 'this is some additional data passed to dialog'
    });
  }

  openDeleteConfirmation(deleteDialog: TemplateRef<any>, categoria: CategoriaModel) {
    this.dialogRef = this.dialogService.open(deleteDialog, {
      context: categoria
    });
  }

  private loadCategorias(): void {
    this.categoriaService.list().subscribe({
      next: data => {
        this.$categoriaModelList.set(data);
      }
    })
  }

  save() {
    const categoria = this.form.getRawValue() as CategoriaModel;

    if (this.categoriaIdToEdit) {
      // Actualizar
      this.categoriaService.update(this.categoriaIdToEdit, categoria).subscribe({
        next: data => {
          this.loadCategorias();
          this.form.reset();
          this.toastService.success('Categoría actualizada!');
          this.dialogRef?.close();
          this.categoriaIdToEdit = undefined;
        },
        error: err => {
          if (err.error.status === 403) {
          }
        }
      });
    } else {
      // Crear
      this.categoriaService.save(categoria).subscribe({
        next: data => {
          this.loadCategorias();
          this.form.reset();
          this.toastService.success('Categoría registrada!');
          this.dialogRef?.close();
        },
        error: err => {
          if (err.error.status === 403) {
          }
        }
      });
    }
  }

  delete(id: number) {
    this.categoriaService.delete(id).subscribe({
      next: () => {
        this.loadCategorias();
        this.toastService.success('Categoría eliminada!');
        this.dialogRef?.close();
      },
      error: err => {
        if (err.error.status === 403) {
        } else {
          this.toastService.danger("Error al eliminar la categoría", "Error");
        }
      }
    });
  }
}
