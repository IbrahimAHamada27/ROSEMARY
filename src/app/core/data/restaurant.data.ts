import { RestaurantInfo } from '../models/branch.model';

export const RESTAURANT_INFO: RestaurantInfo = {
  name: 'ROSEMARY',
  nameAr: 'مطعم روزماري',
  tagline: 'طعم زمان بنكهة روزماري',
  taglineEn: 'Taste of Heritage with a Rosemary Touch',
  services: ['صالة', 'توصيل', 'استلام من الفرع'],
  cateringNote:
    'نوفر وجبات متكاملة للمصانع والشركات بمعايير عالية من الجودة والنظافة والتزام في المواعيد وتنوع في المنيو، كما نقدم خدمات كاترينج للأفراح والمناسبات بإدارة احترافية وطعم مميز.',
  charityNote:
    'نوفر جميع وجبات الإطعام الخيري بأسعار مميزة للكميات.',
  // TODO: بدّل ده بلينك "اكتب تقييم" الرسمي من Google Business Profile (g.page/r/.../review)
  reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=%D9%85%D8%B7%D8%B9%D9%85+%D8%B1%D9%88%D8%B2%D9%85%D8%A7%D8%B1%D9%8A+%D8%A7%D9%84%D8%B9%D8%A8%D9%88%D8%B1',
  branches: [
    {
      id: 'sheraton',
      name: 'فرع شيراتون',
      nameEn: 'Sheraton Branch',
      phone: '01019338661',
      whatsappInternational: '201019338661',
      address: 'شيراتون — متاح صالة وتوصيل واستلام',
      district: 'شيراتون',
      services: ['صالة', 'توصيل', 'استلام من الفرع'],
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sheraton+Cairo+Egypt',
      highlight: 'يخدم منطقة شيراتون بصالة استقبال للضيوف وخدمات التوصيل والاستلام.',
    },
    {
      id: 'obour',
      name: 'فرع العبور — جامع التيسير',
      nameEn: 'El Obour Branch',
      phone: '01116022063',
      whatsappInternational: '201116022063',
      address: 'مدينة العبور، الحي السادس، بجوار جامع التيسير، 11828',
      district: 'الحي السادس - العبور',
      services: ['توصيل', 'استلام من الفرع'],
      coordinates: {
        lat: 30.245955661612,
        lng: 31.473456043575,
      },
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=30.245955661612,31.473456043575',
      highlight: 'يخدم مدينة العبور والحي السادس والمناطق المحيطة بخدمات التوصيل والاستلام.',
    },
    {
      id: 'obour-hayat',
      name: 'فرع العبور — مول الحياة تاون',
      nameEn: 'El Obour - Al Hayat Town Mall',
      phone: '01116022063',
      whatsappInternational: '201116022063',
      address: 'مدينة العبور، الحي السادس، مول الحياة تاون',
      district: 'الحي السادس - مول الحياة تاون',
      services: ['صالة', 'توصيل', 'استلام من الفرع'],
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Al+Hayat+Town+Mall+El+Obour+City+Egypt',
      highlight: 'فرعنا الجديد في مول الحياة تاون بالحي السادس — مدينة العبور بصالة استقبال وخدمات التوصيل والاستلام.',
    },
  ],
  socials: [
    {
      id: 'instagram',
      name: 'انستجرام',
      handle: '@rosemary.ur.own.kitchen',
      url: 'https://www.instagram.com/rosemary.ur.own.kitchen',
    },
    {
      id: 'tiktok',
      name: 'تيك توك',
      handle: '@rosemary_kitchen_',
      url: 'https://tiktok.com/@rosemary_kitchen_',
    },
    {
      id: 'facebook',
      name: 'فيسبوك',
      handle: 'Rosemary.Elobour',
      url: 'https://web.facebook.com/Rosemary.Elobour/',
    },
  ],
};
