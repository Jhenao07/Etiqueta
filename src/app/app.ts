import { labelProduct } from './etiqueta/interface/labelProduct.interface';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { EtiquetaService } from './etiqueta/services/etiqueta.service';
import { EtiquetaComponent } from "./etiqueta/etiqueta.component";

@Component({
  selector: 'app-root',
  imports: [HttpClientModule, FormsModule, RouterOutlet, EtiquetaComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  codeProduct: string = '';
  labelProduct?:labelProduct;

constructor(private etiquetaService: EtiquetaService) {}

  buscarProducto() {
    if (!this.codeProduct) return;
    this.etiquetaService.buscarPorCodigo(this.codeProduct).subscribe({
      next: (data) => this.labelProduct = data,
      error: (err) => {
        console.error(err);
        this.labelProduct = undefined;
      }
    });
  }

  imprimirEtiqueta() {
    window.print();
  }
}
