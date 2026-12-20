import { Branch } from './branch.model';

/** الفروع اللي بتستقبل أوردرات من الموقع. */
export type OrderBranchId = Extract<Branch['id'], 'sheraton' | 'obour-hayat'>;

export interface DeliveryZone {
  id: string;
  name: string;
  /** سعر التوصيل بالجنيه */
  fee: number;
  /** لو سعر التوصيل مدى (زي 200–250) ده أعلى رقم، والفرع بيأكد السعر مع العميل */
  feeMax?: number;
}

export interface OrderingBranch {
  branchId: OrderBranchId;
  /** اسم الفرع زي ما بيظهر للعميل في صفحة الطلب */
  label: string;
  /** رقم الواتساب اللي الطلب بيتبعت عليه (بالصيغة الدولية من غير +) */
  whatsappInternational: string;
  phone: string;
  /** مواعيد العمل بتوقيت القاهرة، بالدقايق من نص الليل. close ممكن يعدي 1440 لو الفرع بيقفل بعد نص الليل */
  hours: { open: number; close: number };
  hoursLabel: string;
  zones: DeliveryZone[];
  /** أقسام المنيو اللي مش متاحة في الفرع ده */
  unavailableCategoryIds: string[];
  unavailableNote?: string;
  prepTime: string;
  deliveryTime: string;
  /** أقل إجمالي أصناف للتوصيل المجاني (لو مفيش، مفيش توصيل مجاني) */
  freeDeliveryOver?: number;
}

export type PaymentMethodId = 'cash' | 'card' | 'instapay' | 'vodafone-cash';

export interface PaymentMethod {
  id: PaymentMethodId;
  name: string;
  /** رقم التحويل (إنستاباي / فودافون كاش) */
  account?: string;
  hint: string;
  /** متاحة في الاستلام من الفرع بس (زي الفيزا — الطيار مش معاه ماكينة) */
  pickupOnly?: boolean;
}

export interface CartAddon {
  name: string;
  price: number;
}

export interface CartLine {
  /** مفتاح مميز للصنف بنفس الاختيارات، عشان نفس الصنف بنفس الاختيارات يتجمع في سطر واحد */
  key: string;
  itemId: string;
  categoryId: string;
  name: string;
  image?: string;
  variantLabel?: string;
  /** سعر الصنف من غير الإضافات */
  basePrice: number;
  options: string[];
  addons: CartAddon[];
  note: string;
  qty: number;
}

export type OrderType = 'delivery' | 'pickup';

export interface CustomerDetails {
  name: string;
  phone: string;
  zoneId: string;
  address: string;
  landmark: string;
  people: string;
  notes: string;
}
