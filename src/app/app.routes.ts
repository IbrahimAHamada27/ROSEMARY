import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((m) => m.HomeComponent),
    title: 'Rosemary Kitchen — روزماري كيتشن | الرئيسية',
  },
  {
    path: 'menu',
    loadComponent: () => import('./pages/menu/menu').then((m) => m.MenuComponent),
    title: 'Rosemary Kitchen — المنيو الكامل',
  },
  {
    path: 'menu/:id',
    loadComponent: () =>
      import('./pages/product-detail/product-detail').then((m) => m.ProductDetailComponent),
    title: 'Rosemary Kitchen — تفاصيل الصنف',
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about').then((m) => m.AboutComponent),
    title: 'Rosemary Kitchen — عن روزماري',
  },
  {
    path: 'branches',
    loadComponent: () => import('./pages/branches/branches').then((m) => m.BranchesComponent),
    title: 'Rosemary Kitchen — الفروع والمواقع',
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact').then((m) => m.ContactComponent),
    title: 'Rosemary Kitchen — تواصل معنا',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
