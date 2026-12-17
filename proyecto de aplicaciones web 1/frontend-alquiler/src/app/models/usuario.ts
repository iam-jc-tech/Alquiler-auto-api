import { Rol } from './rol';

export interface Usuario {
  idUsuario?: number;
  nombre: string;
  apellido: string;
  correo: string;
  contraseña: string;
  fechaRegistro?: string;
  rol: Rol | { idRol: number };
}
