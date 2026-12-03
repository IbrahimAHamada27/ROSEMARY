import { Injectable, computed, signal } from '@angular/core';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menu.data';
import { MenuCategory, MenuItem, MenuSectionType } from '../models/menu.model';

/**
 * MenuService abstracts menu data access.
 * Currently backed by local structured data (MENU_CATEGORIES & MENU_ITEMS).
 * Designed to swap seamlessly to Node.js HTTP / Supabase queries in future phases.
 */
@Injectable({ providedIn: 'root' })
export class MenuService {
  static readonly DEFAULT_PRODUCT_IMAGE = 'images/brand/full-logo-cream.webp';

  private readonly categoriesSignal = signal<MenuCategory[]>(MENU_CATEGORIES);
  private readonly itemsSignal = signal<MenuItem[]>(MENU_ITEMS);

  readonly categories = this.categoriesSignal.asReadonly();
  readonly items = this.itemsSignal.asReadonly();

  readonly mainCategories = computed(() =>
    this.categoriesSignal().filter((c) => c.sectionType === 'main')
  );

  readonly readyToCookCategories = computed(() =>
    this.categoriesSignal().filter((c) => c.sectionType === 'ready-to-cook')
  );

  readonly featuredItems = computed(() =>
    this.itemsSignal().filter((item) => item.isFeatured)
  );

  getCategoriesBySection(section: MenuSectionType): MenuCategory[] {
    return this.categoriesSignal().filter((c) => c.sectionType === section);
  }

  getCategoryById(id: string): MenuCategory | undefined {
    return this.categoriesSignal().find((c) => c.id === id);
  }

  getItemById(id: string): MenuItem | undefined {
    return this.itemsSignal().find((item) => item.id === id);
  }

  getItemsByCategory(categoryId: string): MenuItem[] {
    return this.itemsSignal().filter((item) => item.categoryId === categoryId);
  }

  getRelatedItems(item: MenuItem, limit = 4): MenuItem[] {
    return this.itemsSignal()
      .filter((other) => other.categoryId === item.categoryId && other.id !== item.id)
      .slice(0, limit);
  }

  getItemImage(item: MenuItem): string {
    return item.image || MenuService.DEFAULT_PRODUCT_IMAGE;
  }

  getDisplayPrice(item: MenuItem): { min: number; max?: number } {
    if (typeof item.price === 'number') {
      return { min: item.price };
    }
    if (item.variants && item.variants.length > 0) {
      const prices = item.variants.map((v) => v.price);
      const min = Math.min(...prices);
      const max = Math.max(...prices);
      return min === max ? { min } : { min, max };
    }
    return { min: 0 };
  }
}
