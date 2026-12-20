import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((m) => m.HomeComponent),
    title: 'مطعم روزماري | الرئيسية',
  },
  {
    path: 'menu',
    loadComponent: () => import('./pages/menu/menu').then((m) => m.MenuComponent),
    title: 'روزماري — المنيو الكامل',
  },
  {
    path: 'menu/:id',
    loadComponent: () =>
      import('./pages/product-detail/product-detail').then((m) => m.ProductDetailComponent),
    title: 'روزماري — تفاصيل الصنف',
  },
  {
    path: 'cart',
    loadComponent: () => import('./pages/cart/cart').then((m) => m.CartComponent),
    title: 'روزماري — السلة وإتمام الطلب',
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about').then((m) => m.AboutComponent),
    title: 'روزماري — عن روزماري',
  },
  {
    path: 'branches',
    loadComponent: () => import('./pages/branches/branches').then((m) => m.BranchesComponent),
    title: 'روزماري — الفروع والمواقع',
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact').then((m) => m.ContactComponent),
    title: 'روزماري — تواصل معنا',
  },
  {
    path: 'links',
    loadComponent: () => import('./pages/contact/contact').then((m) => m.ContactComponent),
    title: 'روزماري — كل اللينكات',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
