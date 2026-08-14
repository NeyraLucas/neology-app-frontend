import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { VehicleType } from '../../vehicles/models/vehicle';
import { StayService } from './stay.service';

describe('StayService', () => {
  let service: StayService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(StayService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should register an entry', () => {
    const expected = {
      id: 1,
      plate: 'ABC123',
      type: VehicleType.OFFICIAL,
      entryTime: '2026-08-13T10:00:00',
    };

    service.enter({ plate: 'ABC123' }).subscribe((stay) => expect(stay).toEqual(expected));

    const req = httpMock.expectOne('http://localhost:8080/neo/estancias/entrada');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ plate: 'ABC123' });
    req.flush(expected);
  });

  it('should register an exit', () => {
    const expected = {
      id: 1,
      plate: 'ABC123',
      type: VehicleType.NON_RESIDENT,
      entryTime: '2026-08-13T10:00:00',
      exitTime: '2026-08-13T11:30:00',
      minutes: 90,
      fee: 45.0,
    };

    service.exit({ plate: 'ABC123' }).subscribe((stay) => expect(stay).toEqual(expected));

    const req = httpMock.expectOne('http://localhost:8080/neo/estancias/salida');
    expect(req.request.method).toBe('POST');
    req.flush(expected);
  });

  it('should fetch active stays', () => {
    const expected = [
      { id: 1, plate: 'ABC123', type: VehicleType.OFFICIAL, entryTime: '2026-08-13T10:00:00' },
      { id: 2, plate: 'DEF456', type: VehicleType.RESIDENT, entryTime: '2026-08-13T11:15:00' },
    ];

    service.getActiveStays().subscribe((stays) => expect(stays).toEqual(expected));

    const req = httpMock.expectOne('http://localhost:8080/neo/estancias/activas');
    expect(req.request.method).toBe('GET');
    req.flush(expected);
  });
});