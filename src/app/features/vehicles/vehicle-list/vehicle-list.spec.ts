import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { of } from 'rxjs';
import { vi } from 'vitest';
import { VehicleType } from '../models/vehicle';
import { VehicleService } from '../services/vehicle.service';
import { VehicleForm } from '../vehicle-form/vehicle-form';
import { VehicleList } from './vehicle-list';

describe('VehicleList', () => {
  let fixture: ComponentFixture<VehicleList>;
  let getAll: ReturnType<typeof vi.fn>;
  let vehicleService: {
    [K in 'getAll' | 'getById' | 'registerOfficial' | 'registerResident' | 'registerNonResident']: ReturnType<
      typeof vi.fn
    >;
  };

  const vehicles = [
    { id: 1, plate: 'ABC-123', type: VehicleType.RESIDENT },
    { id: 2, plate: 'XYZ-789', type: VehicleType.OFFICIAL },
  ];

  beforeEach(async () => {
    getAll = vi.fn().mockReturnValue(of(vehicles));
    vehicleService = {
      getAll,
      getById: vi.fn(),
      registerOfficial: vi.fn(),
      registerResident: vi.fn(),
      registerNonResident: vi.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [VehicleList],
      providers: [{ provide: VehicleService, useValue: vehicleService }],
    }).compileComponents();

    fixture = TestBed.createComponent(VehicleList);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should render the registration form', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-vehicle-form')).toBeTruthy();
  });

  it('should render registered vehicles in the table', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const rows = compiled.querySelectorAll('.mat-mdc-row');
    expect(rows.length).toBe(2);
    expect(rows[0]?.textContent).toContain('ABC-123');
    expect(rows[0]?.textContent).toContain('Residente');
    expect(rows[1]?.textContent).toContain('XYZ-789');
  });

  it('should reload the list when a vehicle is registered', () => {
    getAll.mockClear();

    const form = fixture.debugElement.query(By.directive(VehicleForm));
    form.componentInstance.registered.emit();
    fixture.detectChanges();

    expect(getAll).toHaveBeenCalledTimes(1);
  });
});