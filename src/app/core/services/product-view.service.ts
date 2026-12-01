import { Injectable, signal } from '@angular/core';
import { MenuItem } from '../models/menu.model';

/**
 * UI state service for product quick-view modal.
 * Menu is currently display-only (orders are placed via direct call or WhatsApp).
 */
@Injectable({ providedIn: 'root' })
export class ProductViewService {
  private readonly activeItemSignal = signal<MenuItem | null>(null);
  readonly activeProductModal = this.activeItemSignal.asReadonly();

  openProductModal(item: MenuItem): void {
    this.activeItemSignal.set(item);
  }

  closeProductModal(): void {
    this.activeItemSignal.set(null);
  }
}
