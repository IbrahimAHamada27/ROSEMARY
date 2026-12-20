import { Component, DestroyRef, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';

/** شريط السلة اللي بيظهر تحت في كل الصفحات أول ما يبقى فيه أصناف في السلة. */
@Component({
  selector: 'app-cart-bar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './cart-bar.html',
  styleUrl: './cart-bar.scss',
})
export class CartBarComponent {
  readonly cart = inject(CartService);
  readonly addedName = signal('');
  private timer?: ReturnType<typeof setTimeout>;

  constructor() {
    effect(() => {
      const last = this.cart.lastAdded();
      if (!last) return;
      this.addedName.set(last.name);
      clearTimeout(this.timer);
      this.timer = setTimeout(() => this.addedName.set(''), 2600);
    });
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }
}
