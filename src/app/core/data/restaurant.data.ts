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
  branches: [
    {
      id: 'sheraton',
      name: 'فرع شيراتون',
      nameEn: 'Sheraton Branch',
      phone: '01019338661',
      whatsappInternational: '201019338661',
      address: '45 شارع 20، مساكن التعمير، شيراتون، مصر الجديدة',
      district: 'شيراتون',
      services: ['صالة', 'توصيل', 'استلام من الفرع'],
      coordinates: {
        lat: 30.1083502,
        lng: 31.3770072,
      },
      mapsUrl: 'https://maps.app.goo.gl/LkGSzbYUB5563gUYA',
      reviewsUrl:
        'https://www.google.com/maps/place/Rosemary/@30.1083502,31.3770072,17z/data=!4m8!3m7!1s0x145817006d723349:0x27f61b66ebe3080f!8m2!3d30.1083502!4d31.3770072!9m1!1b1!16s%2Fg%2F11lzwdlw9b',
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
        lat: 30.2074414,
        lng: 31.4699547,
      },
      mapsUrl: 'https://maps.google.com/?cid=5941298368817976502',
      reviewsUrl:
        'https://www.google.com/maps/place/Rosemary/@30.2074414,31.4699547,17z/data=!4m8!3m7!1s0x14581b5ba363a763:0x5273bb635a00d4b6!8m2!3d30.2074414!4d31.4699547!9m1!1b1!16s%2Fg%2F11jz1qlkp9',
      highlight: 'يخدم مدينة العبور والحي السادس والمناطق المحيطة بخدمات التوصيل والاستلام.',
    },
    {
      id: 'obour-hayat',
      name: 'فرع العبور — مول الحياة تاون',
      nameEn: 'El Obour - Al Hayat Town Mall',
      phone: '01044002348',
      whatsappInternational: '201044002348',
      address: 'مدينة العبور، الحي السادس، مول الحياة تاون',
      district: 'الحي السادس - مول الحياة تاون',
      services: ['صالة', 'توصيل', 'استلام من الفرع'],
      mapsUrl: 'https://maps.app.goo.gl/QZRdJHpzffA2MXsU8',
      reviewsUrl:
        'https://www.google.com/maps/place/Rosemary+Restaurant/@30.2082627,31.4592602,19z/data=!4m8!3m7!1s0x14581b0023cc9a9b:0x923610c0f0550348!8m2!3d30.2082615!4d31.4586165!9m1!1b1!16s%2Fg%2F11_10kbw5r',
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
