import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Alquiler } from '../models/alquiler';

@Injectable({
  providedIn: 'root'
})
export class AlquilerService {

  private apiUrl = 'http://localhost:8080/api/alquileres';

  constructor(private http: HttpClient) {}

  // GET - listar
  getAlquileres(): Observable<Alquiler[]> {
    return this.http.get<Alquiler[]>(this.apiUrl);
  }

  // GET - por id
  getAlquilerById(id: number): Observable<Alquiler> {
    return this.http.get<Alquiler>(`${this.apiUrl}/${id}`);
  }

  // POST - crear (el alquiler se crea para un auto)
  crearAlquiler(autoId: number, alquiler: Alquiler): Observable<Alquiler> {
    return this.http.post<Alquiler>(`${this.apiUrl}/auto/${autoId}`, alquiler);
  }

  // PUT - actualizar
  actualizarAlquiler(id: number, autoId: number, alquiler: Alquiler): Observable<Alquiler> {
    return this.http.put<Alquiler>(`${this.apiUrl}/${id}/auto/${autoId}`, alquiler);
  }

  // DELETE - eliminar
  eliminarAlquiler(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
