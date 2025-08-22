import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { delay, first, tap } from 'rxjs';
import { Curso } from '../Interface/cursos.interface';

@Injectable({
  providedIn: 'root',
})
export class CursosService {
  private api = 'http://localhost:8080/api/cursos';

  constructor(private http: HttpClient) {}

  getCursos() {
    return this.http.get<Curso[]>(this.api).pipe(
      first(),
      tap((cursos) => console.log(cursos))
    );
  }
}
