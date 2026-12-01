import { Component, computed, effect, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { PriceVariant } from '../../core/models/menu.model';
import { BranchService } from '../../core/services/branch.service';
import { MenuService } from '../../core/services/menu.service';
import { ProductCardComponent } from '../../shared/components/product-card/product-card';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [RouterLink, ProductCardComponent],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss',
})
export class ProductDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly menuService = inject(MenuService);
  private readonly branchService = inject(BranchService);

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

  readonly selectedVariant = signal<PriceVariant | undefined>(undefined);
  readonly selectedOptions = signal<string[]>([]);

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

  getDirectWhatsApp(branchId: 'sheraton' | 'obour' | 'obour-hayat'): string {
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
}
