import { RestaurantInfo } from '../models/branch.model';

export const RESTAURANT_INFO: RestaurantInfo = {
  name: 'ROSEMARY',
  nameAr: 'مطعم روزماري',
  tagline: 'طعم زمان بنكهة روزماري',
  taglineEn: 'Taste of Heritage with a Rosemary Touch',
  services: ['Delivery', 'Takeaway'],
  cateringNote:
    'نوفر وجبات متكاملة للمصانع والشركات بمعايير عالية من الجودة والنظافة والتزام في المواعيد وتنوع في المنيو، كما نقدم خدمات كاترينج للأفراح والمناسبات بإدارة احترافية وطعم مميز.',
  charityNote:
    'نوفر جميع وجبات الإطعام الخيري بأسعار مميزة للكميات.',
  branches: [
    {
      id: 'sheraton',
      name: 'فرع شيراتون',
      nameEn: 'Sheraton Branch',
      phone: '01019338661',
      whatsappInternational: '201019338661',
      address: 'شيراتون — متاح لخدمات التوصيل والاستلام (Delivery & Takeaway)',
      district: 'شيراتون',
      services: ['Delivery', 'Takeaway'],
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sheraton+Cairo+Egypt',
      highlight: 'يخدم منطقة شيراتون والمناطق المجاورة بخدمات التوصيل والاستلام من الفرع.',
    },
    {
      id: 'obour',
      name: 'فرع العبور — جامع التيسير',
      nameEn: 'El Obour Branch',
      phone: '01116022063',
      whatsappInternational: '201116022063',
      address: 'مدينة العبور، الحي السادس، بجوار جامع التيسير، 11828',
      district: 'الحي السادس - العبور',
      services: ['Delivery', 'Takeaway'],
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
      services: ['Delivery', 'Takeaway'],
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Al+Hayat+Town+Mall+El+Obour+City+Egypt',
      highlight: 'فرعنا الجديد في مول الحياة تاون بالحي السادس — مدينة العبور لخدمة التوصيل والاستلام.',
    },
  ],
  socials: [
    {
      id: 'instagram',
      name: 'Instagram',
      handle: '@rosemary.ur.own.kitchen',
      url: 'https://www.instagram.com/rosemary.ur.own.kitchen',
    },
    {
      id: 'tiktok',
      name: 'TikTok',
      handle: '@rosemary_kitchen_',
      url: 'https://tiktok.com/@rosemary_kitchen_',
    },
    {
      id: 'facebook',
      name: 'Facebook',
      handle: 'Rosemary.Elobour',
      url: 'https://web.facebook.com/Rosemary.Elobour/',
    },
  ],
};
