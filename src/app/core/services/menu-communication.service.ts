import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MenuCommunicationService {
  private selectedMenuIdSubject = new BehaviorSubject<number | null>(null);
  public selectedMenuId$ = this.selectedMenuIdSubject.asObservable();

  constructor() {}

  setSelectedMenuId(menuId: number): void {
    this.selectedMenuIdSubject.next(menuId);
  }

  getSelectedMenuId(): number | null {
    return this.selectedMenuIdSubject.value;
  }
}
