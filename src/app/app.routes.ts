import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/dashboard/dashboard/dashboard').then((m) => m.Dashboard),
  },
  {
    path: 'vehiculos',
    loadComponent: () =>
      import('./features/vehicles/vehicle-list/vehicle-list').then((m) => m.VehicleList),
  },
  { path: '**', redirectTo: 'dashboard' },
];