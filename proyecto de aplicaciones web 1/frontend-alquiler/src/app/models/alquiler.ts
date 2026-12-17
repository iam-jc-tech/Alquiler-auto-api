import { Auto } from './auto';

export interface Alquiler {
  id?: number;
  auto?: Auto;
  clienteNombre: string;
  fechaInicio: string;
  fechaFin: string;
}
