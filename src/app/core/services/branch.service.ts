import { Injectable } from '@angular/core';
import { RESTAURANT_INFO } from '../data/restaurant.data';
import { Branch, RestaurantInfo, SocialLink } from '../models/branch.model';

@Injectable({ providedIn: 'root' })
export class BranchService {
  getRestaurantInfo(): RestaurantInfo {
    return RESTAURANT_INFO;
  }

  getBranches(): Branch[] {
    return RESTAURANT_INFO.branches;
  }

  getBranchById(id: 'sheraton' | 'obour' | 'obour-hayat'): Branch | undefined {
    return RESTAURANT_INFO.branches.find((b) => b.id === id);
  }

  getSocialLinks(): SocialLink[] {
    return RESTAURANT_INFO.socials;
  }

  getDirectWhatsAppUrl(branch: Branch, message?: string): string {
    const text = message ?? `مرحباً مطعم ROSEMARY (${branch.name})، أود الاستفسار عن المنيو والطلب.`;
    return `https://wa.me/${branch.whatsappInternational}?text=${encodeURIComponent(text)}`;
  }
}
