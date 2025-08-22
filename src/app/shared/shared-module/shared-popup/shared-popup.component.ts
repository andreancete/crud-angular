import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { AppMaterialModule } from '../../app-material/app-material.module';

@Component({
  selector: 'app-shared-popup',
  templateUrl: './shared-popup.component.html',
  styleUrls: ['./shared-popup.component.css'],
  imports: [AppMaterialModule],
})
export class SharedPopupComponent implements OnInit {
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { titulo: string; msg: string }
  ) {}

  ngOnInit() {}
}
