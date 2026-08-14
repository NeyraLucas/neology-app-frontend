import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Vehicle, VehicleType } from '../models/vehicle';
import { VehicleService } from './vehicle.service';

describe('VehicleService', () => {
  let service: VehicleService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(VehicleService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch all vehicles', () => {
    const expected: Vehicle[] = [{ id: 1, plate: 'ABC123', type: VehicleType.OFFICIAL }];

    service.getAll().subscribe((vehicles) => expect(vehicles).toEqual(expected));

    const req = httpMock.expectOne('http://localhost:8080/neo/vehiculos');
    expect(req.request.method).toBe('GET');
    req.flush(expected);
  });

  it('should fetch a vehicle by id', () => {
    const expected: Vehicle = { id: 3, plate: 'GHI789', type: VehicleType.NON_RESIDENT };

    service.getById(3).subscribe((vehicle) => expect(vehicle).toEqual(expected));

    const req = httpMock.expectOne('http://localhost:8080/neo/vehiculos/3');
    expect(req.request.method).toBe('GET');
    req.flush(expected);
  });

  it('should register an official vehicle', () => {
    const expected: Vehicle = { id: 1, plate: 'ABC123', type: VehicleType.OFFICIAL };

    service.registerOfficial({ plate: 'abc123' }).subscribe((vehicle) => expect(vehicle).toEqual(expected));

    const req = httpMock.expectOne('http://localhost:8080/neo/vehiculos/oficiales');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ plate: 'abc123' });
    req.flush(expected);
  });

  it('should register a resident vehicle', () => {
    service.registerResident({ plate: 'DEF456' }).subscribe();

    const req = httpMock.expectOne('http://localhost:8080/neo/vehiculos/residentes');
    expect(req.request.method).toBe('POST');
    req.flush({ id: 2, plate: 'DEF456', type: VehicleType.RESIDENT });
  });

  it('should register a non-resident vehicle', () => {
    service.registerNonResident({ plate: 'GHI789' }).subscribe();

    const req = httpMock.expectOne('http://localhost:8080/neo/vehiculos/no-residentes');
    expect(req.request.method).toBe('POST');
    req.flush({ id: 3, plate: 'GHI789', type: VehicleType.NON_RESIDENT });
  });
});