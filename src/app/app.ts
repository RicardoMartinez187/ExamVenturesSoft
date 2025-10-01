import { Component } from '@angular/core';
import { MainComponent } from './components/main/main.component';
import { ErrorModalComponent } from './shared/components/error-modal/error-modal.component';

@Component({
  selector: 'app-root',
  imports: [MainComponent, ErrorModalComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}
