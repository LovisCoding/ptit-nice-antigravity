import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
    { path: 'menu', loadComponent: () => import('./features/menu/menu.component').then(m => m.MenuComponent) }
];
