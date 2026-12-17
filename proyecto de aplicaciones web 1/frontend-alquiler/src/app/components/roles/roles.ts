import { Component, OnInit, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RolService } from '../../services/rol.service';
import { Rol } from '../../models/rol';

@Component({
  selector: 'app-roles',
  imports: [ReactiveFormsModule],
  templateUrl: './roles.html',
  styleUrl: './roles.css',
})
export class Roles implements OnInit {

  roles = signal<Rol[]>([]);
  mensaje = signal('');
  rolForm!: FormGroup;
  editando: boolean = false;
  rolId!: number;

  constructor(
    private rolService: RolService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.rolForm = this.fb.group({
      nombreRol: ['', Validators.required],
      descripcion: ['', Validators.required]
    });
    this.cargarRoles();
  }

  cargarRoles(): void {
    this.rolService.getRoles().subscribe({
      next: data => this.roles.set(data),
      error: err => this.mostrarError(err)
    });
  }

  guardar(): void {
    if (this.rolForm.invalid) return;

    const rol: Rol = this.rolForm.value;

    if (this.editando) {
      this.rolService.actualizarRol(this.rolId, rol).subscribe({
        next: () => { this.resetForm(); this.cargarRoles(); },
        error: err => this.mostrarError(err)
      });
    } else {
      this.rolService.crearRol(rol).subscribe({
        next: () => { this.resetForm(); this.cargarRoles(); },
        error: err => this.mostrarError(err)
      });
    }
  }

  editar(rol: Rol): void {
    this.editando = true;
    this.rolId = rol.idRol!;
    this.rolForm.patchValue(rol);
  }

  eliminar(id: number): void {
    if (confirm('¿Seguro que deseas eliminar este rol?')) {
      this.rolService.eliminarRol(id).subscribe({
        next: () => this.cargarRoles(),
        error: err => this.mostrarError(err)
      });
    }
  }

  resetForm(): void {
    this.editando = false;
    this.mensaje.set('');
    this.rolForm.reset();
  }

  mostrarError(err: any): void {
    this.mensaje.set(err.error?.error ?? 'No se pudo conectar con la API. ¿Está encendido Spring Boot?');
  }
}
