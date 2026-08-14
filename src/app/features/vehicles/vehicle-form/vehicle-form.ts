import { Component, inject, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatOption, MatSelect } from '@angular/material/select';
import { RegisterVehicleRequest, VehicleType } from '../models/vehicle';
import { VehicleService } from '../services/vehicle.service';

@Component({
  selector: 'app-vehicle-form',
  imports: [
    ReactiveFormsModule,
    MatFormField,
    MatLabel,
    MatInput,
    MatError,
    MatSelect,
    MatOption,
  ],
  templateUrl: './vehicle-form.html',
  styleUrl: './vehicle-form.css',
})
export class VehicleForm {
  private readonly fb = inject(FormBuilder);
  private readonly vehicleService = inject(VehicleService);

  protected readonly VehicleType = VehicleType;
  protected readonly submitting = signal(false);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly success = signal(false);

  protected readonly registered = output();

  protected readonly form = this.fb.group({
    plate: ['', [Validators.required, Validators.maxLength(20)]],
    type: [VehicleType.NON_RESIDENT, Validators.required],
  });

  submit(): void {
    if (this.form.invalid || this.submitting()) return;

    this.submitting.set(true);
    this.errorMessage.set(null);
    this.success.set(false);

    const plate = this.form.value.plate ?? '';
    const type = this.form.value.type as VehicleType;
    const request: RegisterVehicleRequest = { plate };

    this.registerByType(type, request);
  }

  private registerByType(type: VehicleType, request: RegisterVehicleRequest): void {
    const obs$ = (() => {
      switch (type) {
        case VehicleType.OFFICIAL:
          return this.vehicleService.registerOfficial(request);
        case VehicleType.RESIDENT:
          return this.vehicleService.registerResident(request);
        default:
          return this.vehicleService.registerNonResident(request);
      }
    })();

    obs$.subscribe({
      next: () => {
        this.success.set(true);
        this.form.reset({ type: this.form.value.type ?? VehicleType.NON_RESIDENT });
        this.registered.emit();
        this.submitting.set(false);
      },
      error: (err: unknown) => {
        this.errorMessage.set(err instanceof Error ? err.message : 'No se pudo registrar el vehículo.');
        this.submitting.set(false);
      },
    });
  }
}
