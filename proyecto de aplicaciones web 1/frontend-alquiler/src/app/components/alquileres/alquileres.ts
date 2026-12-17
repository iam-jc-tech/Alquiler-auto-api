import { Component, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlquilerService } from '../../services/alquiler.service';
import { AutoService } from '../../services/auto.service';
import { Alquiler } from '../../models/alquiler';
import { Auto } from '../../models/auto';

@Component({
  selector: 'app-alquileres',
  imports: [ReactiveFormsModule, DatePipe],
  templateUrl: './alquileres.html',
  styleUrl: './alquileres.css',
})
export class Alquileres implements OnInit {

  alquileres = signal<Alquiler[]>([]);
  autos = signal<Auto[]>([]);   // para el combo de autos
  mensaje = signal('');
  alquilerForm!: FormGroup;
  editando: boolean = false;
  alquilerId!: number;

  constructor(
    private alquilerService: AlquilerService,
    private autoService: AutoService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.alquilerForm = this.fb.group({
      autoId: ['', Validators.required],
      clienteNombre: ['', Validators.required],
      fechaInicio: ['', Validators.required],
      fechaFin: ['', Validators.required]
    });
    this.cargarAlquileres();
    this.autoService.getAutos().subscribe(data => this.autos.set(data));
  }

  cargarAlquileres(): void {
    this.alquilerService.getAlquileres().subscribe({
      next: data => this.alquileres.set(data),
      error: err => this.mostrarError(err)
    });
  }

  guardar(): void {
    if (this.alquilerForm.invalid) return;

    const f = this.alquilerForm.value;
    const autoId = Number(f.autoId);
    const alquiler: Alquiler = {
      clienteNombre: f.clienteNombre,
      fechaInicio: f.fechaInicio,
      fechaFin: f.fechaFin
    };

    if (this.editando) {
      this.alquilerService.actualizarAlquiler(this.alquilerId, autoId, alquiler).subscribe({
        next: () => { this.resetForm(); this.cargarAlquileres(); },
        error: err => this.mostrarError(err)
      });
    } else {
      this.alquilerService.crearAlquiler(autoId, alquiler).subscribe({
        next: () => { this.resetForm(); this.cargarAlquileres(); },
        error: err => this.mostrarError(err)
      });
    }
  }

  editar(alquiler: Alquiler): void {
    this.editando = true;
    this.alquilerId = alquiler.id!;
    // El input datetime-local necesita el formato "2026-12-01T08:00"
    this.alquilerForm.patchValue({
      autoId: alquiler.auto?.id,
      clienteNombre: alquiler.clienteNombre,
      fechaInicio: alquiler.fechaInicio.substring(0, 16),
      fechaFin: alquiler.fechaFin.substring(0, 16)
    });
  }

  eliminar(id: number): void {
    if (confirm('¿Seguro que deseas eliminar este alquiler?')) {
      this.alquilerService.eliminarAlquiler(id).subscribe({
        next: () => this.cargarAlquileres(),
        error: err => this.mostrarError(err)
      });
    }
  }

  resetForm(): void {
    this.editando = false;
    this.mensaje.set('');
    this.alquilerForm.reset({ autoId: '' });
  }

  // Cantidad de días entre inicio y fin
  dias(a: Alquiler): number {
    const ms = new Date(a.fechaFin).getTime() - new Date(a.fechaInicio).getTime();
    return Math.round(ms / (1000 * 60 * 60 * 24));
  }

  mostrarError(err: any): void {
    this.mensaje.set(err.error?.error ?? 'No se pudo conectar con la API. ¿Está encendido Spring Boot?');
  }
}
