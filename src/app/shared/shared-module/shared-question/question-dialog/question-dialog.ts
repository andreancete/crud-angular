import { Component, Inject } from '@angular/core';
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialogContent,
} from '@angular/material/dialog';
import { AppMaterialModule } from '../../../app-material/app-material.module';

export interface QuestionDialogData {
  title?: string;
  question: string;
  confirmText?: string;
  cancelText?: string;
}

@Component({
  selector: 'app-question-dialog',
  templateUrl: './question-dialog.html',
  styleUrl: './question-dialog.scss',
  standalone: true,
  imports: [MatDialogContent, AppMaterialModule],
})
export class QuestionDialog {
  constructor(
    public dialogRef: MatDialogRef<QuestionDialog>,
    @Inject(MAT_DIALOG_DATA) public data: QuestionDialogData
  ) {}

  onCancel(): void {
    this.dialogRef.close(false);
  }

  onConfirm(): void {
    this.dialogRef.close(true);
  }
}
