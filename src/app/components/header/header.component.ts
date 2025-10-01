import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDialogModule } from '@angular/material/dialog';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';
import { TranslateDirective } from '../../shared/directives/translate.directive';
import { CardData, CardModalComponent } from '../../shared/components/card-modal/card-modal.component';

@Component({
  selector: 'app-header',
  imports: [
    CommonModule, 
    FormsModule, 
    ReactiveFormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatDialogModule,
    TranslatePipe,
    TranslateDirective,
    CardModalComponent
  ],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  @ViewChild(CardModalComponent) cardModal!: CardModalComponent;
  
  showLoginModal = false;
  showCardModal = false;
  hidePassword = true;
  isLoading = false;
  loginForm!: FormGroup;

  constructor(
    private formBuilder: FormBuilder
  ) {
    this.initializeForms();
  }

  private initializeForms(): void {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  openLoginModal(): void {
    this.showLoginModal = true;
    document.body.style.overflow = 'hidden';
  }

  closeLoginModal(): void {
    this.showLoginModal = false;
    document.body.style.overflow = 'auto';
    this.loginForm.reset();
    this.isLoading = false;
  }

  openCardModal(): void {
    this.showCardModal = true;
  }

  closeCardModal(): void {
    this.showCardModal = false;
  }

  onCardSubmit(cardData: CardData): void {
    setTimeout(() => {
      this.cardModal.completeSubmission();
    }, 2000);
  }

  handleLogin(): void {
    if (this.loginForm.valid && !this.isLoading) {
      this.isLoading = true;
      
      const loginData = this.loginForm.value;
      
      setTimeout(() => {
        try {
          const userData = {
            email: loginData.email,
            loginTime: new Date().toISOString(),
          };
          
          sessionStorage.setItem('userSession', JSON.stringify(userData));
          
          this.isLoading = false;
          this.closeLoginModal();
          this.loginForm.reset();
          
        } catch (error) {
          this.isLoading = false;
          this.closeLoginModal();
        }
      }, 1500);
    } else {
      this.loginForm.markAllAsTouched();
    }
  }

}
