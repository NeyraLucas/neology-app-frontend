import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow,
  MatRowDef,
  MatTable,
} from '@angular/material/table';
import { ResidentService } from '../../residents/services/resident.service';
import { StayEntryResponse } from '../../stays/models/stay';
import { StayService } from '../../stays/services/stay.service';
import { StayForm } from '../../stays/stay-form/stay-form';
import { VehicleService } from '../../vehicles/services/vehicle.service';
import { VehicleTypeBadgePipe, VehicleTypePipe } from '../../../shared/pipes/vehicle-type.pipe';

@Component({
  selector: 'app-dashboard',
  imports: [
    RouterLink,
    DatePipe,
    CurrencyPipe,
    VehicleTypePipe,
    VehicleTypeBadgePipe,
    MatTable,
    MatColumnDef,
    MatHeaderCellDef,
    MatHeaderCell,
    MatCellDef,
    MatCell,
    MatHeaderRowDef,
    MatHeaderRow,
    MatRowDef,
    MatRow,
    StayForm,
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  private readonly stayService = inject(StayService);
  private readonly vehicleService = inject(VehicleService);
  private readonly residentService = inject(ResidentService);

  protected readonly vehiclesInside = signal<StayEntryResponse[]>([]);
  protected readonly registeredVehicles = signal(0);
  protected readonly residentsCount = signal(0);
  protected readonly monthlyCharges = signal(0);
  protected readonly loading = signal(true);
  protected readonly error = signal<string | null>(null);

  protected readonly displayedColumns = ['plate', 'type', 'entryTime', 'actions'];

  constructor() {
    this.load();
  }

  /** Llamado por el StayForm al registrar entrada/salida. */
  protected reload(): void {
    this.load();
  }

  private load(): void {
    this.loading.set(true);
    this.error.set(null);

    this.stayService.getActiveStays().subscribe({
      next: (stays) => {
        this.vehiclesInside.set(stays);
        this.loading.set(false);
      },
      error: (err: unknown) => {
        this.error.set(
          err instanceof Error ? err.message : 'No se pudo cargar la información del dashboard.',
        );
        this.loading.set(false);
      },
    });

    this.vehicleService.getAll().subscribe({
      next: (vehicles) => this.registeredVehicles.set(vehicles.length),
      error: (err: unknown) => {
        this.error.set(
          err instanceof Error ? err.message : 'No se pudo cargar la información del dashboard.',
        );
      },
    });

    this.residentService.getPaymentReport().subscribe({
      next: (report) => {
        this.residentsCount.set(report.residents.length);
        this.monthlyCharges.set(
          report.residents.reduce((sum, r) => sum + r.amount, 0),
        );
      },
      error: (err: unknown) => {
        this.error.set(
          err instanceof Error ? err.message : 'No se pudo cargar la información del dashboard.',
        );
      },
    });
  }
}
