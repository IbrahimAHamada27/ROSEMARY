import { OrderingBranch, PaymentMethod } from '../models/order.model';

/**
 * إعدادات الطلب أونلاين لكل فرع: المناطق وأسعار التوصيل والمواعيد ورقم الواتساب اللي الطلب بيروحله.
 * أي تعديل في الأسعار أو المناطق بيتعمل هنا بس.
 */
export const ORDERING_BRANCHES: OrderingBranch[] = [
  {
    branchId: 'sheraton',
    label: 'فرع شيراتون',
    whatsappInternational: '201019338661',
    phone: '01019338661',
    hours: { open: 10 * 60, close: 24 * 60 },
    hoursLabel: 'من 10 الصبح لحد 12 بالليل',
    zones: [
      { id: 'sheraton', name: 'شيراتون', fee: 30 },
      { id: 'nozha', name: 'النزهة', fee: 60 },
      { id: 'hegaz', name: 'الحجاز', fee: 60 },
      { id: 'heliopolis', name: 'مصر الجديدة', fee: 70 },
      { id: 'gesr-el-suez', name: 'جسر السويس', fee: 70 },
      { id: 'nasr-city', name: 'مدينة نصر', fee: 80 },
      { id: 'hadayek-el-qobba', name: 'حدائق القبة', fee: 80 },
      { id: 'hadayek-el-zaitoun', name: 'حدائق الزيتون', fee: 80 },
      { id: 'helmeya', name: 'الحلمية', fee: 80 },
      { id: 'mokattam', name: 'المقطم', fee: 200 },
      { id: 'rehab', name: 'الرحاب', fee: 220 },
      { id: 'tagamoa', name: 'التجمع', fee: 220 },
    ],
    unavailableCategoryIds: ['feteer-sharqi', 'feteer-sweet', 'pizza-sharqi', 'pizza-italian'],
    unavailableNote: 'الفطير والبيتزا مش متوفرين في فرع شيراتون، متاحين من فرع العبور بس.',
    prepTime: 'التجهيز من 30 دقيقة لحد 5 ساعات حسب الأوردر',
    deliveryTime: 'التوصيل من 15 دقيقة لساعة ونص',
  },
  {
    branchId: 'obour-hayat',
    label: 'فرع العبور — مول الحياة تاون',
    whatsappInternational: '201044002348',
    phone: '01044002348',
    hours: { open: 12 * 60, close: 26 * 60 },
    hoursLabel: 'من 12 الضهر لحد 2 بالليل',
    zones: [
      { id: 'obour-1', name: 'العبور — الحي الأول', fee: 30 },
      { id: 'obour-2', name: 'العبور — الحي الثاني', fee: 30 },
      { id: 'obour-3', name: 'العبور — الحي الثالث', fee: 30 },
      { id: 'obour-4', name: 'العبور — الحي الرابع', fee: 30 },
      { id: 'obour-5', name: 'العبور — الحي الخامس', fee: 30 },
      { id: 'obour-6', name: 'العبور — الحي السادس', fee: 30 },
      { id: 'obour-7', name: 'العبور — الحي السابع', fee: 30 },
      { id: 'obour-golf', name: 'العبور — الجولف', fee: 50 },
      { id: 'obour-8', name: 'العبور — الحي الثامن', fee: 60 },
      { id: 'obour-orabi', name: 'العبور — عرابي', fee: 80 },
      { id: 'new-obour', name: 'العبور الجديدة', fee: 80 },
      { id: 'shorouk', name: 'الشروق', fee: 200, feeMax: 250 },
      { id: 'madinaty', name: 'مدينتي', fee: 200, feeMax: 250 },
      { id: 'mostakbal', name: 'مدينة المستقبل', fee: 200, feeMax: 250 },
    ],
    unavailableCategoryIds: [],
    prepTime: 'التجهيز من نص ساعة لساعتين حسب الأوردر',
    deliveryTime: 'وقت التوصيل حسب المنطقة',
  },
];

/** بيانات الدفع موحدة لكل الفروع. */
export const PAYMENT_METHODS: PaymentMethod[] = [
  { id: 'cash', name: 'كاش', hint: 'ادفع كاش للطيار أو في الفرع.' },
  {
    id: 'card',
    name: 'فيزا في الفرع',
    hint: 'الدفع بالفيزا متاح في الاستلام من الفرع بس.',
    pickupOnly: true,
  },
  {
    id: 'instapay',
    name: 'إنستاباي',
    account: '01001511442',
    hint: 'حوّل على الرقم وابعت صورة التحويل في نفس محادثة الواتساب.',
  },
  {
    id: 'vodafone-cash',
    name: 'فودافون كاش',
    account: '01003020332',
    hint: 'حوّل على الرقم وابعت صورة التحويل في نفس محادثة الواتساب.',
  },
];
