import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'categoriaPipe',
})
export class CategoriaPipe implements PipeTransform {
  transform(value: string): string {
    switch (value) {
      case 'Front-end':
        return 'code';
      case 'Back-end':
        return 'computer';
      case 'Mobile':
        return 'mobile_friendly';
      default:
        return 'code';
    }
  }
}
