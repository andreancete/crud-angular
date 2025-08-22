import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';

import { CursosModuleRoutingModule } from './cursos.module-routing-module';

import { CursosComponent } from '../../componentes/cursos.component/cursos.component';

@NgModule({
  imports: [CommonModule, CursosModuleRoutingModule, CursosComponent],
  providers: [provideHttpClient(withInterceptorsFromDi())],
})
export class CursosModuleModule {}
