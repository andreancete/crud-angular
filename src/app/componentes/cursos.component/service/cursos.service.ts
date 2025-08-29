import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { first, tap } from 'rxjs';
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

  createCurso(curso: Curso) {
    return this.http.post<Curso>(this.api, curso).pipe(
      first(),
      tap((novoCurso) => console.log('Curso criado:', novoCurso))
    );
  }

  getCursoById(id: number) {
    return this.http.get<Curso>(`${this.api}/${id}`).pipe(
      first(),
      tap((curso) => console.log('Curso carregado:', curso))
    );
  }

  updateCurso(id: number, curso: Curso) {
    return this.http.put<Curso>(`${this.api}/${id}`, curso).pipe(
      first(),
      tap((cursoAtualizado) =>
        console.log('Curso atualizado:', cursoAtualizado)
      )
    );
  }

  deleteCurso(id: number) {
    return this.http.delete<void>(`${this.api}/${id}`).pipe(
      first(),
      tap(() => console.log('Curso excluído:', id))
    );
  }
}
