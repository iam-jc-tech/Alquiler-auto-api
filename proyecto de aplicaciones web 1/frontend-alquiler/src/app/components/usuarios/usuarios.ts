import { Component, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UsuarioService } from '../../services/usuario.service';
import { RolService } from '../../services/rol.service';
import { Usuario } from '../../models/usuario';
import { Rol } from '../../models/rol';

@Component({
  selector: 'app-usuarios',
  imports: [ReactiveFormsModule, DatePipe],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.css',
})
export class Usuarios implements OnInit {

  usuarios = signal<Usuario[]>([]);
  roles = signal<Rol[]>([]);   // para el combo de roles
  mensaje = signal('');
  usuarioForm!: FormGroup;
  editando: boolean = false;
  usuarioId!: number;

  constructor(
    private usuarioService: UsuarioService,
    private rolService: RolService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.usuarioForm = this.fb.group({
      nombre: ['', Validators.required],
      apellido: ['', Validators.required],
      correo: ['', [Validators.required, Validators.email]],
      contraseña: ['', Validators.required],
      idRol: ['', Validators.required]
    });
    this.cargarUsuarios();
    this.rolService.getRoles().subscribe(data => this.roles.set(data));
  }

  cargarUsuarios(): void {
    this.usuarioService.getUsuarios().subscribe({
      next: data => this.usuarios.set(data),
      error: err => this.mostrarError(err)
    });
  }

  guardar(): void {
    if (this.usuarioForm.invalid) return;

    const f = this.usuarioForm.value;
    // El backend espera el rol como objeto: { idRol: 1 }
    const usuario: Usuario = {
      nombre: f.nombre,
      apellido: f.apellido,
      correo: f.correo,
      contraseña: f.contraseña,
      rol: { idRol: Number(f.idRol) }
    };

    if (this.editando) {
      this.usuarioService.actualizarUsuario(this.usuarioId, usuario).subscribe({
        next: () => { this.resetForm(); this.cargarUsuarios(); },
        error: err => this.mostrarError(err)
      });
    } else {
      this.usuarioService.crearUsuario(usuario).subscribe({
        next: () => { this.resetForm(); this.cargarUsuarios(); },
        error: err => this.mostrarError(err)
      });
    }
  }

  editar(usuario: Usuario): void {
    this.editando = true;
    this.usuarioId = usuario.idUsuario!;
    this.usuarioForm.patchValue({ ...usuario, idRol: usuario.rol?.idRol });
  }

  eliminar(id: number): void {
    if (confirm('¿Seguro que deseas eliminar este usuario?')) {
      this.usuarioService.eliminarUsuario(id).subscribe({
        next: () => this.cargarUsuarios(),
        error: err => this.mostrarError(err)
      });
    }
  }

  resetForm(): void {
    this.editando = false;
    this.mensaje.set('');
    this.usuarioForm.reset({ idRol: '' });
  }

  nombreRol(usuario: Usuario): string {
    return (usuario.rol as Rol)?.nombreRol ?? '';
  }

  mostrarError(err: any): void {
    this.mensaje.set(err.error?.error ?? 'No se pudo conectar con la API. ¿Está encendido Spring Boot?');
  }
}
