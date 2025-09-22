import { Routes } from '@angular/router';
import { LoginComponent } from './gifs/pages/login/login.component';
import { authGuard } from './auth/auth.guard';
import { RegisterComponent } from './gifs/pages/register/register.component';

export const routes: Routes = [
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./gifs/pages/dashboard-page/dashboard-page.component'),
    canActivate: [authGuard],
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
        path: 'history/:query',
        loadComponent: () =>
          import('./gifs/pages/gif-history/gif-history.component'),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./gifs/pages/profile-page/profile-page.component'),
      },
      {
        path: '**',
        redirectTo: 'tranding',
      },
    ],
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'register',
    component: RegisterComponent
  },
  {
    path: '**',
    redirectTo: 'dashboard',
  },
];