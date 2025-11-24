import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PedidoService {
  private urlApi = '/api/pedidos';
  private http = inject(HttpClient);


  getAllPedidosAdmin(): Observable<any> {
    return this.http.get(`${this.urlApi}/admin/todos`,);
  }


}
