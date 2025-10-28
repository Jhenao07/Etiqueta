import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { labelProduct } from '../interface/labelProduct.interface';


@Injectable({
  providedIn: 'root'
})
export class EtiquetaService {

  private apiUrl = 'https://ccwhqcbjae.execute-api.us-east-1.amazonaws.com/api/plumbing';
  constructor(private http: HttpClient) { }

  getLabelProductBycode(codeProduct: string): Observable<labelProduct> {
    const url = `${this.apiUrl}/${codeProduct}/label-product`;
    return this.http.get<labelProduct>(url);
  }

  buscarPorCodigo(codeProduct: string): Observable<labelProduct> {
    return this.http.get<labelProduct>(`${this.apiUrl}/${codeProduct}/label-product`);
  }

}

