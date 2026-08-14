export interface ResidentPaymentResponse {
  vehicleId: number;
  plate: string;
  accumulatedMinutes: number;
  amount: number;
}

export interface PaymentReportResponse {
  month: string;
  residents: ResidentPaymentResponse[];
}