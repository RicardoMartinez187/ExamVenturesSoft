import { Component, OnInit, OnDestroy, Optional } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Observable, Subject, of } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { TranslateDirective } from '../../shared/directives/translate.directive';
import { TranslationKeys } from '../../core/services/language.service';
import { CategoryService } from '../../core/services/category.service';
import { MenuCommunicationService } from '../../core/services/menu-communication.service';
import { MenuItem as ApiMenuItem } from '../../core/models/category.interface';

interface MenuItemWithState extends ApiMenuItem {
  translationKey: keyof TranslationKeys;
  active: boolean;
}

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    TranslateDirective
  ],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss']
})
export class MenuComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  
  isLoading$!: Observable<boolean>;
  menuItems: MenuItemWithState[] = [];
  hasError = false;

  constructor(
    @Optional() private categoryService?: CategoryService,
    private menuCommunicationService?: MenuCommunicationService
  ) {
    this.isLoading$ = this.categoryService?.loading$ ?? of(false);
  }

  ngOnInit(): void {
    this.loadMenuItems();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadMenuItems(): void {
    this.hasError = false;
    
    if (!this.categoryService) {
      this.hasError = true;
      this.menuItems = [];
      return;
    }
    
    this.categoryService.getMenuItems()
      .pipe(
        takeUntil(this.destroy$)
      )
      .subscribe({
        next: (apiItems) => {
          this.menuItems = apiItems.map((apiItem, index) => ({
            ...apiItem,
            translationKey: this.getTranslationKey(apiItem.descripción),
            active: index === 0
          }));
          
          if (this.menuItems.length > 0 && this.menuCommunicationService) {
            this.menuCommunicationService.setSelectedMenuId(this.menuItems[0].idMenu);
          }
        },
        error: (error) => {
          this.hasError = true;
          this.menuItems = [];
        }
      });
  }

  onMenuItemClick(clickedItem: MenuItemWithState): void {
    this.menuItems.forEach(item => item.active = false);
    clickedItem.active = true;
    
    if (this.menuCommunicationService) {
      this.menuCommunicationService.setSelectedMenuId(clickedItem.idMenu);
    }
  }

  isActive(item: MenuItemWithState): boolean {
    return item.active;
  }

  trackByItemId(index: number, item: MenuItemWithState): number {
    return item.idMenu;
  }

  getMenuItemAriaLabel(item: MenuItemWithState): string {
    return `${item.descripción} menu button`;
  }

  getCategoryDescription(item: MenuItemWithState): string {
    return item.descripción;
  }

  private getTranslationKey(description: string): keyof TranslationKeys {
    const keyMap: { [key: string]: keyof TranslationKeys } = {
      'Featured': 'menu.featured',
      'Restaurants': 'menu.restaurants',
      'Travel': 'menu.travel',
      'Fuel': 'menu.fuel',
      'Services': 'menu.services',
      'Gits & Entertainment': 'menu.entertainment',
      'Shopping': 'menu.shopping',
      'Electronics': 'menu.electronics',
      'Software': 'menu.software',
      'Health & Beauty': 'menu.healthBeauty',
      'Office Supplies': 'menu.officeSupplies',
      'Automotive': 'menu.automotive'
    };
    
    return keyMap[description] || 'menu.categories';
  }
}
