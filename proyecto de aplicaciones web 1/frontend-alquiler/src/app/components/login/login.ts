import { Component, output, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UsuarioService } from '../../services/usuario.service';
import { Usuario } from '../../models/usuario';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  // Avisa al componente principal (App) que el login fue correcto
  ingreso = output<Usuario>();

  loginForm: FormGroup;
  mensaje = signal('');
  cargando = signal(false);

  constructor(private usuarioService: UsuarioService, private fb: FormBuilder) {
    this.loginForm = this.fb.group({
      correo: ['', [Validators.required, Validators.email]],
      contraseña: ['', Validators.required]
    });
  }

  ingresar(): void {
    if (this.loginForm.invalid) return;
    this.mensaje.set('');
    this.cargando.set(true);

    const { correo, contraseña } = this.loginForm.value;

    this.usuarioService.login(correo, contraseña).subscribe({
      next: (usuario) => {
        this.cargando.set(false);
        this.ingreso.emit(usuario);
      },
      error: (err) => {
        this.cargando.set(false);
        if (err.status === 401) {
          this.mensaje.set('Correo o contraseña incorrectos');
        } else {
          this.mensaje.set('No se pudo conectar con el servidor. ¿Está corriendo Spring Boot?');
        }
      }
    });
  }
}
