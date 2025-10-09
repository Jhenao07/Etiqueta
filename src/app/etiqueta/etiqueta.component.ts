import { LoadConfigFile } from './../../../node_modules/rollup/dist/loadConfigFile.d';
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
    spinner : boolean = false;
    error: string = '';
    loading: boolean = false;

  constructor(private EtiquetaService: EtiquetaService) {}

    buscarProducto() {
      this.spinner = true;
      if (!this.codigo) return;

        this.loading = true;
        this.error = '';
        this.producto = undefined;

        setTimeout(() => {
          this.EtiquetaService.buscarPorCodigo(this.codigo).subscribe({
            next: (data) => {
              if (data) {
               this.producto = data;
                this.spinner = false;
              }else {
                this.error = 'Producto no encontrado';
             }
               this.spinner = false;
            },
            error: (err) => {
            console.error('Error al buscar el producto', err);
            this.error = 'Error al buscar el producto';
            this.producto = undefined;
            this.spinner = false;
            this.loading = false
            }
          });
        }, 2000);
    }


    imprimirEtiqueta() {

      const etiquetaElement = document.getElementById('etiqueta-producto');
      if (!etiquetaElement) return;

      const contenidoOrginal = document.body.innerHTML;
      document.body.innerHTML = etiquetaElement.innerHTML;
      window.print();
      document.body.innerHTML = contenidoOrginal;
      window.location.reload();
    }
  }


