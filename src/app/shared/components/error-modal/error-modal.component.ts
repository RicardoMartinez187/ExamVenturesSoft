import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Subject, takeUntil } from 'rxjs';
import { ErrorModalService, ErrorModalData } from '../../services/error-modal.service';

@Component({
  selector: 'app-error-modal',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './error-modal.component.html',
  styleUrls: ['./error-modal.component.scss']
})
export class ErrorModalComponent implements OnInit, OnDestroy {
  show = false;
  title = 'Error';
  message = 'Ha ocurrido un error';
  
  private destroy$ = new Subject<void>();

  constructor(private errorModalService: ErrorModalService) {}

  ngOnInit(): void {
    this.errorModalService.error$
      .pipe(takeUntil(this.destroy$))
      .subscribe((data: ErrorModalData) => {
        this.title = data.title;
        this.message = data.message;
        this.show = true;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  closeModal(): void {
    this.show = false;
    document.body.style.overflow = 'auto';
  }

  onOverlayClick(): void {
    this.closeModal();
  }

  onModalContentClick(event: Event): void {
    event.stopPropagation();
  }
}
