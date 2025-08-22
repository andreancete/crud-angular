import { CategoriaPipe } from '../../shared/pipe/categoria.pipe';
import { Component, OnInit } from '@angular/core';
import { AppMaterialModule } from '../../shared/app-material/app-material.module';
import { CursosService } from './service/cursos.service';
import { Curso } from './Interface/cursos.interface';
import { catchError, Observable, of } from 'rxjs';
import { CommonModule } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { SharedPopupComponent } from '../../shared/shared-module/shared-popup/shared-popup.component';

@Component({
  selector: 'app-cursos.component',
  imports: [AppMaterialModule, CommonModule, CategoriaPipe],
  templateUrl: './cursos.component.html',
  styleUrls: ['./cursos.component.scss'],
})
export class CursosComponent implements OnInit {
  displayedColumns: string[] = [
    'id',
    'nome',
    'categoria',
    'categoriaIcon',
    'duracao',
    'acoes',
  ];
  cursos$!: Observable<Curso[]>;

  constructor(
    private dialog: MatDialog,
    private cursosService: CursosService
  ) {}

  ngOnInit() {
    this.carregarCursos();
  }

  carregarCursos() {
    this.cursos$ = this.cursosService.getCursos().pipe(
      catchError((error) => {
        this.dialog.open(SharedPopupComponent, {
          data: {
            titulo: 'Erro',
            msg: 'Erro ao carregar a lista de cursos: ' + error.message,
          },
        });
        console.error('Erro ao carregar a lista de cursos:', error);
        return of([]); // Return an empty array on error
      })
    );
  }

  onEditar(curso: Curso) {
    // Implementar lógica para editar o curso
  }

  onExcluir(curso: Curso) {
    // Implementar lógica para excluir o curso
  }
}
