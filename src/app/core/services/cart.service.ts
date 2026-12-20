import { Injectable, computed, signal } from '@angular/core';
import { CartLine } from '../models/order.model';
import { cartLineKey, cartSubtotal } from '../utils/order.utils';

const STORAGE_KEY = 'rosemary-cart-v1';

function readStored(): CartLine[] {
  try {
    const raw = globalThis.localStorage?.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly linesSignal = signal<CartLine[]>(readStored());
  private readonly lastAddedSignal = signal<{ name: string; at: number } | null>(null);

  readonly lines = this.linesSignal.asReadonly();
  /** آخر صنف اتضاف (عشان شريط السلة يبين رسالة "اتضاف") */
  readonly lastAdded = this.lastAddedSignal.asReadonly();
  readonly count = computed(() => this.linesSignal().reduce((n, l) => n + l.qty, 0));
  readonly subtotal = computed(() => cartSubtotal(this.linesSignal()));

  add(line: Omit<CartLine, 'key'>): void {
    const key = cartLineKey(line);
    this.update((lines) => {
      const existing = lines.find((l) => l.key === key);
      if (existing) {
        return lines.map((l) => (l.key === key ? { ...l, qty: l.qty + line.qty } : l));
      }
      return [...lines, { ...line, key }];
    });
    this.lastAddedSignal.set({ name: line.name, at: Date.now() });
  }

  setQty(key: string, qty: number): void {
    if (qty <= 0) {
      this.remove(key);
      return;
    }
    this.update((lines) => lines.map((l) => (l.key === key ? { ...l, qty: Math.min(qty, 99) } : l)));
  }

  remove(key: string): void {
    this.update((lines) => lines.filter((l) => l.key !== key));
  }

  clear(): void {
    this.update(() => []);
  }

  private update(fn: (lines: CartLine[]) => CartLine[]): void {
    this.linesSignal.update(fn);
    try {
      globalThis.localStorage?.setItem(STORAGE_KEY, JSON.stringify(this.linesSignal()));
    } catch {
      // التخزين مش متاح (وضع التصفح الخفي مثلاً) — السلة تفضل شغالة في الصفحة
    }
  }
}
