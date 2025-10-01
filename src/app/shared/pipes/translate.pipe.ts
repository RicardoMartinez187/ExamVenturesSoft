import { Pipe, PipeTransform, OnDestroy } from '@angular/core';
import { LanguageService, TranslationKeys } from '../../core/services/language.service';
import { Observable, Subscription } from 'rxjs';
import { ChangeDetectorRef } from '@angular/core';

@Pipe({
  name: 'translate',
  standalone: true,
  pure: false
})
export class TranslatePipe implements PipeTransform, OnDestroy {
  private lastKey?: keyof TranslationKeys | string;
  private lastTranslation?: string;
  private subscription?: Subscription;
  
  constructor(
    private languageService: LanguageService,
    private changeDetectorRef: ChangeDetectorRef
  ) {}

  transform(key: keyof TranslationKeys | string, params?: Record<string, any>): string {
    if (!key) {
      return '';
    }

    if (key !== this.lastKey) {
      if (this.subscription) {
        this.subscription.unsubscribe();
      }
      
      this.lastKey = key;
      this.subscription = this.languageService.getTranslation$(key)
        .subscribe(translation => {
          this.lastTranslation = translation;
          this.changeDetectorRef.markForCheck();
        });
    }

    let translation = this.lastTranslation || this.languageService.translate(key);

    if (params) {
      Object.keys(params).forEach(paramKey => {
        translation = translation.replace(
          new RegExp(`{{${paramKey}}}`, 'g'), 
          params[paramKey]
        );
      });
    }

    return translation;
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}
