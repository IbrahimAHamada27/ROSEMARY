import { ORDERING_BRANCHES, PAYMENT_METHODS } from '../data/ordering.data';
import { CartLine } from '../models/order.model';
import {
  buildOrderMessage,
  cairoMinutesNow,
  cartSubtotal,
  deliveryFee,
  isBranchOpen,
  formatSchedule,
  normalizeEgyptPhone,
} from './order.utils';

const sheraton = ORDERING_BRANCHES.find((b) => b.branchId === 'sheraton')!;
const obour = ORDERING_BRANCHES.find((b) => b.branchId === 'obour-hayat')!;

const line = (over: Partial<CartLine> = {}): CartLine => ({
  key: 'k',
  itemId: 'x',
  categoryId: 'grills',
  name: 'كفتة',
  basePrice: 100,
  options: [],
  addons: [],
  note: '',
  qty: 2,
  ...over,
});

describe('order utils', () => {
  it('sums lines with addons', () => {
    expect(cartSubtotal([line({ addons: [{ name: 'موتزريلا', price: 40 }] }), line({ qty: 1 })])).toBe(380);
  });

  it('checks branch hours in Cairo time, including after midnight', () => {
    expect(isBranchOpen(sheraton, 9 * 60 + 59)).toBe(false);
    expect(isBranchOpen(sheraton, 10 * 60)).toBe(true);
    expect(isBranchOpen(sheraton, 23 * 60 + 59)).toBe(true);
    expect(isBranchOpen(obour, 60)).toBe(true); // 1 بالليل
    expect(isBranchOpen(obour, 2 * 60)).toBe(false);
    expect(isBranchOpen(obour, 11 * 60)).toBe(false);
    expect(cairoMinutesNow(new Date('2026-12-20T08:30:00Z'))).toBe(10 * 60 + 30);
  });

  it('every delivery zone belongs to one branch only', () => {
    const ids = ORDERING_BRANCHES.flatMap((b) => b.zones.map((z) => z.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('computes delivery fee ranges', () => {
    const shorouk = obour.zones.find((z) => z.id === 'shorouk')!;
    expect(deliveryFee(obour, shorouk, 500)).toEqual({ min: 200, max: 250, free: false });
    const heliopolis = sheraton.zones.find((z) => z.id === 'heliopolis')!;
    expect(deliveryFee(sheraton, heliopolis, 500)).toEqual({ min: 70, max: 70, free: false });
  });

  it('normalizes Egyptian mobile numbers', () => {
    expect(normalizeEgyptPhone('٠١٠١٩٣٣٨٦٦١')).toBe('01019338661');
    expect(normalizeEgyptPhone('+20 101 933 8661')).toBe('01019338661');
    expect(normalizeEgyptPhone('0101933866')).toBeNull();
    expect(normalizeEgyptPhone('01319338661')).toBeNull();
  });

  it('builds a readable WhatsApp order message', () => {
    const text = buildOrderMessage({
      branch: sheraton,
      type: 'delivery',
      zone: sheraton.zones.find((z) => z.id === 'heliopolis'),
      lines: [line({ variantLabel: 'كيلو', note: 'من غير بصل' })],
      customer: {
        name: 'أحمد',
        phone: '01000000000',
        zoneId: 'heliopolis',
        address: 'شارع 20',
        landmark: '',
        people: '4',
        notes: '',
      },
      payment: PAYMENT_METHODS.find((p) => p.id === 'instapay')!,
    });
    expect(text).toContain('*الفرع:* فرع شيراتون');
    expect(text).toContain('*1. كفتة* — كيلو');
    expect(text).toContain('2 × 100 = *200 ج.م*');
    expect(text).toContain('ملاحظة: من غير بصل');
    expect(text).toContain('التوصيل (مصر الجديدة): 70 ج.م');
    expect(text).toContain('*الإجمالي: 270 ج.م*');
    expect(text).toContain('عدد الأفراد: 4');
    expect(text).toContain('رقم التحويل: 01001511442');
    expect(text).toContain('*الميعاد:* في أقرب وقت');
    expect(text).not.toContain('ملاحظات*');
  });

  it('formats a scheduled order time', () => {
    expect(formatSchedule('2026-12-24', '15:30')).toBe('الخميس 24/12 الساعة 3:30 م');
    expect(formatSchedule('2026-12-25', '00:15')).toBe('الجمعة 25/12 الساعة 12:15 ص');
  });

  it('sends Obour orders to the Al Hayat Town WhatsApp', () => {
    expect(obour.whatsappInternational).toBe('201044002348');
    expect(ORDERING_BRANCHES.every((b) => b.freeDeliveryOver === undefined)).toBe(true);
  });

  it('only offers card payment for pickup', () => {
    expect(PAYMENT_METHODS.find((p) => p.id === 'card')?.pickupOnly).toBe(true);
  });
});
