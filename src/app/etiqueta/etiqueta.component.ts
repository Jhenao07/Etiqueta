import { EtiquetaService } from './services/etiqueta.service';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { labelProduct, storageColor, hazards } from './interface/labelProduct.interface';

@Component({
  selector: 'app-etiqueta',
  imports: [FormsModule, CommonModule],
  templateUrl: './etiqueta.component.html',
  styleUrl: './etiqueta.component.css',

})
export class EtiquetaComponent {
    codeProduct = signal ('');
    labelProduct = signal<labelProduct | undefined>(undefined);
    storageColor = signal<storageColor | undefined>(undefined);
    hazards = signal<hazards[] | undefined>(undefined);
    spinner = signal(false);
    error = signal('');



  constructor(private EtiquetaService: EtiquetaService) {}

    buscarProducto() {
      this.spinner.set (true);
      if (!this.codeProduct) return;

        this.error.set ('');
        this.labelProduct.set (undefined);
        this.hazards.set (undefined);

        setTimeout(() => {
          this.EtiquetaService.buscarPorCodigo(this.codeProduct()).subscribe({
            next: (data) => {
              this.labelProduct.set (data);
                this.hazards.set(data?.hazards);
              this.spinner.set (false);
         },
            error: (err) => {
              console.error('Error al buscar el producto', err);
              this.error.set ('Error al buscar el producto');
              this.spinner.set (false);
            }
          });
        });
    }
  pictogramas() {
  const list = this.labelProduct()?.stikers
    ?.filter(s => s.typeSticker === 'pictogram') || [];

  return list.map(s =>
    s.imageSticker.startsWith('data:image')
      ? s.imageSticker
      : `data:image/png;base64,${s.imageSticker}`
  );
}

protecciones() {
  const list = this.labelProduct()?.stikers
    ?.filter(s => s.typeSticker === 'protection') || [];

  return list.map(s =>
    s.imageSticker.startsWith('data:image')
      ? s.imageSticker
      : `data:image/png;base64,${s.imageSticker}`
  );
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


