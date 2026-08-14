import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom, Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import {
  StayEntryRequest,
  StayEntryResponse,
  StayExitRequest,
  StayExitResponse,
} from '../models/stay';

@Injectable({ providedIn: 'root' })
export class StayService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/neo/estancias`;

  enter(request: StayEntryRequest): Observable<StayEntryResponse> {
    return this.http.post<StayEntryResponse>(`${this.baseUrl}/entrada`, request);
  }

  exit(request: StayExitRequest): Observable<StayExitResponse> {
    return this.http.post<StayExitResponse>(`${this.baseUrl}/salida`, request);
  }

  getActiveStays(): Observable<StayEntryResponse[]> {
    return this.http.get<StayEntryResponse[]>(`${this.baseUrl}/activas`);
  }

  /** Versión Promise para uso con `resource()`. */
  getActiveStaysPromise(): Promise<StayEntryResponse[]> {
    return firstValueFrom(this.getActiveStays());
  }
}