import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { vi } from 'vitest';
import { VehicleType } from '../../vehicles/models/vehicle';
import { StayService } from '../services/stay.service';
import { StayForm } from './stay-form';

type TestableStayForm = {
  form: { setValue: (value: { plate: string }) => void };
  successMessage: () => string | null;
  errorMessage: () => string | null;
  stayUpdated: { subscribe: (cb: () => void) => unknown };
  registerEntry: () => void;
  registerExit: () => void;
};

describe('StayForm', () => {
  let component: TestableStayForm;
  let stayService: { [K in 'enter' | 'exit']: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    stayService = {
      enter: vi.fn().mockReturnValue(
        of({ id: 1, plate: 'ABC-123', type: VehicleType.RESIDENT, entryTime: '2026-08-13T10:00:00' }),
      ),
      exit: vi.fn().mockReturnValue(
        of({
          id: 1,
          plate: 'ABC-123',
          type: VehicleType.RESIDENT,
          entryTime: '2026-08-13T10:00:00',
          exitTime: '2026-08-13T11:30:00',
          minutes: 90,
          fee: 4.5,
        }),
      ),
    };

    await TestBed.configureTestingModule({
      imports: [StayForm],
      providers: [{ provide: StayService, useValue: stayService }],
    }).compileComponents();

    const fixture: ComponentFixture<StayForm> = TestBed.createComponent(StayForm);
    component = fixture.componentInstance as unknown as TestableStayForm;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not register when plate is empty', () => {
    component.form.setValue({ plate: '' });
    component.registerEntry();
    expect(stayService.enter).not.toHaveBeenCalled();
  });

  it('should register an entry and emit', () => {
    let emitted = false;
    component.stayUpdated.subscribe(() => (emitted = true));

    component.form.setValue({ plate: 'ABC-123' });
    component.registerEntry();

    expect(stayService.enter).toHaveBeenCalledWith({ plate: 'ABC-123' });
    expect(component.successMessage()).toContain('ABC-123');
    expect(emitted).toBe(true);
  });

  it('should register an exit and show duration and fee', () => {
    component.form.setValue({ plate: 'ABC-123' });
    component.registerExit();

    expect(stayService.exit).toHaveBeenCalledWith({ plate: 'ABC-123' });
    expect(component.successMessage()).toContain('90 min');
    expect(component.successMessage()).toContain('$4.50');
  });
});