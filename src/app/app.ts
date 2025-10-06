import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { EtiquetaService, Producto } from './servicios/etiqueta.service';
import { EtiquetaComponent } from "./etiqueta/etiqueta.component";

@Component({
  selector: 'app-root',
  imports: [HttpClientModule, FormsModule, RouterOutlet, EtiquetaComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  codigo: string = '';
  color: string = '';
  nombreSustancia: string = '';
  indicaciones: string = '';
  consejos: string = '';
  fabricante: string = '';
  lote: string = '';
  cantidad: string = '';

  producto?:Producto;

constructor(private etiquetaService: EtiquetaService) {}

  buscarProducto() {
    if (!this.codigo) return;
    this.etiquetaService.buscarPorCodigo(this.codigo).subscribe({
      next: (data) => this.producto = data,
      error: (err) => {
        console.error(err);
        this.producto = undefined;
      }
    });
  }


  imprimirEtiqueta() {
    window.print();
  }
}
