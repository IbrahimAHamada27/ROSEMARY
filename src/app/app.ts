import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { HeaderComponent } from './shared/components/header/header';
import { FooterComponent } from './shared/components/footer/footer';
import { ProductModalComponent } from './shared/components/product-modal/product-modal';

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
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly router = inject(Router);

  readonly bare = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => BARE_PAGES.includes(e.urlAfterRedirects.split(/[?#]/)[0])),
    ),
    { initialValue: false },
  );
}
