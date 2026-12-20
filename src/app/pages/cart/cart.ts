import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ORDERING_BRANCHES, PAYMENT_METHODS } from '../../core/data/ordering.data';
import {
  CartLine,
  CustomerDetails,
  OrderBranchId,
  OrderType,
  PaymentMethodId,
} from '../../core/models/order.model';
import { CartService } from '../../core/services/cart.service';
import { MenuService } from '../../core/services/menu.service';
import {
  buildOrderMessage,
  cairoMinutesNow,
  deliveryFee,
  formatMoney,
  isBranchOpen,
  lineTotal,
  lineUnitPrice,
  normalizeEgyptPhone,
  whatsappUrl,
} from '../../core/utils/order.utils';
import { OrnamentDividerComponent } from '../../shared/components/ornament-divider/ornament-divider';

const CUSTOMER_KEY = 'rosemary-customer-v1';

interface SavedCustomer extends Partial<CustomerDetails> {
  type?: OrderType;
  pickupBranchId?: OrderBranchId;
  paymentId?: PaymentMethodId;
}

function readSavedCustomer(): SavedCustomer {
  try {
    return JSON.parse(globalThis.localStorage?.getItem(CUSTOMER_KEY) ?? '{}') ?? {};
  } catch {
    return {};
  }
}

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [FormsModule, RouterLink, OrnamentDividerComponent],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class CartComponent {
  readonly cart = inject(CartService);

  readonly branches = ORDERING_BRANCHES;
  readonly payments = PAYMENT_METHODS;
  readonly lineTotal = lineTotal;
  readonly lineUnitPrice = lineUnitPrice;
  readonly formatMoney = formatMoney;

  private readonly saved = readSavedCustomer();

  readonly type = signal<OrderType>(this.saved.type ?? 'delivery');
  readonly zoneId = signal(this.saved.zoneId ?? '');
  readonly pickupBranchId = signal<OrderBranchId | ''>(this.saved.pickupBranchId ?? '');
  readonly paymentId = signal<PaymentMethodId>(this.saved.paymentId ?? 'cash');
  readonly name = signal(this.saved.name ?? '');
  readonly phone = signal(this.saved.phone ?? '');
  readonly address = signal(this.saved.address ?? '');
  readonly landmark = signal(this.saved.landmark ?? '');
  readonly people = signal('');
  readonly notes = signal('');

  readonly submitted = signal(false);
  readonly sentUrl = signal('');
  readonly copied = signal('');
  /** بيتحدث كل ما الصفحة تتفتح أو العميل يدوس إرسال */
  readonly nowMinutes = signal(cairoMinutesNow());

  readonly zone = computed(() => {
    for (const b of this.branches) {
      const z = b.zones.find((zone) => zone.id === this.zoneId());
      if (z) return { branch: b, zone: z };
    }
    return undefined;
  });

  /** الفرع اللي الطلب هيروحله */
  readonly branch = computed(() => {
    if (this.type() === 'delivery') return this.zone()?.branch;
    return this.branches.find((b) => b.branchId === this.pickupBranchId());
  });

  readonly isOpen = computed(() => {
    const b = this.branch();
    return b ? isBranchOpen(b, this.nowMinutes()) : true;
  });

  readonly payment = computed(
    () => this.payments.find((p) => p.id === this.paymentId()) ?? this.payments[0],
  );

  readonly fee = computed(() => {
    const z = this.zone();
    if (this.type() !== 'delivery' || !z) return undefined;
    return deliveryFee(z.branch, z.zone, this.cart.subtotal());
  });

  readonly totalLabel = computed(() => {
    const sub = this.cart.subtotal();
    const f = this.fee();
    return f ? formatMoney(sub + f.min, sub + f.max) : formatMoney(sub);
  });

  /** أصناف في السلة مش متاحة في الفرع المختار (زي الفطير والبيتزا في شيراتون) */
  readonly unavailableLines = computed(() => {
    const b = this.branch();
    if (!b) return [] as CartLine[];
    return this.cart.lines().filter((l) => b.unavailableCategoryIds.includes(l.categoryId));
  });

  readonly phoneValid = computed(() => normalizeEgyptPhone(this.phone()) !== null);

  readonly errors = computed(() => {
    const list: string[] = [];
    if (this.type() === 'delivery' && !this.zone()) list.push('اختار منطقة التوصيل');
    if (this.type() === 'pickup' && !this.branch()) list.push('اختار الفرع اللي هتستلم منه');
    if (this.name().trim().length < 2) list.push('اكتب اسمك');
    if (!this.phoneValid()) list.push('اكتب رقم موبايل صحيح (11 رقم يبدأ بـ 01)');
    if (this.type() === 'delivery' && this.address().trim().length < 6) {
      list.push('اكتب العنوان بالتفصيل');
    }
    if (this.unavailableLines().length) {
      list.push('شيل الأصناف اللي مش متاحة في الفرع ده');
    }
    return list;
  });

  imageFor(line: CartLine): string {
    return line.image || MenuService.DEFAULT_PRODUCT_IMAGE;
  }

  changeQty(line: CartLine, delta: number): void {
    this.cart.setQty(line.key, line.qty + delta);
  }

  async copy(text: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(text);
      this.copied.set(text);
      setTimeout(() => this.copied.set(''), 2000);
    } catch {
      // المتصفح مش سامح بالنسخ — الرقم ظاهر قدام العميل
    }
  }

  send(): void {
    this.submitted.set(true);
    this.nowMinutes.set(cairoMinutesNow());
    const branch = this.branch();
    if (this.errors().length || !branch || !this.cart.lines().length) return;

    const customer: CustomerDetails = {
      name: this.name(),
      phone: normalizeEgyptPhone(this.phone()) ?? this.phone(),
      zoneId: this.zoneId(),
      address: this.address(),
      landmark: this.landmark(),
      people: this.people(),
      notes: this.notes(),
    };

    const text = buildOrderMessage({
      branch,
      type: this.type(),
      zone: this.type() === 'delivery' ? this.zone()?.zone : undefined,
      lines: this.cart.lines(),
      customer,
      payment: this.payment(),
    });
    const url = whatsappUrl(branch.whatsappInternational, text);

    this.saveCustomer();
    this.sentUrl.set(url);
    const win = window.open(url, '_blank', 'noopener');
    if (!win) window.location.href = url;
  }

  finish(): void {
    this.cart.clear();
    this.sentUrl.set('');
    this.submitted.set(false);
    this.notes.set('');
    this.people.set('');
  }

  private saveCustomer(): void {
    const data: SavedCustomer = {
      type: this.type(),
      zoneId: this.zoneId(),
      pickupBranchId: this.pickupBranchId() || undefined,
      paymentId: this.paymentId(),
      name: this.name().trim(),
      phone: this.phone().trim(),
      address: this.address().trim(),
      landmark: this.landmark().trim(),
    };
    try {
      globalThis.localStorage?.setItem(CUSTOMER_KEY, JSON.stringify(data));
    } catch {
      // مش مشكلة لو مااتحفظش
    }
  }
}
