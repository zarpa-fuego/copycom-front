import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {UsuarioModel} from '../models/usuario-model';

@Injectable({
  providedIn: 'root',
})
export class UsuarioService {
  private apiUrl = '/api/usuarios';
  private http = inject(HttpClient);

  public list() {
    return this.http.get<UsuarioModel[]>(this.apiUrl);
  }

  public getById(id: number) {
    return this.http.get<UsuarioModel>(`${this.apiUrl}/${id}`);
  }

  public save(usuario: UsuarioModel) {
    return this.http.post<UsuarioModel>(`${this.apiUrl}`, usuario);
  }

  public update(id: number, usuario: UsuarioModel) {
    return this.http.put<UsuarioModel>(`${this.apiUrl}/${id}`, usuario);
  }

  public delete(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
