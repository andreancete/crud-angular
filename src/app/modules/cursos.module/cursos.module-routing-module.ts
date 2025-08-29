import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CursosComponent } from '../../componentes/cursos.component/cursos.component';
import { CursoFormComponent } from '../../componentes/cursos.component/form/curso-form.component/curso-form.component';

const routes: Routes = [
  {
    path: '',
    component: CursosComponent,
  },
  {
    path: 'novo',
    component: CursoFormComponent,
  },
  {
    path: 'alterar/:id',
    component: CursoFormComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CursosModuleRoutingModule {}
