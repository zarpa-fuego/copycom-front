import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {EnvioModel} from '../models/envio-model';

@Injectable({
  providedIn: 'root',
})
export class EnvioService {
  private apiUrl = '/api/envios';
  private http = inject(HttpClient);

  /**
   * Listar todos los envíos
   */
  public list(): Observable<EnvioModel[]> {
    return this.http.get<EnvioModel[]>(this.apiUrl);
  }

  /**
   * Obtener envío por ID
   */
  public getById(id: number): Observable<EnvioModel> {
    return this.http.get<EnvioModel>(`${this.apiUrl}/${id}`);
  }

  /**
   * Rastrear envío por número de guía (público - sin autenticación)
   */
  public getByNumeroGuia(numeroGuia: string): Observable<EnvioModel> {
    return this.http.get<EnvioModel>(`${this.apiUrl}/guia/${numeroGuia}`);
  }

  /**
   * Rastrear envío por ID de pedido (público - sin autenticación)
   */
  public getByPedidoId(pedidoId: number): Observable<EnvioModel> {
    return this.http.get<EnvioModel>(`${this.apiUrl}/pedido/${pedidoId}`);
  }

  /**
   * Crear un nuevo envío
   */
  public save(envio: EnvioModel): Observable<EnvioModel> {
    return this.http.post<EnvioModel>(this.apiUrl, envio);
  }

  /**
   * Actualizar un envío existente
   */
  public update(id: number, envio: EnvioModel): Observable<EnvioModel> {
    return this.http.put<EnvioModel>(`${this.apiUrl}/${id}`, envio);
  }

  /**
   * Eliminar un envío
   */
  public delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}

