import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {RolModel} from '../models/rol-model';

@Injectable({
  providedIn: 'root',
})
export class RolService {
  private urlApi="/api/roles"
  private http = inject(HttpClient);

  list(){
    return this.http.get<RolModel[]>(this.urlApi);
  }
}
