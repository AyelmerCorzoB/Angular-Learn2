import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./gifs/pages/dashboard-page/dashboard-page.component'),
    children: [
      {
        path: 'tranding',
        loadComponent: () =>
          import('./gifs/pages/tranding-page/tranding-page.component'),
      },
      {
        path: 'search',
        loadComponent: () =>
          import('./gifs/pages/search-page/search-page.component'),
      },
      {
        path: '**',
        redirectTo: 'tranding',
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'dashboard',
  },
];
