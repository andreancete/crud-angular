import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CursosComponent } from '../../componentes/cursos.component/cursos.component';

const routes: Routes = [
  {
    path: '',
    component: CursosComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CursosModuleRoutingModule {}
