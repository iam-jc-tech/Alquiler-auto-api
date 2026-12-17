import { Component, OnInit, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AutoService } from '../../services/auto.service';
import { Auto } from '../../models/auto';

@Component({
  selector: 'app-autos',
  imports: [ReactiveFormsModule],
  templateUrl: './autos.html',
  styleUrl: './autos.css',
})
export class Autos implements OnInit {

  autos = signal<Auto[]>([]);
  mensaje = signal('');
  autoForm!: FormGroup;
  editando: boolean = false;
  autoId!: number;

  constructor(
    private autoService: AutoService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.autoForm = this.fb.group({
      marca: ['', Validators.required],
      modelo: ['', Validators.required],
      color: ['', Validators.required],
      placa: ['', Validators.required],
      capacidad: [5, [Validators.required, Validators.min(1)]],
      cajaCambios: ['Automatica', Validators.required],
      imagen: ['', Validators.required],
      usaGasolina: [true],
      disponibilidad: [true]
    });
    this.cargarAutos();
  }

  cargarAutos(): void {
    this.autoService.getAutos().subscribe({
      next: data => this.autos.set(data),
      error: err => this.mostrarError(err)
    });
  }

  guardar(): void {
    if (this.autoForm.invalid) return;

    const auto: Auto = this.autoForm.value;

    if (this.editando) {
      this.autoService.actualizarAuto(this.autoId, auto).subscribe({
        next: () => { this.resetForm(); this.cargarAutos(); },
        error: err => this.mostrarError(err)
      });
    } else {
      this.autoService.crearAuto(auto).subscribe({
        next: () => { this.resetForm(); this.cargarAutos(); },
        error: err => this.mostrarError(err)
      });
    }
  }

  editar(auto: Auto): void {
    this.editando = true;
    this.autoId = auto.id!;
    this.autoForm.patchValue(auto);
  }

  eliminar(id: number): void {
    if (confirm('¿Seguro que deseas eliminar este auto?')) {
      this.autoService.eliminarAuto(id).subscribe({
        next: () => this.cargarAutos(),
        error: err => this.mostrarError(err)
      });
    }
  }

  resetForm(): void {
    this.editando = false;
    this.mensaje.set('');
    this.autoForm.reset({ capacidad: 5, cajaCambios: 'Automatica', usaGasolina: true, disponibilidad: true });
  }

  mostrarError(err: any): void {
    this.mensaje.set(err.error?.error ?? 'No se pudo conectar con la API. ¿Está encendido Spring Boot?');
  }
}
