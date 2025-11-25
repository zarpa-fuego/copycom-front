import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {PedidoModel} from '../models/pedido-model';

@Injectable({
  providedIn: 'root',
})
export class PedidoService {
  private apiUrl = '/api/pedidos';
  private http = inject(HttpClient);

  /**
   * Listar todos los pedidos
   */
  public list(): Observable<PedidoModel[]> {
    return this.http.get<PedidoModel[]>(this.apiUrl);
  }

  /**
   * Obtener pedido por ID
   */
  public getById(id: number): Observable<PedidoModel> {
    return this.http.get<PedidoModel>(`${this.apiUrl}/${id}`);
  }

  /**
   * Obtener pedido por número de pedido
   */
  public getByNumeroPedido(numeroPedido: string): Observable<PedidoModel> {
    return this.http.get<PedidoModel>(`${this.apiUrl}/numero/${numeroPedido}`);
  }

  /**
   * Crear un nuevo pedido
   */
  public save(pedido: PedidoModel): Observable<PedidoModel> {
    return this.http.post<PedidoModel>(this.apiUrl, pedido);
  }

  /**
   * Actualizar un pedido existente
   */
  public update(id: number, pedido: PedidoModel): Observable<PedidoModel> {
    return this.http.put<PedidoModel>(`${this.apiUrl}/${id}`, pedido);
  }

  /**
   * Eliminar un pedido
   */
  public delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  /**
   * Endpoints legacy (mantenidos para compatibilidad)
   */
  public getAllPedidosAdmin(): Observable<any> {
    return this.http.get(`${this.apiUrl}/admin/todos`);
  }
}
