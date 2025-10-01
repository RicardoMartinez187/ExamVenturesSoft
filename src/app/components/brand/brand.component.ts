import { Component, OnInit, OnDestroy, Optional } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { Observable, Subject, combineLatest, of } from 'rxjs';
import { takeUntil, finalize } from 'rxjs/operators';
import { CategoryService } from '../../core/services/category.service';
import { MenuCommunicationService } from '../../core/services/menu-communication.service';
import { MenuItem, BrandItem } from '../../core/models/category.interface';
import { ViewMode, SortOrder } from '../../core/models/enums';
import { TranslateDirective } from '../../shared/directives/translate.directive';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';
import { TranslationKeys } from '../../core/services/language.service';

interface BrandSortBy {
  value: 'name' | 'description';
  label: string;
}

@Component({
  selector: 'app-brand',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatButtonToggleModule,
    MatDialogModule,
    MatSelectModule,
    MatFormFieldModule,
    TranslateDirective,
    TranslatePipe
  ],
  templateUrl: './brand.component.html',
  styleUrls: ['./brand.component.scss']
})
export class BrandComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  
  isLoading$: Observable<boolean>;
  
  menuItems: MenuItem[] = [];
  displayedItems: MenuItem[] = [];
  brandItems: BrandItem[] = [];
  displayedBrandItems: BrandItem[] = [];
  hasError = false;
  currentMenuId: number | null = null;
  imageErrorState: Record<number, boolean> = {};
  
  initialItemCount = 7;
  currentItemCount = 7;
  showingAll = false;
  showCardModal = false;

  currentView: ViewMode = ViewMode.MOSAIC;
  currentSortBy: 'name' | 'description' = 'name';
  currentSortOrder: SortOrder = SortOrder.ASC;
  
  ViewMode = ViewMode;
  SortOrder = SortOrder;
  
  sortByOptions: BrandSortBy[] = [
    { value: 'name', label: 'brand.sortBy.name' },
    { value: 'description', label: 'brand.sortBy.description' }
  ];

  constructor(
    @Optional() private categoryService?: CategoryService,
    private menuCommunicationService?: MenuCommunicationService
  ) {
    this.isLoading$ = this.categoryService?.loading$ ?? of(false);
  }

  ngOnInit(): void {
    this.loadMenuItems();
    this.setupMenuCommunication();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  setupMenuCommunication(): void {
    if (!this.menuCommunicationService) {
      return;
    }
    
    this.menuCommunicationService.selectedMenuId$
      .pipe(
        takeUntil(this.destroy$)
      )
      .subscribe(menuId => {
        if (menuId !== null && menuId !== this.currentMenuId) {
          this.currentMenuId = menuId;
          this.loadBrandItems(menuId);
        }
      });
  }

  loadMenuItems(): void {
    this.hasError = false;
    
    if (!this.categoryService) {
      this.hasError = true;
      this.menuItems = [];
      this.displayedItems = [];
      return;
    }
    
    this.categoryService.getMenuItems()
      .pipe(
        takeUntil(this.destroy$)
      )
      .subscribe({
        next: (items) => {
          this.menuItems = items;
          this.applyFiltersAndSort();
        },
        error: (error) => {
          this.hasError = true;
          this.menuItems = [];
          this.displayedItems = [];
        }
      });
  }

  loadBrandItems(menuId: number): void {
    this.hasError = false;
    
    if (!this.categoryService) {
      this.hasError = true;
      this.brandItems = [];
      this.displayedBrandItems = [];
      return;
    }
    
    this.categoryService.getBrandItems(menuId)
      .pipe(
        takeUntil(this.destroy$)
      )
      .subscribe({
        next: (items) => {
          this.brandItems = items;
          this.imageErrorState = {};
          this.applyBrandFiltersAndSort();
        },
        error: (error) => {
          this.hasError = true;
          this.brandItems = [];
          this.displayedBrandItems = [];
        }
      });
  }

  onViewToggle(view: ViewMode): void {
    this.currentView = view;
  }

  onSortByChange(sortBy: 'name' | 'description'): void {
    this.currentSortBy = sortBy;
    this.applyBrandFiltersAndSort();
  }

  onSortOrderToggle(): void {
    this.currentSortOrder = this.currentSortOrder === SortOrder.ASC ? SortOrder.DESC : SortOrder.ASC;
    this.applyBrandFiltersAndSort();
  }

  onShowMore(): void {
    if (this.showingAll) {
      this.currentItemCount = this.initialItemCount;
      this.showingAll = false;
    } else {
      this.currentItemCount = this.brandItems.length;
      this.showingAll = true;
    }
    this.applyBrandFiltersAndSort();
  }

  private applyFiltersAndSort(): void {
    let sortedItems = [...this.menuItems];

    sortedItems.sort((a, b) => {
      let valueA: string;
      let valueB: string;

      if (this.currentSortBy === 'name') {
        valueA = a.descripción.toLowerCase();
        valueB = b.descripción.toLowerCase();
      } else {
        valueA = a.descripción.toLowerCase();
        valueB = b.descripción.toLowerCase();
      }

      if (valueA < valueB) {
        return this.currentSortOrder === SortOrder.ASC ? -1 : 1;
      }
      if (valueA > valueB) {
        return this.currentSortOrder === SortOrder.ASC ? 1 : -1;
      }
      return 0;
    });

    this.displayedItems = sortedItems.slice(0, this.currentItemCount);
  }

  private applyBrandFiltersAndSort(): void {
    let sortedItems = [...this.brandItems];

    sortedItems.sort((a, b) => {
      let valueA: string;
      let valueB: string;

      if (this.currentSortBy === 'name') {
        valueA = a.nombreMarca.toLowerCase();
        valueB = b.nombreMarca.toLowerCase();
      } else {
        valueA = a.descripción.toLowerCase();
        valueB = b.descripción.toLowerCase();
      }

      if (valueA < valueB) {
        return this.currentSortOrder === SortOrder.ASC ? -1 : 1;
      }
      if (valueA > valueB) {
        return this.currentSortOrder === SortOrder.ASC ? 1 : -1;
      }
      return 0;
    });

    this.displayedBrandItems = sortedItems.slice(0, this.currentItemCount);
  }

  trackByItemId(index: number, item: MenuItem): number {
    return item.idMenu;
  }

  trackByBrandItemId(index: number, item: BrandItem): number {
    return item.idItem;
  }

  getBrandImageUrl(brandItem: BrandItem): string {
    return (brandItem.imagen ?? '').trim();
  }

  shouldShowMoreButton(): boolean {
    return this.brandItems.length > this.initialItemCount;
  }

  isFeaturedBrand(brandItem: BrandItem): boolean {
    return false;
  }

  getBrandDescription(brandItem: BrandItem): string {
    return brandItem.descripción;
  }

  getBrandName(brandItem: BrandItem): string {
    return brandItem.nombreMarca;
  }

  getBrandId(brandItem: BrandItem): number {
    return brandItem.idItem;
  }

  getBrandAriaLabel(brandItem: BrandItem): string {
    return `${brandItem.nombreMarca} brand`;
  }

  getShowMoreTranslationKey(): keyof TranslationKeys {
    return this.showingAll ? 'brand.showLess' : 'brand.showMore';
  }

  hasBrandImage(brandItem: BrandItem): boolean {
    const regex = /^data:image\/(png|jpeg|jpg|gif|bmp|webp);base64,[A-Za-z0-9+/=]+$/;
    return regex.test(brandItem.imagen);
  }

  shouldRenderBrandImage(brandItem: BrandItem): boolean {
    return this.hasBrandImage(brandItem) && !this.imageErrorState[brandItem.idItem];
  }

  handleImageError(_: Event, brandItem: BrandItem): void {
    this.imageErrorState[brandItem.idItem] = true;
  }

  handleImageLoad(brandItem: BrandItem): void {
    if (this.imageErrorState[brandItem.idItem]) {
      delete this.imageErrorState[brandItem.idItem];
    }
  }

  retryLoadBrandItems(): void {
    if (this.currentMenuId !== null) {
      this.loadBrandItems(this.currentMenuId);
    }
  }

  onGetCoupon(brandItem: BrandItem): void {
    this.showCardModal = true;
  }

  closeCardModal(): void {
    this.showCardModal = false;
  }
}
