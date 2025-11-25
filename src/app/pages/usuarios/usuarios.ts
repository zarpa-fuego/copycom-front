import {Component, inject, OnInit, signal, TemplateRef} from '@angular/core';
import {UsuarioService} from '../../services/usuario-service';
import {UsuarioModel} from '../../models/usuario-model';
import {
  NbButtonModule,
  NbCardModule,
  NbDialogRef,
  NbDialogService,
  NbIconModule,
  NbInputModule,
  NbListModule,
  NbSelectModule,  // ✅ Añadir
  NbToastrService
} from '@nebular/theme';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {RolService} from '../../services/rol-service';
import {RolModel} from '../../models/rol-model';

@Component({
  selector: 'app-usuarios',
  imports: [
    NbButtonModule,
    NbCardModule,
    NbIconModule,
    NbInputModule,
    NbListModule,
    NbSelectModule,  // ✅ Añadir
    ReactiveFormsModule
  ],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.scss',
})
export class Usuarios implements OnInit {

  $usuarioModelList = signal<UsuarioModel[]>([])
  $rolModelList = signal<RolModel[]>([])

  private usuarioService = inject(UsuarioService);
  private dialogService = inject(NbDialogService);
  private toast = inject(NbToastrService);
  private rolService = inject(RolService)

  form = new FormGroup({
    username: new FormControl('', [Validators.required, Validators.minLength(4), Validators.maxLength(50)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    nombre: new FormControl('', [Validators.required]),
    apellido: new FormControl('', [Validators.required]),
    roles: new FormControl<string[]>([], [Validators.required])  // ✅ Añadir control de roles
  });

  private dialogRef?: NbDialogRef<any>;
  usuarioIdToEdit?: number = 0;

  ngOnInit(): void {
    this.loadUsuarios();
    this.loadRoles();
  }

  private loadUsuarios() {
    this.usuarioService.list().subscribe({
      next: data => {
        this.$usuarioModelList.set(data);
      }
    })
  }

  private loadRoles() {
    this.rolService.list().subscribe({
      next: data => {
        this.$rolModelList.set(data);
      }
    })
  }

  openForm(dialog: TemplateRef<any>, usuario?: UsuarioModel) {
    if (usuario) {
      // Modo editar
      this.usuarioIdToEdit = usuario.id;

      // ✅ Hacer el password opcional en edición
      this.form.get('password')?.clearValidators();
      this.form.get('password')?.setValidators([Validators.minLength(6)]);
      this.form.get('password')?.updateValueAndValidity();

      this.form.patchValue({
        nombre: usuario.nombre,
        apellido: usuario.apellido,
        username: usuario.username,
        email: usuario.email,
        roles: usuario.roles || []  // ✅ Cargar roles
      });

      // No cargar password en edición
      this.form.get('password')?.setValue('');

    } else {
      // Modo crear
      this.usuarioIdToEdit = undefined;

      // ✅ Restaurar validación required para password
      this.form.get('password')?.setValidators([Validators.required, Validators.minLength(6)]);
      this.form.get('password')?.updateValueAndValidity();

      this.form.reset();
      this.form.patchValue({
        roles: []  // ✅ Inicializar roles vacío
      });
    }

    this.dialogRef = this.dialogService.open(dialog, {
      context: 'this is some additional data passed to dialog'
    });
  }

  openDeleteConfirmation(deleteDialog: TemplateRef<any>, usuario: UsuarioModel) {
    this.dialogRef = this.dialogService.open(deleteDialog, {
      context: usuario
    });
  }

  save() {
    const usuario = this.form.getRawValue() as UsuarioModel;

    // ✅ Si está editando y el password está vacío, no enviarlo


    if (this.usuarioIdToEdit) {
      this.usuarioService.update(this.usuarioIdToEdit, usuario).subscribe({
        next: data => {
          this.loadUsuarios();
          this.form.reset();
          this.toast.success("Usuario Actualizado");
          this.dialogRef?.close();
          this.usuarioIdToEdit = undefined;
        },
        error: error => {
          this.toast.danger("Error al actualizar: " + (error.error?.message || error.message));
        }
      });
    } else {
      // crear
      this.usuarioService.save(usuario).subscribe({
        next: data => {
          this.loadUsuarios();
          this.form.reset();
          this.toast.success("Usuario registrado");
          this.dialogRef?.close();
        },
        error: error => {
          this.toast.danger("Error al crear: " + (error.error?.message || error.message));
        }
      })
    }
  }

  delete(id: number) {
    this.usuarioService.delete(id).subscribe({
      next: () => {
        this.loadUsuarios();
        this.toast.success("Usuario eliminado");
        this.dialogRef?.close();
      },
      error: error => {
        this.toast.danger("Error al eliminar");
      }
    });
  }
}
