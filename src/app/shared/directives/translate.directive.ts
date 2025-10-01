import { Directive, Input, ElementRef, OnInit, OnDestroy, effect } from '@angular/core';
import { LanguageService, TranslationKeys } from '../../core/services/language.service';
import { Subscription } from 'rxjs';

@Directive({
  selector: '[appTranslate]',
  standalone: true
})
export class TranslateDirective implements OnInit, OnDestroy {
  @Input('appTranslate') translationKey!: keyof TranslationKeys;
  @Input() translateParams?: Record<string, any>;
  
  private subscription?: Subscription;

  constructor(
    private elementRef: ElementRef,
    private languageService: LanguageService
  ) {}

  ngOnInit(): void {
    if (this.translationKey) {
      this.subscription = this.languageService.getTranslation$(this.translationKey)
        .subscribe(translation => {
          this.updateElement(translation);
        });
    }
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  private updateElement(translation: string): void {
    if (this.elementRef.nativeElement) {
      let finalTranslation = translation;
      if (this.translateParams) {
        Object.keys(this.translateParams).forEach(key => {
          finalTranslation = finalTranslation.replace(
            new RegExp(`{{${key}}}`, 'g'), 
            this.translateParams![key]
          );
        });
      }
      this.elementRef.nativeElement.textContent = finalTranslation;
    }
  }
}
