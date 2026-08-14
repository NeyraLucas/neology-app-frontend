import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, inject, resource, signal } from '@angular/core';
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

  /** Señal de recarga para los resources dependientes del estado de estancias. */
  protected readonly reloadTrigger = signal(0);

  protected readonly staysResource = resource({
    params: this.reloadTrigger,
    loader: () => this.stayService.getActiveStaysPromise(),
  });

  protected readonly vehiclesResource = resource({
    loader: () => this.vehicleService.getAllPromise(),
  });

  protected readonly paymentResource = resource({
    loader: () => this.residentService.getPaymentReportPromise(),
  });

  // Valores derivados mediante computed() para que el template sea declarativo
  protected readonly vehiclesInside = computed(() => this.staysResource.value() ?? []);
  protected readonly registeredVehicles = computed(
    () => this.vehiclesResource.value()?.length ?? 0,
  );
  protected readonly residentsCount = computed(
    () => this.paymentResource.value()?.residents.length ?? 0,
  );
  protected readonly monthlyCharges = computed(
    () =>
      this.paymentResource.value()?.residents.reduce((sum, r) => sum + r.amount, 0) ?? 0,
  );

  protected readonly loading = computed(
    () =>
      this.staysResource.isLoading() ||
      this.vehiclesResource.isLoading() ||
      this.paymentResource.isLoading(),
  );

  protected readonly error = computed(
    () =>
      this.staysResource.error() || this.vehiclesResource.error() || this.paymentResource.error()
        ? 'No se pudo cargar la información del dashboard.'
        : null,
  );

  protected readonly displayedColumns = ['plate', 'type', 'entryTime', 'actions'];

  protected reload(): void {
    this.reloadTrigger.update((v) => v + 1);
    this.vehiclesResource.reload();
    this.paymentResource.reload();
  }
}
