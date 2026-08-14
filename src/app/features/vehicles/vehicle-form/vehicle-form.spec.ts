import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { vi } from 'vitest';
import { VehicleType } from '../models/vehicle';
import { VehicleService } from '../services/vehicle.service';
import { VehicleForm } from './vehicle-form';

type TestableVehicleForm = {
  form: { setValue: (value: { plate: string; type: VehicleType }) => void };
  success: () => boolean;
  registered: { subscribe: (cb: () => void) => unknown };
  submit: () => void;
};

describe('VehicleForm', () => {
  let component: TestableVehicleForm;
  let vehicleService: {
    [K in 'registerOfficial' | 'registerResident' | 'registerNonResident']: ReturnType<
      typeof vi.fn
    >;
  };

  beforeEach(async () => {
    vehicleService = {
      registerOfficial: vi.fn(),
      registerResident: vi.fn().mockReturnValue(
        of({ id: 2, plate: 'DEF-456', type: VehicleType.RESIDENT }),
      ),
      registerNonResident: vi.fn().mockReturnValue(
        of({ id: 1, plate: 'ABC-123', type: VehicleType.NON_RESIDENT }),
      ),
    };

    await TestBed.configureTestingModule({
      imports: [VehicleForm],
      providers: [{ provide: VehicleService, useValue: vehicleService }],
    }).compileComponents();

    const fixture: ComponentFixture<VehicleForm> = TestBed.createComponent(VehicleForm);
    component = fixture.componentInstance as unknown as TestableVehicleForm;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not register when plate is empty', () => {
    component.form.setValue({ plate: '', type: VehicleType.NON_RESIDENT });
    component.submit();
    expect(vehicleService.registerNonResident).not.toHaveBeenCalled();
  });

  it('should register a non-resident vehicle and emit', () => {
    let emitted = false;
    component.registered.subscribe(() => (emitted = true));

    component.form.setValue({ plate: 'ABC-123', type: VehicleType.NON_RESIDENT });
    component.submit();

    expect(vehicleService.registerNonResident).toHaveBeenCalledWith({ plate: 'ABC-123' });
    expect(component.success()).toBe(true);
    expect(emitted).toBe(true);
  });

  it('should register a resident vehicle', () => {
    component.form.setValue({ plate: 'DEF-456', type: VehicleType.RESIDENT });
    component.submit();

    expect(vehicleService.registerResident).toHaveBeenCalledWith({ plate: 'DEF-456' });
  });
});