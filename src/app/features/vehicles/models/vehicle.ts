export enum VehicleType {
  OFFICIAL = 'OFFICIAL',
  RESIDENT = 'RESIDENT',
  NON_RESIDENT = 'NON_RESIDENT',
}

export interface Vehicle {
  id: number;
  plate: string;
  type: VehicleType;
}

export interface RegisterVehicleRequest {
  plate: string;
}