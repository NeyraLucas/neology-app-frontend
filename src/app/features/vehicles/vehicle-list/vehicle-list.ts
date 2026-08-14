import { Component, inject, resource, signal } from '@angular/core';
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
import { VehicleTypeBadgePipe, VehicleTypePipe } from '../../../shared/pipes/vehicle-type.pipe';
import { VehicleService } from '../services/vehicle.service';
import { VehicleForm } from '../vehicle-form/vehicle-form';

@Component({
  selector: 'app-vehicle-list',
  imports: [
    VehicleForm,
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
  ],
  templateUrl: './vehicle-list.html',
  styleUrl: './vehicle-list.css',
})
export class VehicleList {
  private readonly vehicleService = inject(VehicleService);

  /** Señal que actúa como trigger para recargar la lista tras un registro. */
  protected readonly reloadTrigger = signal(0);

  protected readonly vehiclesResource = resource({
    params: this.reloadTrigger,
    loader: () => this.vehicleService.getAllPromise(),
  });

  protected readonly displayedColumns = ['plate', 'type'];

  protected reload(): void {
    this.reloadTrigger.update((v) => v + 1);
  }
}

