import { Component, inject, Inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  FormArray,
  UntypedFormArray,
} from '@angular/forms';
import { CommonModule, Location } from '@angular/common';
import { CursosService } from '../../service/cursos.service';
import { Curso } from '../../Interface/cursos.interface';
import { AppMaterialModule } from '../../../../shared/app-material/app-material.module';
import { SharedPopupComponent } from '../../../../shared/shared-module/shared-popup/shared-popup.component';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import { Aulas } from '../../Interface/aulas.interface.ts';
import { FormUtilsService } from '../../../../shared/form-utils/Form-Utils.Service';

@Component({
  selector: 'app-curso-form.component',
  templateUrl: './curso-form.component.html',
  styleUrls: ['./curso-form.component.scss'],
  imports: [CommonModule, ReactiveFormsModule, AppMaterialModule],
})
export class CursoFormComponent {
  cursoForm: FormGroup;
  enviado = false;
  idCurso?: number;

  private readonly fb = inject(FormBuilder);
  private readonly cursosService = inject(CursosService);
  private readonly dialog = inject(MatDialog);
  private readonly route = inject(ActivatedRoute);
  private readonly location = inject(Location);
  public formUtilsService = inject(FormUtilsService);

  constructor() {
    this.cursoForm = this.criarCursoForm();
    this.inicializarEdicao();
  }

  private criarCursoForm(): FormGroup {
    return this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(3)]],
      categoria: ['', Validators.required],
      duracao: ['', Validators.required],
      aulas: this.fb.array([], Validators.required),
    });
  }

  private inicializarEdicao(): void {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (id) {
        this.idCurso = +id;
        this.buscarCursoPorId(this.idCurso);
      }
    });
  }

  private buscarCursoPorId(id: number): void {
    this.cursosService.getCursoById(id).subscribe({
      next: (curso) => this.carregarCurso(curso),
      error: () => this.mostrarDialogo('Curso não encontrado!'),
    });
  }

  // --- Métodos auxiliares ---
  get f() {
    return this.cursoForm.controls;
  }

  get aulasFormArray(): FormArray {
    return this.cursoForm.get('aulas') as FormArray;
  }

  //substituido pelo formUtilsService.isFormArrayRequired(form,nomearray)
  // isFormAulasRequerido(): boolean {
  //   return (
  //     this.aulasFormArray.invalid &&
  //     //verificar se tem alguma aula informada
  //     this.aulasFormArray.length === 0 &&
  //     this.enviado
  //   );
  // }

  private criarAulaForm(aula?: Aulas): FormGroup {
    return this.fb.group({
      id: [aula?.id ?? null],
      titulo: [aula?.titulo ?? '', Validators.required],
      descricao: [aula?.descricao ?? '', Validators.required],
      duracao: [aula?.duracao ?? '', Validators.required],
      videoUrl: [aula?.videoUrl ?? '', Validators.required],
      // curso: [aula?.['curso'] ?? null, Validators.required],
    });
  }

  private carregarCurso(curso: Curso): void {
    this.preencherDadosPrincipais(curso);
    this.preencherAulas(curso.aulas);
  }

  private preencherDadosPrincipais(curso: Curso): void {
    this.cursoForm.patchValue({
      nome: curso.nome,
      categoria: curso.categoria,
      duracao: curso.duracao,
    });
  }

  private preencherAulas(aulas?: Aulas[]): void {
    this.aulasFormArray.clear();
    aulas?.forEach((aula) => {
      this.aulasFormArray.push(this.criarAulaForm(aula));
    });
  }

  // --- Botões ---
  onAddAula(): void {
    this.aulasFormArray.push(this.criarAulaForm());
  }

  onRemoveAula(index: number): void {
    this.aulasFormArray.removeAt(index);
  }

  // --- Ações ---
  onCancel(): void {
    this.cursoForm.reset();
    this.enviado = false;
    this.location.back();
  }

  onSubmit(): void {
    this.enviado = true;

    if (this.cursoForm.valid) {
      const curso: Curso = { ...this.cursoForm.value };
      if (this.idCurso) {
        this.atualizarCurso(curso);
      } else {
        this.cadastrarCurso(curso);
      }
    } else {
      this.mostrarDialogo('Formulário inválido. Verifique os campos.', 'Erro');
    }
  }

  private atualizarCurso(curso: Curso): void {
    this.cursosService.updateCurso(this.idCurso!, curso).subscribe({
      next: () => {
        this.mostrarDialogo('Curso alterado com sucesso!', 'Sucesso');
        this.cursoForm.reset();
        this.enviado = false;
        this.location.back();
      },
      error: (error) => {
        this.mostrarDialogo('Erro ao alterar curso: ' + error.message, 'Erro');
      },
    });
  }

  private cadastrarCurso(curso: Curso): void {
    this.cursosService.createCurso(curso).subscribe({
      next: () => {
        this.mostrarDialogo('Curso cadastrado com sucesso!', 'Sucesso');
        this.cursoForm.reset();
        this.enviado = false;
      },
      error: (error) => {
        this.mostrarDialogo(
          'Erro ao cadastrar curso: ' + error.message,
          'Erro'
        );
      },
    });
  }

  private mostrarDialogo(msg: string, titulo?: string): void {
    this.dialog.open(SharedPopupComponent, {
      data: {
        titulo,
        msg,
      },
    });
  }
}
