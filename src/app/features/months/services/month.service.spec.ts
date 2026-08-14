import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { MonthService } from './month.service';

describe('MonthService', () => {
  let service: MonthService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(MonthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should start a new month', () => {
    const expected = { message: 'Month started', month: '2026-08', residentsReset: 3 };

    service.startNewMonth().subscribe((response) => expect(response).toEqual(expected));

    const req = httpMock.expectOne('http://localhost:8080/neo/mes/iniciar');
    expect(req.request.method).toBe('POST');
    req.flush(expected);
  });
});