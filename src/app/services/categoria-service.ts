import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {CategoriaModel} from '../models/categoria-model';

@Injectable({
  providedIn: 'root',
})
export class CategoriaService {

  private apiUrl = '/api/categorias';
  private http = inject(HttpClient);

  public list() {
    return this.http.get<CategoriaModel[]>(this.apiUrl);
  }

  public getById(id: number) {
    return this.http.get<CategoriaModel>(`${this.apiUrl}/${id}`);
  }

  public save(categoria: CategoriaModel) {
    return this.http.post<CategoriaModel>(`${this.apiUrl}`, categoria);
  }

  public update(id: number, categoria: CategoriaModel) {
    return this.http.put<CategoriaModel>(`${this.apiUrl}/${id}`, categoria);
  }

  public delete(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

}
