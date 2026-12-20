import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { MenuService } from '../../core/services/menu.service';
import { ItemOrderFormComponent } from '../../shared/components/item-order-form/item-order-form';
import { ProductCardComponent } from '../../shared/components/product-card/product-card';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [RouterLink, ProductCardComponent, ItemOrderFormComponent],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss',
})
export class ProductDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly menuService = inject(MenuService);

  private readonly itemId = toSignal(
    this.route.paramMap.pipe(map((p) => p.get('id') ?? ''))
  );

  readonly item = computed(() => this.menuService.getItemById(this.itemId() ?? ''));
  readonly category = computed(() => {
    const current = this.item();
    return current ? this.menuService.getCategoryById(current.categoryId) : undefined;
  });
  readonly relatedItems = computed(() => {
    const current = this.item();
    return current ? this.menuService.getRelatedItems(current, 4) : [];
  });

  readonly itemImage = computed(() => {
    const current = this.item();
    return current ? this.menuService.getItemImage(current) : MenuService.DEFAULT_PRODUCT_IMAGE;
  });

  readonly isDefaultLogo = computed(() => !this.item()?.image);

  readonly priceRange = computed(() => {
    const current = this.item();
    return current ? this.menuService.getDisplayPrice(current) : { min: 0 };
  });
}
