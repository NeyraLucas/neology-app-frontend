import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { ResidentService } from '../../residents/services/resident.service';
import { StayService } from '../../stays/services/stay.service';
import { VehicleType } from '../../vehicles/models/vehicle';
import { VehicleService } from '../../vehicles/services/vehicle.service';
import { Dashboard } from './dashboard';

describe('Dashboard', () => {
  let fixture: ComponentFixture<Dashboard>;

  const activeStays = [
    { id: 1, plate: 'ABC-123', type: VehicleType.RESIDENT, entryTime: '2026-08-13T10:15:00' },
    { id: 2, plate: 'XYZ-789', type: VehicleType.OFFICIAL, entryTime: '2026-08-13T09:30:00' },
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [Dashboard],
      providers: [
        provideRouter([]),
        {
          provide: StayService,
          useValue: { getActiveStays: () => of(activeStays) },
        },
        {
          provide: VehicleService,
          useValue: { getAll: () => of([{ id: 1, plate: 'ABC-123', type: VehicleType.RESIDENT }]) },
        },
        {
          provide: ResidentService,
          useValue: {
            getPaymentReport: () =>
              of({
                month: '2026-08',
                residents: [
                  { vehicleId: 1, plate: 'ABC-123', accumulatedMinutes: 120, amount: 6.0 },
                ],
              }),
          },
        },
      ],
    });
    fixture = TestBed.createComponent(Dashboard);
    fixture.detectChanges();
  });

  it('renders KPI values from the API', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const kpiValues = Array.from(compiled.querySelectorAll('.font-display-lg')).map(
      (el) => el.textContent?.trim(),
    );
    expect(kpiValues).toEqual(['2', '1', '1']);
    expect(compiled.querySelector('.font-headline-md')?.textContent).toContain('$6.00');
  });

  it('renders active stays in the table', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const rows = compiled.querySelectorAll('.mat-mdc-row');
    expect(rows.length).toBe(2);
    expect(rows[0]?.textContent).toContain('ABC-123');
    expect(rows[0]?.textContent).toContain('Residente');
    expect(rows[1]?.textContent).toContain('XYZ-789');
  });
});