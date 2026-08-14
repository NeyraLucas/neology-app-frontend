import { Component, inject, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { StayExitResponse } from '../models/stay';
import { StayService } from '../services/stay.service';

@Component({
  selector: 'app-stay-form',
  imports: [ReactiveFormsModule, MatFormField, MatLabel, MatInput, MatError],
  templateUrl: './stay-form.html',
  styleUrl: './stay-form.css',
})
export class StayForm {
  private readonly fb = inject(FormBuilder);
  private readonly stayService = inject(StayService);

  protected readonly submitting = signal(false);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly successMessage = signal<string | null>(null);

  protected readonly stayUpdated = output();

  protected readonly form = this.fb.group({
    plate: ['', [Validators.required, Validators.maxLength(20)]],
  });

  registerEntry(): void {
    this.register('entry');
  }

  registerExit(): void {
    this.register('exit');
  }

  private register(mode: 'entry' | 'exit'): void {
    if (this.form.invalid || this.submitting()) return;

    const plate = this.form.value.plate ?? '';
    this.submitting.set(true);
    this.errorMessage.set(null);
    this.successMessage.set(null);

    const action$ =
      mode === 'entry'
        ? this.stayService.enter({ plate })
        : this.stayService.exit({ plate });

    action$.subscribe({
      next: (result) => {
        this.successMessage.set(
          mode === 'entry'
            ? `Entrada de ${plate} registrada.`
            : this.exitMessage(plate, result as StayExitResponse),
        );
        this.form.reset();
        this.stayUpdated.emit();
        this.submitting.set(false);
      },
      error: (err: unknown) => {
        this.errorMessage.set(
          err instanceof Error ? err.message : 'No se pudo procesar la operación.',
        );
        this.submitting.set(false);
      },
    });
  }

  private exitMessage(plate: string, exit: StayExitResponse): string {
    return `Salida de ${plate} registrada · ${exit.minutes} min · $${exit.fee.toFixed(2)} USD`;
  }
}


