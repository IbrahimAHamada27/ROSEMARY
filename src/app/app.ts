import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { HeaderComponent } from './shared/components/header/header';
import { FooterComponent } from './shared/components/footer/footer';
import { ProductModalComponent } from './shared/components/product-modal/product-modal';
import { CartBarComponent } from './shared/components/cart-bar/cart-bar';

/** صفحات بتظهر لوحدها من غير هيدر وفوتر (زي صفحة اللينكات). */
const BARE_PAGES = ['/contact', '/links'];

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    HeaderComponent,
    FooterComponent,
    ProductModalComponent,
    CartBarComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly router = inject(Router);

  private readonly path = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects.split(/[?#]/)[0]),
    ),
    { initialValue: '' },
  );

  readonly bare = computed(() => BARE_PAGES.includes(this.path()));
  readonly onCart = computed(() => this.path() === '/cart');
}
