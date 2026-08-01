import { Routes } from '@angular/router';
import { Orders } from './features/orders/orders';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
    title: 'Home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
    title: 'Home',
  },
  {
    path: 'cart',
    loadComponent: () => import('./features/cart/cart').then((m) => m.Cart),
    title: 'My Cart',
  },
  {
    path: 'orders',
    component: Orders,
    canActivate: [authGuard],
    title: 'My Orders',
  },
  {
    path: 'login',
    loadComponent: () => import('./features/login/login').then((m) => m.Login),
    title: 'Login',
  },
  {
    path: 'access-denied',
    loadComponent: () =>
      import('./features/access-denied/access-denied').then((m) => m.AccessDenied),
    title: 'Access Denied',
  },
  {
    path: 'page-not-found',
    loadComponent: () =>
      import('./features/page-not-found/page-not-found').then((m) => m.PageNotFound),
    title: '404 - Page Not Found',
  },
  {
    path: '**',
    redirectTo: 'page-not-found',
    title: '404 - Page Not Found',
  },
];
