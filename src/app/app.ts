import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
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

  imprimirEtiqueta() {
    window.print();
  }
}
