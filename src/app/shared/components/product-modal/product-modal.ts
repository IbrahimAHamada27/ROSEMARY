import { Component, HostListener, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MenuService } from '../../../core/services/menu.service';
import { ProductViewService } from '../../../core/services/product-view.service';
import { ItemOrderFormComponent } from '../item-order-form/item-order-form';

@Component({
  selector: 'app-product-modal',
  standalone: true,
  imports: [RouterLink, ItemOrderFormComponent],
  templateUrl: './product-modal.html',
  styleUrl: './product-modal.scss',
})
export class ProductModalComponent {
  private readonly productView = inject(ProductViewService);
  private readonly menuService = inject(MenuService);

  readonly item = this.productView.activeProductModal;

  readonly category = computed(() => {
    const current = this.item();
    return current ? this.menuService.getCategoryById(current.categoryId) : undefined;
  });

  readonly itemImage = computed(() => {
    const current = this.item();
    return current ? this.menuService.getItemImage(current) : MenuService.DEFAULT_PRODUCT_IMAGE;
  });

  readonly isDefaultLogo = computed(() => !this.item()?.image);

  close(): void {
    this.productView.closeProductModal();
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.item()) {
      this.close();
    }
  }
}
