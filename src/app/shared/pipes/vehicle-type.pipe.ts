import { Pipe, PipeTransform } from '@angular/core';
import { VehicleType } from '../../features/vehicles/models/vehicle';

/** Etiqueta legible por humanos para cada tipo de vehículo. */
export function vehicleTypeLabel(type: VehicleType): string {
  switch (type) {
    case VehicleType.OFFICIAL:
      return 'Oficial';
    case VehicleType.RESIDENT:
      return 'Residente';
    case VehicleType.NON_RESIDENT:
      return 'No Residente';
  }
}

/** Clases CSS para el badge de tipo de vehículo. */
export function vehicleTypeBadgeClasses(type: VehicleType): string {
  switch (type) {
    case VehicleType.OFFICIAL:
      return 'bg-emerald-600 text-white';
    case VehicleType.RESIDENT:
      return 'bg-amber-600 text-white';
    case VehicleType.NON_RESIDENT:
      return 'bg-red-600 text-white';
  }
}

/**
 * Pipe puro que convierte un VehicleType en su etiqueta en español.
 *
 * Uso en template: `{{ row.type | vehicleType }}`
 */
@Pipe({ name: 'vehicleType', pure: true })
export class VehicleTypePipe implements PipeTransform {
  transform(type: VehicleType): string {
    return vehicleTypeLabel(type);
  }
}

/**
 * Pipe puro que convierte un VehicleType en sus clases CSS para el badge.
 *
 * Uso en template: `[class]="row.type | vehicleTypeBadge"`
 */
@Pipe({ name: 'vehicleTypeBadge', pure: true })
export class VehicleTypeBadgePipe implements PipeTransform {
  transform(type: VehicleType): string {
    return vehicleTypeBadgeClasses(type);
  }
}
