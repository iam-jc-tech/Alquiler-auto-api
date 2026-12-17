import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Inicio } from './components/inicio/inicio';
import { Autos } from './components/autos/autos';
import { Alquileres } from './components/alquileres/alquileres';
import { Usuarios } from './components/usuarios/usuarios';
import { Roles } from './components/roles/roles';
import { Login } from './components/login/login';
import { Cliente } from './components/cliente/cliente';
import { Usuario } from './models/usuario';

@Component({
  imports: [RouterOutlet, Inicio, Autos, Alquileres, Usuarios, Roles, Login, Cliente],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('frontend-alquiler');

  // Sección que se está mostrando: inicio, autos, alquileres, usuarios o roles
  seccion = signal('inicio');

  // Usuario que inició sesión (null = nadie, se muestra el login).
  // Se guarda en localStorage para no perder la sesión al recargar la página.
  usuarioActual = signal<Usuario | null>(this.leerSesion());

  cambiarSeccion(nombre: string): void {
    this.seccion.set(nombre);
  }

  alIngresar(usuario: Usuario): void {
    usuario.contraseña = '';   // no guardamos la contraseña en el navegador
    localStorage.setItem('usuario', JSON.stringify(usuario));
    this.usuarioActual.set(usuario);
    this.seccion.set('inicio');
  }

  cerrarSesion(): void {
    localStorage.removeItem('usuario');
    this.usuarioActual.set(null);
  }

  // Los usuarios con rol CLIENTE solo ven la vista para alquilar autos
  esCliente(): boolean {
    return this.nombreRol() === 'CLIENTE';
  }

  nombreRol(): string {
    const rol = this.usuarioActual()?.rol as { nombreRol?: string } | undefined;
    return rol?.nombreRol ?? '';
  }

  private leerSesion(): Usuario | null {
    const guardado = localStorage.getItem('usuario');
    return guardado ? JSON.parse(guardado) : null;
  }
}
