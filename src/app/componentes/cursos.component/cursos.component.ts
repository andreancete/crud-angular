import { SharedPopupComponent } from './../../shared/shared-module/shared-popup/shared-popup.component';
import { CategoriaPipe } from '../../shared/pipe/categoria.pipe';
import { Component, OnInit } from '@angular/core';
import { AppMaterialModule } from '../../shared/app-material/app-material.module';
import { CursosService } from './service/cursos.service';
import { Curso } from './Interface/cursos.interface';
import { catchError, Observable, of, tap } from 'rxjs';
import { CommonModule } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { QuestionDialog } from '../../shared/shared-module/shared-question/question-dialog/question-dialog';

@Component({
  selector: 'app-cursos.component',
  imports: [AppMaterialModule, CommonModule, CategoriaPipe, RouterModule],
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
    private cursosService: CursosService,
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit() {
    this.carregarCursos();
  }

  carregarCursos() {
    this.cursos$ = this.cursosService.getCursos().pipe(
      // tap((cursos) => {
      //   console.log('Cursos carregados:', cursos);
      // }),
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
    this.router.navigate(['alterar', curso.id], {
      relativeTo: this.activatedRoute,
    });
  }

  onExcluir(curso: Curso) {
    const dialogRef = this.dialog.open(QuestionDialog, {
      data: {
        title: 'Excluir Curso',
        question: 'Tem certeza que deseja excluir este curso?',
        confirmText: 'Excluir',
        cancelText: 'Cancelar',
      },
    });

    dialogRef.afterClosed().subscribe((result: boolean) => {
      if (result) {
        this.cursosService.deleteCurso(curso.id).subscribe({
          next: () => {
            this.carregarCursos();
            // Exibe snackbar de sucesso
            this.dialog.open(SharedPopupComponent, {
              data: {
                titulo: 'Sucesso',
                msg: 'Registro excluído com sucesso!',
                corBtnSucesso: 'primary',
                btnSucesso: 'OK',
                hideCancel: true,
              },
            });
          },
          error: (error) => {
            this.dialog.open(SharedPopupComponent, {
              data: {
                titulo: 'Erro',
                msg: 'Erro ao excluir curso: ' + error.message,
              },
            });
          },
        });
      }
    });
  }

  onNovoCurso() {
    // Implementar lógica para criar um novo curso
    this.router.navigate(['novo'], {
      relativeTo: this.activatedRoute,
    });
  }
}
