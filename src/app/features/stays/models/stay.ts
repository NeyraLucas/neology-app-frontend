import { VehicleType } from '../../vehicles/models/vehicle';

export interface StayEntryRequest {
  plate: string;
}

export interface StayExitRequest {
  plate: string;
}

export interface StayEntryResponse {
  id: number;
  plate: string;
  type: VehicleType;
  entryTime: string;
}

export interface StayExitResponse {
  id: number;
  plate: string;
  type: VehicleType;
  entryTime: string;
  exitTime: string;
  minutes: number;
  fee: number;
}