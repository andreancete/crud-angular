import { Routes } from '@angular/router';
import { CursosComponent } from './componentes/cursos.component/cursos.component';
import { CursosModuleModule } from './modules/cursos.module/cursos.module-module';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'cursos',
    pathMatch: 'full',
  },
  {
    path: 'cursos',
    loadChildren: () =>
      import('./modules/cursos.module/cursos.module-module').then(
        (m) => m.CursosModuleModule
      ),
  },
];
