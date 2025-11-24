import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {PedidoConsultaModel} from './pedido-consulta-model';

@Injectable({
  providedIn: 'root',
})
export class PedidoConsultaService {

  private http = inject(HttpClient);

  public getPedidoConsultaBySerieNumero(serieNumero: string): Observable<PedidoConsultaModel> {
    return this.http.get<PedidoConsultaModel>(`/api/pedido-consulta?serieNumero=${serieNumero}`);
  }


}
