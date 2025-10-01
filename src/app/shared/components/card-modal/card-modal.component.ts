import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { TranslateDirective } from '../../directives/translate.directive';
import { TranslatePipe } from '../../pipes/translate.pipe';

export interface CardData {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
}

@Component({
  selector: 'app-card-modal',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatFormFieldModule,
    MatInputModule,
    TranslateDirective,
    TranslatePipe
  ],
  templateUrl: './card-modal.component.html',
  styleUrls: ['./card-modal.component.scss']
})
export class CardModalComponent implements OnInit {
  @Input() show = false;
  @Output() showChange = new EventEmitter<boolean>();
  @Output() cardSubmit = new EventEmitter<CardData>();
  @Output() modalClose = new EventEmitter<void>();

  cardForm!: FormGroup;
  hidePassword = true;
  isLoading = false;

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit(): void {
    this.initializeForm();
  }

  private initializeForm(): void {
    this.cardForm = this.formBuilder.group({
      cardNumber: ['', [Validators.required, Validators.minLength(16), Validators.maxLength(19)]],
      expiryDate: ['', [Validators.required, Validators.pattern(/^(0[1-9]|1[0-2])\/([0-9]{2})$/)]],
      cvv: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(4)]]
    });
  }

  openModal(): void {
    this.show = true;
    this.showChange.emit(this.show);
    document.body.style.overflow = 'hidden';
  }

  closeModal(): void {
    this.show = false;
    this.showChange.emit(this.show);
    document.body.style.overflow = 'auto';
    this.cardForm.reset();
    this.isLoading = false;
    this.modalClose.emit();
  }

  onOverlayClick(): void {
    this.closeModal();
  }

  onModalContentClick(event: Event): void {
    event.stopPropagation();
  }

  handleSubmit(): void {
    if (this.cardForm.valid && !this.isLoading) {
      this.isLoading = true;
      
      const cardData: CardData = this.cardForm.value;
      this.cardSubmit.emit(cardData);
    } else {
      this.markFormGroupTouched();
    }
  }

  completeSubmission(): void {
    this.isLoading = false;
    this.closeModal();
  }

  setLoading(loading: boolean): void {
    this.isLoading = loading;
  }

  private markFormGroupTouched(): void {
    Object.keys(this.cardForm.controls).forEach(key => {
      const control = this.cardForm.get(key);
      if (control && control.invalid) {
        control.markAsTouched();
      }
    });
  }
}
