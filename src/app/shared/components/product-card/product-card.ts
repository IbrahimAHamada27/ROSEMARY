import { Component, DestroyRef, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MenuItem, PriceVariant } from '../../../core/models/menu.model';
import { CartService } from '../../../core/services/cart.service';
import { MenuService } from '../../../core/services/menu.service';
import { ProductViewService } from '../../../core/services/product-view.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})
export class ProductCardComponent {
  private readonly productView = inject(ProductViewService);
  private readonly menuService = inject(MenuService);
  private readonly cart = inject(CartService);

  readonly item = input.required<MenuItem>();
  readonly selectedVariantIndex = signal(0);
  readonly selectedOptionIndex = signal(0);
  readonly justAdded = signal(false);
  private addedTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.addedTimer));
  }

  readonly categoryName = computed(() => {
    return this.menuService.getCategoryById(this.item().categoryId)?.name ?? '';
  });

  readonly itemImage = computed(() => this.menuService.getItemImage(this.item()));
  readonly isDefaultLogo = computed(() => !this.item().image);

  readonly activeVariant = computed<PriceVariant | undefined>(() => {
    const variants = this.item().variants;
    if (!variants || variants.length === 0) return undefined;
    return variants[this.selectedVariantIndex()] ?? variants[0];
  });

  readonly activePrice = computed<number>(() => {
    const variant = this.activeVariant();
    if (variant) return variant.price;
    return this.item().price ?? 0;
  });

  selectVariant(idx: number): void {
    this.selectedVariantIndex.set(idx);
  }

  openDetails(): void {
    this.productView.openProductModal(this.item());
  }

  /** الأصناف اللي محتاجة اختيارات أكتر (وجبات بصنفين جانبيين أو إضافات) بتفتح التفاصيل، والباقي بيتضاف على طول. */
  quickAdd(): void {
    const current = this.item();
    if (current.categoryId === 'meals' || current.addons?.length) {
      this.openDetails();
      return;
    }
    const option = current.options?.[this.selectedOptionIndex()];
    this.cart.add({
      itemId: current.id,
      categoryId: current.categoryId,
      name: current.name,
      image: current.image,
      variantLabel: this.activeVariant()?.label,
      basePrice: this.activePrice(),
      options: option ? [option] : [],
      addons: [],
      note: '',
      qty: 1,
    });
    this.justAdded.set(true);
    clearTimeout(this.addedTimer);
    this.addedTimer = setTimeout(() => this.justAdded.set(false), 1600);
  }
}
