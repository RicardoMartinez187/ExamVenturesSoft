import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject, throwError, forkJoin, of } from 'rxjs';
import { map, catchError, finalize, shareReplay, tap, switchMap } from 'rxjs/operators';
import { 
  Category, 
  CategoryDetail, 
  CategoryResponse, 
  CategoryDetailResponse, 
  MenuItem, 
  MenuItemsResponse,
  BrandCategory,
  BrandItem,
  BrandItemsResponse
} from '../models/category.interface';
import { SortOrder, SortBy } from '../models/enums';
import { environment } from '../../../environments/environment';
import { ErrorModalService } from '../../shared/services/error-modal.service';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private loadingSubject = new BehaviorSubject<boolean>(false);
  private categoriesSubject = new BehaviorSubject<Category[]>([]);
  private categoryDetailsSubject = new BehaviorSubject<CategoryDetail[]>([]);
  private menuItemsSubject = new BehaviorSubject<MenuItem[]>([]);
  private brandItemsSubject = new BehaviorSubject<BrandItem[]>([]);

  public loading$ = this.loadingSubject.asObservable();
  public categories$ = this.categoriesSubject.asObservable();
  public categoryDetails$ = this.categoryDetailsSubject.asObservable();
  public menuItems$ = this.menuItemsSubject.asObservable();
  public brandItems$ = this.brandItemsSubject.asObservable();

  private menuItemsCache$: Observable<MenuItem[]> | null = null;
  private brandItemsCache: Map<number, Observable<BrandItem[]>> = new Map();

  constructor(
    private http: HttpClient,
    private errorModalService: ErrorModalService
  ) {}

  getMenuItems(): Observable<MenuItem[]> {
    if (this.menuItemsCache$) {
      return this.menuItemsCache$;
    }

    this.menuItemsCache$ = this.http.get<MenuItemsResponse>(`${environment.apiUrl}/Categorias`).pipe(
      tap(() => this.setLoading(true)),
      map(response => {
        if (response.error) {
          throw new Error(response.message || 'Error loading menu items');
        }
        return response.menuItems;
      }),
      tap(menuItems => {
        this.menuItemsSubject.next(menuItems);
        this.setLoading(false);
      }),
      catchError(error => {
        this.setLoading(false);
        return this.handleError('Error loading menu items', error);
      }),
      shareReplay(1)
    );

    return this.menuItemsCache$;
  }

  getBrandItems(menuId: number): Observable<BrandItem[]> {
    if (this.brandItemsCache.has(menuId)) {
      return this.brandItemsCache.get(menuId)!;
    }

    const brandItems$ = this.http.get<BrandItemsResponse>(`${environment.apiUrl}/Marcas?idMenu=${menuId}`).pipe(
      tap(() => this.setLoading(true)),
      map(response => {
        if (response.error) {
          throw new Error(response.message || 'Error loading brand items');
        }
        return response.menuItems;
      }),
      tap(brandItems => {
        this.brandItemsSubject.next(brandItems);
        this.setLoading(false);
      }),
      catchError(error => {
        this.setLoading(false);
        return this.handleError('Error loading brand items', error);
      }),
      shareReplay(1)
    );

    this.brandItemsCache.set(menuId, brandItems$);
    return brandItems$;
  }

  getCategories(): Observable<Category[]> {
    this.setLoading(true);
    
    return this.http.get<Category[]>(`${environment.apiUrl}/Categorias`).pipe(
      map(response => {
        this.categoriesSubject.next(response);
        return response;
      }),
      catchError(error => {
        return this.handleError('Error loading categories', error);
      }),
      finalize(() => this.setLoading(false))
    );
  }

  getCategoryDetails(categoryId: number, page: number = 1, pageSize: number = 7): Observable<CategoryDetail[]> {
    this.setLoading(true);
    
    let params = new HttpParams()
      .set('idMenu', categoryId.toString());
    
    if (page > 1 || pageSize !== 7) {
      params = params.set('page', page.toString()).set('pageSize', pageSize.toString());
    }

    return this.http.get<CategoryDetail[]>(`${environment.apiUrl}/Categorias`, { params }).pipe(
      map(response => {
        this.categoryDetailsSubject.next(response);
        return response;
      }),
      catchError(error => {
        return this.handleError('Error loading category details', error);
      }),
      finalize(() => this.setLoading(false))
    );
  }

  sortCategoryDetails(details: CategoryDetail[], sortBy: SortBy, sortOrder: SortOrder): CategoryDetail[] {
    return [...details].sort((a, b) => {
      let valueA: any;
      let valueB: any;

      switch (sortBy) {
        case SortBy.NAME:
          valueA = a.brandName.toLowerCase();
          valueB = b.brandName.toLowerCase();
          break;
        case SortBy.DESCRIPTION:
          valueA = a.description.toLowerCase();
          valueB = b.description.toLowerCase();
          break;
        case SortBy.PRICE:
          valueA = a.discountPrice || a.originalPrice || 0;
          valueB = b.discountPrice || b.originalPrice || 0;
          break;
        case SortBy.DISCOUNT:
          valueA = a.discountPercentage || 0;
          valueB = b.discountPercentage || 0;
          break;
        default:
          return 0;
      }

      if (valueA < valueB) {
        return sortOrder === SortOrder.ASC ? -1 : 1;
      }
      if (valueA > valueB) {
        return sortOrder === SortOrder.ASC ? 1 : -1;
      }
      return 0;
    });
  }

  private setLoading(loading: boolean): void {
    this.loadingSubject.next(loading);
  }

  private handleError(message: string, error: any): Observable<never> {
    if (environment.production) {
      return throwError(() => new Error(message));
    } else {
      return throwError(() => error);
    }
  }

  getFeaturedBrandsFromDifferentCategories(maxBrands: number = 4): Observable<BrandItem[]> {
    return this.getMenuItems().pipe(
      map(menuItems => {
        if (menuItems.length === 0) return [];
        
        const selectedMenuIds = menuItems
          .slice(0, Math.min(maxBrands, menuItems.length))
          .map(item => item.idMenu);
        
        return selectedMenuIds;
      }),
      switchMap(menuIds => {
        if (menuIds.length === 0) {
          return of([]);
        }
        
        const brandRequests = menuIds.map(menuId => 
          this.getBrandItems(menuId).pipe(
            map(brands => brands.length > 0 ? brands[0] : null),
            catchError(() => of(null))
          )
        );
        
        return forkJoin(brandRequests).pipe(
          map(results => results.filter(brand => brand !== null) as BrandItem[])
        );
      }),
      catchError(error => {
        this.errorModalService.showError('Error', 'Error al cargar marcas destacadas');
        return of([]);
      })
    );
  }

  clearCache(): void {
    this.categoriesSubject.next([]);
    this.categoryDetailsSubject.next([]);
    this.menuItemsSubject.next([]);
    this.brandItemsSubject.next([]);
    this.menuItemsCache$ = null;
    this.brandItemsCache.clear();
  }
}
