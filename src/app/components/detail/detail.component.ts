import { Component, OnInit, OnDestroy, ViewChild, Optional } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Observable, Subject, of } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { CategoryService } from '../../core/services/category.service';
import { BrandItem } from '../../core/models/category.interface';
import { TranslateDirective } from '../../shared/directives/translate.directive';
import { CardModalComponent, CardData } from '../../shared/components/card-modal/card-modal.component';
import { ErrorModalService } from '../../shared/services/error-modal.service';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    TranslateDirective,
    CardModalComponent
  ],
  templateUrl: './detail.component.html',
  styleUrls: ['./detail.component.scss']
})
export class DetailComponent implements OnInit, OnDestroy {
  @ViewChild(CardModalComponent) cardModal!: CardModalComponent;
  
  private destroy$ = new Subject<void>();
  
  isLoading$: Observable<boolean>;
  
  featuredBrands: BrandItem[] = [];
  hasError = false;
  
  showCardModal = false;

  constructor(
    @Optional() private categoryService?: CategoryService,
    private errorModalService?: ErrorModalService
  ) {
    this.isLoading$ = this.categoryService?.loading$ ?? of(false);
  }

  ngOnInit(): void {
    this.loadFeaturedBrands();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadFeaturedBrands(): void {
    this.hasError = false;
    
    if (!this.categoryService) {
      this.hasError = true;
      this.featuredBrands = [];
      return;
    }
    
    this.categoryService.getFeaturedBrandsFromDifferentCategories(4)
      .pipe(
        takeUntil(this.destroy$)
      )
      .subscribe({
        next: (brands) => {
          this.featuredBrands = brands;
        },
        error: (error) => {
          this.hasError = true;
          this.featuredBrands = [];
          this.errorModalService?.showError('Error', 'Error al cargar las marcas destacadas');
        }
      });
  }

  trackByBrandId(index: number, item: BrandItem): number {
    return item.idItem;
  }

  getBrandImageUrl(brandItem: BrandItem): string {
    if (brandItem.imagen && brandItem.imagen.trim() !== '') {
      return brandItem.imagen;
    }
    
    
    return `https://via.placeholder.com/200x120/667eea/ffffff?text=${encodeURIComponent(brandItem.nombreMarca)}`;
  }

  getBrandName(brandItem: BrandItem): string {
    return brandItem.nombreMarca;
  }

  getBrandDescription(brandItem: BrandItem): string {
    return brandItem.descripción;
  }

  onLinkCardClick(): void {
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

  retryLoadFeaturedBrands(): void {
    this.loadFeaturedBrands();
  }
}
