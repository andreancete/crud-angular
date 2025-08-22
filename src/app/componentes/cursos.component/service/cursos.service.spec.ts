import { TestBed } from '@angular/core/testing';

import { Curso } from '../Interface/cursos.interface';
import { CursosService } from './cursos.service';

describe('Cursos', () => {
  let service: CursosService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CursosService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
