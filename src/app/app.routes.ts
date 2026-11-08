import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./layout/main-layout/main-layout'),
  },
  {
    path: 'user-profile',
    loadComponent: () => import('./layout/user-layout/user-layout'),
  },
  {
    path: '**',
    loadComponent: () => import('./layout/not-found/not-found'),
  },
];
