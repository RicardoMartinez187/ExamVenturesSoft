import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { TranslateDirective } from '../../shared/directives/translate.directive';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    TranslateDirective,
    TranslatePipe
  ],
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss']
})
export class TableComponent {
  getCheckmarkClass(hasFeature: boolean): string {
    return hasFeature ? 'checkmark available' : 'checkmark unavailable';
  }

  getCheckmarkIcon(hasFeature: boolean): string {
    return hasFeature ? '✓' : '—';
  }
}