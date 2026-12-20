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
  /** صفحة تقييمات الفرع على جوجل ماب */
  reviewsUrl?: string;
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
  branches: Branch[];
  socials: SocialLink[];
}
