import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((m) => m.HomeComponent),
    title: 'ROSEMARY — مطعم روزماري | الرئيسية',
  },
  {
    path: 'menu',
    loadComponent: () => import('./pages/menu/menu').then((m) => m.MenuComponent),
    title: 'ROSEMARY — المنيو الكامل',
  },
  {
    path: 'menu/:id',
    loadComponent: () =>
      import('./pages/product-detail/product-detail').then((m) => m.ProductDetailComponent),
    title: 'ROSEMARY — تفاصيل الصنف',
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about').then((m) => m.AboutComponent),
    title: 'ROSEMARY — عن روزماري',
  },
  {
    path: 'branches',
    loadComponent: () => import('./pages/branches/branches').then((m) => m.BranchesComponent),
    title: 'ROSEMARY — الفروع والمواقع',
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact').then((m) => m.ContactComponent),
    title: 'ROSEMARY — تواصل معنا',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
