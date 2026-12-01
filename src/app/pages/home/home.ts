import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BranchService } from '../../core/services/branch.service';
import { MenuService } from '../../core/services/menu.service';
import { ProductCardComponent } from '../../shared/components/product-card/product-card';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, ProductCardComponent],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomeComponent {
  private readonly menuService = inject(MenuService);
  private readonly branchService = inject(BranchService);

  readonly info = this.branchService.getRestaurantInfo();
  readonly featuredItems = this.menuService.featuredItems().slice(0, 8);
  readonly highlightCategories = [
    { id: 'grills', title: 'مشويات روزماري', sub: 'كفتة حاتي • طرب • شيش طاووق • تكا', section: 'main' },
    { id: 'meals', title: 'وجبات روزماري', sub: 'مع 2 من الأصناف الجانبية من اختيارك', section: 'main' },
    { id: 'trays', title: 'صواني روزماري', sub: 'بشاميل • نجرسكو • رقاق • جراتان', section: 'main' },
    { id: 'tagines', title: 'طواجن روزماري', sub: 'ورق عنب بالفلتو والكوارع والعكاوي والموزة', section: 'main' },
    { id: 'fattah', title: 'فتة روزماري', sub: 'فتة كوارع • فتة لحمة • فتة روزماري', section: 'main' },
    { id: 'rtc-chicken', title: 'منيو جاهز للطهي', sub: 'فراخ • لحوم فروزن • محاشي • تسويات', section: 'ready-to-cook' },
  ];

  readonly galleryPhotos = [
    { src: 'images/brand/table-setting.png', alt: 'تجهيز المائدة بشعار روزماري', caption: 'ضيافة روزماري' },
    { src: 'images/brand/delivery-bag.png', alt: 'حقيبة التوصيل الورقية بشعار روزماري', caption: 'حقائب التوصيل (Delivery & Takeaway)' },
    { src: 'images/brand/packaging-box.png', alt: 'عبوة التغليف بلون التيراكوتا', caption: 'عبوات تحفظ الحرارة' },
    { src: 'images/brand/wrap-sandwich.png', alt: 'ورق التغليف المطبوع بشعار روزماري', caption: 'ورق التغليف المطبوع' },
  ];

  getWhatsAppUrl(branchId: 'sheraton' | 'obour' | 'obour-hayat'): string {
    const branch = this.branchService.getBranchById(branchId)!;
    return this.branchService.getDirectWhatsAppUrl(branch);
  }
}
