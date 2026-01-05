import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Sistema } from '../Model/Sistema';

@Injectable({
  providedIn: 'root'
})
export class ServicioService {
  constructor(private http:HttpClient) { }

  private urlMostrar = 'http://localhost:9000/';

  mostrarRegistros(){
    return this.http.get<Sistema[]>(this.urlMostrar);
  }
}
