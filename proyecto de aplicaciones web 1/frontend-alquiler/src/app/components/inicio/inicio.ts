import { Component, OnInit, output, signal } from '@angular/core';
import { forkJoin } from 'rxjs';
import { AutoService } from '../../services/auto.service';
import { AlquilerService } from '../../services/alquiler.service';
import { UsuarioService } from '../../services/usuario.service';
import { RolService } from '../../services/rol.service';

@Component({
  selector: 'app-inicio',
  imports: [],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio implements OnInit {

  // Avisa al App qué sección abrir cuando se hace clic en una tarjeta
  irA = output<string>();

  totalAutos = signal(0);
  autosDisponibles = signal(0);
  totalAlquileres = signal(0);
  totalUsuarios = signal(0);
  totalRoles = signal(0);
  error = signal(false);

  constructor(
    private autoService: AutoService,
    private alquilerService: AlquilerService,
    private usuarioService: UsuarioService,
    private rolService: RolService
  ) {}

  ngOnInit(): void {
    // forkJoin llama a las 4 APIs a la vez y espera todas las respuestas
    forkJoin({
      autos: this.autoService.getAutos(),
      alquileres: this.alquilerService.getAlquileres(),
      usuarios: this.usuarioService.getUsuarios(),
      roles: this.rolService.getRoles()
    }).subscribe({
      next: data => {
        this.totalAutos.set(data.autos.length);
        this.autosDisponibles.set(data.autos.filter(a => a.disponibilidad).length);
        this.totalAlquileres.set(data.alquileres.length);
        this.totalUsuarios.set(data.usuarios.length);
        this.totalRoles.set(data.roles.length);
      },
      error: () => this.error.set(true)
    });
  }
}
