import { Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MenuItem, PriceVariant } from '../../../core/models/menu.model';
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

  readonly item = input.required<MenuItem>();
  readonly selectedVariantIndex = signal(0);
  readonly selectedOptionIndex = signal(0);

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
}
