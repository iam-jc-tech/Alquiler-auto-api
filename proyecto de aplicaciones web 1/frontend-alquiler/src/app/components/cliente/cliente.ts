import { Component, OnInit, input, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AutoService } from '../../services/auto.service';
import { AlquilerService } from '../../services/alquiler.service';
import { Auto } from '../../models/auto';
import { Alquiler } from '../../models/alquiler';
import { Usuario } from '../../models/usuario';

/**
 * Vista para usuarios con rol CLIENTE:
 * ve los autos disponibles, elige uno, pone las fechas y lo alquila.
 * Abajo ve la lista de sus propios alquileres.
 */
@Component({
  selector: 'app-cliente',
  imports: [ReactiveFormsModule, DatePipe],
  templateUrl: './cliente.html',
  styleUrl: './cliente.css',
})
export class Cliente implements OnInit {

  // Usuario logueado (lo envía App)
  usuario = input.required<Usuario>();

  autos = signal<Auto[]>([]);
  misAlquileres = signal<Alquiler[]>([]);
  autoElegido = signal<Auto | null>(null);
  mensaje = signal('');
  exito = signal('');
  alquilerForm: FormGroup;

  constructor(
    private autoService: AutoService,
    private alquilerService: AlquilerService,
    private fb: FormBuilder
  ) {
    this.alquilerForm = this.fb.group({
      fechaInicio: ['', Validators.required],
      fechaFin: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.cargarDatos();
  }

  // Nombre completo del cliente: se guarda en alquileres.cliente_nombre
  nombreCliente(): string {
    return `${this.usuario().nombre} ${this.usuario().apellido}`;
  }

  cargarDatos(): void {
    // Solo se muestran los autos con disponibilidad = true
    this.autoService.getAutos().subscribe({
      next: data => this.autos.set(data.filter(a => a.disponibilidad)),
      error: () => this.mensaje.set('No se pudo conectar con la API. ¿Está encendido Spring Boot?')
    });
    // Solo los alquileres hechos con el nombre de este cliente
    this.alquilerService.getAlquileres().subscribe(data =>
      this.misAlquileres.set(data.filter(a => a.clienteNombre === this.nombreCliente()))
    );
  }

  elegir(auto: Auto): void {
    this.autoElegido.set(auto);
    this.mensaje.set('');
    this.exito.set('');
    this.alquilerForm.reset();
  }

  cancelar(): void {
    this.autoElegido.set(null);
    this.mensaje.set('');
  }

  alquilar(): void {
    const auto = this.autoElegido();
    if (!auto || this.alquilerForm.invalid) return;

    const f = this.alquilerForm.value;
    const alquiler: Alquiler = {
      clienteNombre: this.nombreCliente(),
      fechaInicio: f.fechaInicio,
      fechaFin: f.fechaFin
    };

    this.alquilerService.crearAlquiler(auto.id!, alquiler).subscribe({
      next: () => {
        this.exito.set(`¡Listo! Alquilaste el ${auto.marca} ${auto.modelo}.`);
        this.autoElegido.set(null);
        this.cargarDatos();
      },
      // El backend avisa si las fechas son inválidas o el auto ya está ocupado
      error: err => this.mensaje.set(err.error?.error ?? 'No se pudo registrar el alquiler')
    });
  }
}
