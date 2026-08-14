import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ResidentService } from './resident.service';

describe('ResidentService', () => {
  let service: ResidentService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ResidentService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch the payment report', () => {
    const expected = {
      month: '2026-08',
      residents: [{ vehicleId: 2, plate: 'DEF456', accumulatedMinutes: 120, amount: 6.0 }],
    };

    service.getPaymentReport().subscribe((report) => expect(report).toEqual(expected));

    const req = httpMock.expectOne('http://localhost:8080/neo/residentes/pagos');
    expect(req.request.method).toBe('GET');
    req.flush(expected);
  });
});