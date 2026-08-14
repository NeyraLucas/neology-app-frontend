import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom, Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { RegisterVehicleRequest, Vehicle } from '../models/vehicle';

@Injectable({ providedIn: 'root' })
export class VehicleService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/neo/vehiculos`;

  getAll(): Observable<Vehicle[]> {
    return this.http.get<Vehicle[]>(this.baseUrl);
  }

  /** Versión Promise para uso con `resource()`. */
  getAllPromise(): Promise<Vehicle[]> {
    return firstValueFrom(this.getAll());
  }

  getById(id: number): Observable<Vehicle> {
    return this.http.get<Vehicle>(`${this.baseUrl}/${id}`);
  }

  registerOfficial(request: RegisterVehicleRequest): Observable<Vehicle> {
    return this.http.post<Vehicle>(`${this.baseUrl}/oficiales`, request);
  }

  registerResident(request: RegisterVehicleRequest): Observable<Vehicle> {
    return this.http.post<Vehicle>(`${this.baseUrl}/residentes`, request);
  }

  registerNonResident(request: RegisterVehicleRequest): Observable<Vehicle> {
    return this.http.post<Vehicle>(`${this.baseUrl}/no-residentes`, request);
  }
}