import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom, Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { PaymentReportResponse } from '../models/resident';

@Injectable({ providedIn: 'root' })
export class ResidentService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/neo/residentes`;

  getPaymentReport(): Observable<PaymentReportResponse> {
    return this.http.get<PaymentReportResponse>(`${this.baseUrl}/pagos`);
  }

  /** Versión Promise para uso con `resource()`. */
  getPaymentReportPromise(): Promise<PaymentReportResponse> {
    return firstValueFrom(this.getPaymentReport());
  }
}