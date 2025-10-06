import { EtiquetaService } from './../servicios/etiqueta.service';
import { ChangeDetectionStrategy, Component, } from '@angular/core';
import { Producto } from '../servicios/etiqueta.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-etiqueta',
  imports: [FormsModule, CommonModule],
  templateUrl: './etiqueta.component.html',
  styleUrl: './etiqueta.component.css',

})
export class EtiquetaComponent {
    codigo: string = '';
    color: string = '';
    nombreSustancia: string = '';
    indicaciones: string = '';
    consejos: string = '';
    fabricante: string = '';
    lote: string = '';
    cantidad: string = '';

    producto?:Producto;

  constructor(private EtiquetaService: EtiquetaService) {}

    buscarProducto() {
      if (!this.codigo) return;
      this.EtiquetaService.buscarPorCodigo(this.codigo).subscribe({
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


