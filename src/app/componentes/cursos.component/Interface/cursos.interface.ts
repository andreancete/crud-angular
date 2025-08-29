import { Aulas } from './aulas.interface.ts';

export interface Curso {
  id: number;
  nome: string;
  categoria: string;
  duracao: string;
  aulas?: Aulas[];
}
