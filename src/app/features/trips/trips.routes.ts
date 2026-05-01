import { Routes } from '@angular/router';

export const TRIPS_ROUTES: Routes = [
  {
    path: 'create',
    loadComponent: () => import('./trip-form/trip-form.component').then((m) => m.TripFormComponent)
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./trip-form/trip-form.component').then((m) => m.TripFormComponent)
  },
  {
    path: ':id/itinerary',
    loadComponent: () => import('../itinerary/itinerary/itinerary.component').then((m) => m.ItineraryComponent)
  },
  {
    path: ':id/budget',
    loadComponent: () => import('../budget/budget/budget.component').then((m) => m.BudgetComponent)
  },
  {
    path: ':id',
    loadComponent: () => import('./trip-detail/trip-detail.component').then((m) => m.TripDetailComponent)
  }
];
