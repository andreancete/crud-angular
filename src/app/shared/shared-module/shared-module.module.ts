import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppMaterialModule } from '../app-material/app-material.module';
import { SharedPopupComponent } from './shared-popup/shared-popup.component';

@NgModule({
  imports: [CommonModule, AppMaterialModule, SharedPopupComponent],
  exports: [SharedPopupComponent],
})
export class SharedModuleModule {}
