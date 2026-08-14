import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { NewMonthResponse } from '../models/month';

@Injectable({ providedIn: 'root' })
export class MonthService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/neo/mes`;

  startNewMonth(): Observable<NewMonthResponse> {
    return this.http.post<NewMonthResponse>(`${this.baseUrl}/iniciar`, null);
  }
}