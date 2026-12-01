import { Component, HostListener, computed, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PriceVariant } from '../../../core/models/menu.model';
import { BranchService } from '../../../core/services/branch.service';
import { MenuService } from '../../../core/services/menu.service';
import { ProductViewService } from '../../../core/services/product-view.service';

@Component({
  selector: 'app-product-modal',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './product-modal.html',
  styleUrl: './product-modal.scss',
})
export class ProductModalComponent {
  private readonly productView = inject(ProductViewService);
  private readonly menuService = inject(MenuService);
  private readonly branchService = inject(BranchService);

  readonly item = this.productView.activeProductModal;
  readonly branches = this.branchService.getBranches();
  readonly selectedVariant = signal<PriceVariant | undefined>(undefined);
  readonly selectedOptions = signal<string[]>([]);

  readonly category = computed(() => {
    const current = this.item();
    return current ? this.menuService.getCategoryById(current.categoryId) : undefined;
  });

  readonly itemImage = computed(() => {
    const current = this.item();
    return current ? this.menuService.getItemImage(current) : MenuService.DEFAULT_PRODUCT_IMAGE;
  });

  readonly isDefaultLogo = computed(() => !this.item()?.image);

  readonly displayPrice = computed(() => {
    const current = this.item();
    if (!current) return 0;
    return this.selectedVariant()?.price ?? current.price ?? current.variants?.[0]?.price ?? 0;
  });

  constructor() {
    effect(() => {
      const current = this.item();
      if (current) {
        this.selectedVariant.set(current.variants?.[0]);
        this.selectedOptions.set(current.options?.length ? [current.options[0]] : []);
      }
    });
  }

  toggleOption(opt: string): void {
    if (this.item()?.categoryId === 'meals') {
      this.selectedOptions.update((prev) => {
        if (prev.includes(opt)) return prev.filter((o) => o !== opt);
        if (prev.length >= 2) return [prev[1], opt];
        return [...prev, opt];
      });
    } else {
      this.selectedOptions.set([opt]);
    }
  }

  getWhatsAppOrderUrl(branchId: 'sheraton' | 'obour' | 'obour-hayat'): string {
    const current = this.item();
    const branch = this.branchService.getBranchById(branchId)!;
    if (!current) return this.branchService.getDirectWhatsAppUrl(branch);

    const variantText = this.selectedVariant() ? ` (${this.selectedVariant()!.label})` : '';
    const optsText = this.selectedOptions().length
      ? ` - الاختيار: ${this.selectedOptions().join('، ')}`
      : '';
    const msg = `مرحباً مطعم ROSEMARY (${branch.name})، أرغب في طلب: ${current.name}${variantText}${optsText} (${this.displayPrice()} ج.م)`;
    return this.branchService.getDirectWhatsAppUrl(branch, msg);
  }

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
