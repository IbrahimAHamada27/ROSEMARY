export interface Branch {
  id: 'sheraton' | 'obour' | 'obour-hayat';
  name: string;
  nameEn: string;
  phone: string;
  whatsappInternational: string;
  address: string;
  district: string;
  services: string[];
  coordinates?: {
    lat: number;
    lng: number;
  };
  mapsUrl: string;
  highlight: string;
}

export interface SocialLink {
  id: 'instagram' | 'tiktok' | 'facebook';
  name: string;
  handle: string;
  url: string;
}

export interface RestaurantInfo {
  name: string;
  nameAr: string;
  tagline: string;
  taglineEn: string;
  services: string[];
  cateringNote: string;
  charityNote: string;
  /** لينك تقييمات جوجل (يفضل لينك "اكتب تقييم" من Google Business Profile) */
  reviewsUrl: string;
  branches: Branch[];
  socials: SocialLink[];
}
