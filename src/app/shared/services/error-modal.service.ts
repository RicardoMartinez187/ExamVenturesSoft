import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

export interface ErrorModalData {
  title: string;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class ErrorModalService {
  private errorSubject = new Subject<ErrorModalData>();
  public error$ = this.errorSubject.asObservable();

  showError(title: string, message: string): void {
    this.errorSubject.next({ title, message });
  }
}

