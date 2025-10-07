import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';


export interface Producto {
  codigo: string;
  color: string;
  proteccion: string[],
  nombreSustancia: string;
  fabricante: string;
  lote: string;
  cantidad: string;
  indicaciones: string;
  consejos: string;
  pictogramas: string[];
}


@Injectable({
  providedIn: 'root'
})
export class EtiquetaService {
  private baseUrl = 'http://localhost:3000/api/inventario';
  constructor(private http: HttpClient) { }


   obtenerInventario(): Observable<Producto[]> {
    return this.http.get<Producto[]>(this.baseUrl);
  }

  buscarPorCodigo(codigo: string): Observable<Producto> {
    return this.http.get<Producto>(`${this.baseUrl}/${codigo}`);
  }
}

