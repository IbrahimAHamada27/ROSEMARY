import {
  CartLine,
  CustomerDetails,
  DeliveryZone,
  OrderType,
  OrderingBranch,
  PaymentMethod,
} from '../models/order.model';

export function lineUnitPrice(line: CartLine): number {
  return line.basePrice + line.addons.reduce((sum, a) => sum + a.price, 0);
}

export function lineTotal(line: CartLine): number {
  return lineUnitPrice(line) * line.qty;
}

export function cartSubtotal(lines: CartLine[]): number {
  return lines.reduce((sum, l) => sum + lineTotal(l), 0);
}

/** نفس الصنف بنفس الحجم والاختيارات والإضافات والملاحظة = نفس السطر. */
export function cartLineKey(line: Omit<CartLine, 'key' | 'qty'>): string {
  return [
    line.itemId,
    line.variantLabel ?? '',
    [...line.options].sort().join('+'),
    line.addons.map((a) => a.name).sort().join('+'),
    line.note.trim(),
  ].join('|');
}

/** الساعة دلوقتي بتوقيت القاهرة بالدقايق من نص الليل. */
export function cairoMinutesNow(now: Date = new Date()): number {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Cairo',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 0);
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
  return hour * 60 + minute;
}

export function isBranchOpen(branch: OrderingBranch, minutes: number): boolean {
  const { open, close } = branch.hours;
  if (minutes >= open && minutes < close) return true;
  // مواعيد بتعدي نص الليل (زي 12 الضهر لـ 2 بالليل)
  return close > 1440 && minutes < close - 1440;
}

export interface DeliveryFee {
  min: number;
  max: number;
  free: boolean;
}

export function deliveryFee(
  branch: OrderingBranch,
  zone: DeliveryZone | undefined,
  subtotal: number,
): DeliveryFee {
  if (!zone) return { min: 0, max: 0, free: false };
  if (branch.freeDeliveryOver !== undefined && subtotal >= branch.freeDeliveryOver) {
    return { min: 0, max: 0, free: true };
  }
  return { min: zone.fee, max: zone.feeMax ?? zone.fee, free: false };
}

export function formatMoney(min: number, max = min): string {
  return min === max ? `${min} ج.م` : `${min}–${max} ج.م`;
}

export interface OrderSummary {
  branch: OrderingBranch;
  type: OrderType;
  zone?: DeliveryZone;
  lines: CartLine[];
  customer: CustomerDetails;
  payment: PaymentMethod;
  /** ميعاد الحجز لو العميل اختار ميعاد تاني (نص جاهز للعرض) */
  scheduledFor?: string;
}

/** نص رسالة الواتساب اللي بتوصل للفرع — مقسمة أقسام واضحة عشان الكاشير يقراها بسرعة. */
export function buildOrderMessage(order: OrderSummary): string {
  const { branch, type, zone, lines, customer, payment, scheduledFor } = order;
  const subtotal = cartSubtotal(lines);
  const fee = type === 'delivery' ? deliveryFee(branch, zone, subtotal) : undefined;
  const rule = '━━━━━━━━━━━━━━';
  const section = (title: string) => ['', `*${title}*`, rule];

  const out: string[] = [];
  out.push('🌿 *روزماري | طلب جديد من الموقع*');
  out.push(rule);
  out.push(`📍 *الفرع:* ${branch.label}`);
  out.push(`${type === 'delivery' ? '🛵' : '🏪'} *نوع الطلب:* ${type === 'delivery' ? 'توصيل' : 'استلام من الفرع'}`);
  out.push(`🕒 *الميعاد:* ${scheduledFor ? `حجز — ${scheduledFor}` : 'في أقرب وقت'}`);

  out.push(...section(`🧾 الأصناف (${lines.reduce((n, l) => n + l.qty, 0)})`));
  lines.forEach((line, i) => {
    if (i > 0) out.push('');
    const size = line.variantLabel ? ` — ${line.variantLabel}` : '';
    out.push(`*${i + 1}. ${line.name}*${size}`);
    out.push(`   ${line.qty} × ${lineUnitPrice(line)} = *${formatMoney(lineTotal(line))}*`);
    if (line.options.length) out.push(`   ▫️ الاختيار: ${line.options.join('، ')}`);
    if (line.addons.length) {
      out.push(`   ▫️ إضافات: ${line.addons.map((a) => `${a.name} (+${a.price})`).join('، ')}`);
    }
    if (line.note.trim()) out.push(`   ▫️ ملاحظة: ${line.note.trim()}`);
  });

  out.push(...section('💰 الحساب'));
  out.push(`الأصناف: ${formatMoney(subtotal)}`);
  if (fee && zone) {
    if (fee.free) {
      out.push(`التوصيل (${zone.name}): مجاني`);
    } else {
      const confirm = fee.min !== fee.max ? ' — يتأكد مع الفرع' : '';
      out.push(`التوصيل (${zone.name}): ${formatMoney(fee.min, fee.max)}${confirm}`);
    }
    out.push(`✅ *الإجمالي: ${formatMoney(subtotal + fee.min, subtotal + fee.max)}*`);
  } else {
    out.push(`✅ *الإجمالي: ${formatMoney(subtotal)}*`);
  }

  out.push(...section('👤 بيانات العميل'));
  out.push(`الاسم: ${customer.name.trim()}`);
  out.push(`الموبايل: ${customer.phone.trim()}`);
  if (type === 'delivery') {
    if (zone) out.push(`المنطقة: ${zone.name}`);
    out.push(`العنوان: ${customer.address.trim()}`);
    if (customer.landmark.trim()) out.push(`علامة مميزة: ${customer.landmark.trim()}`);
  }
  if (customer.people.trim()) out.push(`عدد الأفراد: ${customer.people.trim()}`);

  out.push(...section('💳 الدفع'));
  out.push(payment.name);
  if (payment.account) {
    out.push(`رقم التحويل: ${payment.account}`);
    out.push('هبعت صورة التحويل في المحادثة دي.');
  }

  if (customer.notes.trim()) {
    out.push(...section('📝 ملاحظات'));
    out.push(customer.notes.trim());
  }

  return out.join('\n');
}

export function whatsappUrl(international: string, text: string): string {
  return `https://wa.me/${international}?text=${encodeURIComponent(text)}`;
}

/** تاريخ النهارده بتوقيت القاهرة بصيغة yyyy-mm-dd (لحقل التاريخ). */
export function cairoToday(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo' }).format(now);
}

/** "2026-12-24" + "15:30" → "الخميس 24/12 الساعة 3:30 م" */
export function formatSchedule(date: string, time: string): string {
  const [y, mo, d] = date.split('-').map(Number);
  const [h, mi] = time.split(':').map(Number);
  const day = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { weekday: 'long', timeZone: 'UTC' }).format(
    new Date(Date.UTC(y, mo - 1, d)),
  );
  const h12 = h % 12 || 12;
  const period = h < 12 ? 'ص' : 'م';
  return `${day} ${d}/${mo} الساعة ${h12}:${String(mi).padStart(2, '0')} ${period}`;
}

/** موبايل مصري: 010 / 011 / 012 / 015 + 8 أرقام. بيقبل أرقام عربي. */
export function normalizeEgyptPhone(raw: string): string | null {
  const western = raw
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .replace(/[\s\-()]/g, '')
    .replace(/^\+?20(?=1)/, '0')
    .replace(/^0020(?=1)/, '0');
  return /^01[0125]\d{8}$/.test(western) ? western : null;
}
