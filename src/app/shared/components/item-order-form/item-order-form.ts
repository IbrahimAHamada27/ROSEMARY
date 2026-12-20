import { Component, computed, effect, inject, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ORDERING_BRANCHES } from '../../../core/data/ordering.data';
import { AddonOption, MenuItem, PriceVariant } from '../../../core/models/menu.model';
import { CartService } from '../../../core/services/cart.service';

/** اختيارات الصنف (الحجم / النوع / الإضافات / الكمية / ملاحظة) وزرار "أضف للسلة". */
@Component({
  selector: 'app-item-order-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './item-order-form.html',
  styleUrl: './item-order-form.scss',
})
export class ItemOrderFormComponent {
  private readonly cart = inject(CartService);

  readonly item = input.required<MenuItem>();
  readonly added = output<void>();

  readonly selectedVariant = signal<PriceVariant | undefined>(undefined);
  readonly selectedOptions = signal<string[]>([]);
  readonly selectedAddons = signal<AddonOption[]>([]);
  readonly qty = signal(1);
  readonly note = signal('');
  readonly justAdded = signal(false);

  readonly isMeal = computed(() => this.item().categoryId === 'meals');
  readonly optionsLimit = computed(() => (this.isMeal() ? 2 : 1));

  readonly basePrice = computed(
    () => this.selectedVariant()?.price ?? this.item().price ?? this.item().variants?.[0]?.price ?? 0,
  );
  readonly unitPrice = computed(
    () => this.basePrice() + this.selectedAddons().reduce((s, a) => s + (a.price ?? 0), 0),
  );
  readonly total = computed(() => this.unitPrice() * this.qty());

  /** الفروع اللي الصنف ده مش متاح فيها */
  readonly unavailableAt = computed(() =>
    ORDERING_BRANCHES.filter((b) => b.unavailableCategoryIds.includes(this.item().categoryId)),
  );
  readonly onlyAtLabel = computed(() => {
    if (!this.unavailableAt().length) return '';
    const available = ORDERING_BRANCHES.filter((b) => !this.unavailableAt().includes(b));
    return available.map((b) => b.label).join(' و');
  });

  constructor() {
    effect(() => {
      const current = this.item();
      this.selectedVariant.set(current.variants?.[0]);
      this.selectedOptions.set(current.options?.length ? [current.options[0]] : []);
      this.selectedAddons.set([]);
      this.qty.set(1);
      this.note.set('');
      this.justAdded.set(false);
    });
  }

  toggleOption(opt: string): void {
    const limit = this.optionsLimit();
    this.selectedOptions.update((prev) => {
      if (limit === 1) return [opt];
      if (prev.includes(opt)) return prev.filter((o) => o !== opt);
      if (prev.length >= limit) return [...prev.slice(1), opt];
      return [...prev, opt];
    });
  }

  toggleAddon(addon: AddonOption): void {
    this.selectedAddons.update((prev) =>
      prev.some((a) => a.id === addon.id) ? prev.filter((a) => a.id !== addon.id) : [...prev, addon],
    );
  }

  isAddonSelected(addon: AddonOption): boolean {
    return this.selectedAddons().some((a) => a.id === addon.id);
  }

  changeQty(delta: number): void {
    this.qty.update((q) => Math.min(99, Math.max(1, q + delta)));
  }

  addToCart(): void {
    const current = this.item();
    this.cart.add({
      itemId: current.id,
      categoryId: current.categoryId,
      name: current.name,
      image: current.image,
      variantLabel: this.selectedVariant()?.label,
      basePrice: this.basePrice(),
      options: [...this.selectedOptions()],
      addons: this.selectedAddons().map((a) => ({ name: a.name, price: a.price ?? 0 })),
      note: this.note().trim(),
      qty: this.qty(),
    });
    this.justAdded.set(true);
    this.added.emit();
  }
}
