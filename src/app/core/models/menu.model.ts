export type MenuSectionType = 'main' | 'ready-to-cook';

export interface PriceVariant {
  label: string;
  price: number;
}

export interface AddonOption {
  id: string;
  name: string;
  price?: number;
}

export interface MenuCategory {
  id: string;
  name: string;
  nameEn: string;
  sectionType: MenuSectionType;
  description?: string;
  note?: string;
  icon: string;
  image?: string;
}

export interface MenuItem {
  id: string;
  categoryId: string;
  sectionType: MenuSectionType;
  name: string;
  description?: string;
  /** Optional product image path; falls back to Rosemary Kitchen logo when omitted */
  image?: string;
  /** Single fixed price in EGP (when item has no multiple size/weight variants) */
  price?: number;
  /** Multiple size/weight variants (e.g., ربع / نصف / كيلو or Ind / S / M / L) */
  variants?: PriceVariant[];
  /** Optional selectable choices or included sides */
  options?: string[];
  /** Optional add-ons with extra price */
  addons?: AddonOption[];
  /** Optional badge like 'مميز' or 'جاهز للطهي' */
  badge?: string;
  /** Price unit note (e.g., 'للفرد 350 جم', 'حسب الوزن') */
  priceNote?: string;
  isFeatured?: boolean;
}
