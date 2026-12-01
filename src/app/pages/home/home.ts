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
    { id: 'meals', title: 'وجبات متكاملة', sub: 'مع 2 من الأصناف الجانبية من اختيارك', section: 'main' },
    { id: 'trays', title: 'صواني الفرن', sub: 'بشاميل • نجرسكو • رقاق • جراتان', section: 'main' },
    { id: 'mahashi', title: 'محاشي وطلبات عائلية', sub: 'ورق عنب بالكوارع والفلتو والعكاوي', section: 'main' },
    { id: 'fattah', title: 'فتة روزماري', sub: 'فتة كوارع • فتة لحمة • فتة شاورما', section: 'main' },
    { id: 'rtc-chicken', title: 'منيو جاهز للطهي', sub: 'فراخ • لحوم فروزن • محاشي • تسويات', section: 'ready-to-cook' },
  ];

  readonly galleryPhotos = [
    { src: 'images/brand/table-setting.png', alt: 'تجهيز المائدة بشعار روزماري', caption: 'ضيافة روزماري' },
    { src: 'images/brand/apron-menu.png', alt: 'قائمة الطعام ومريلة الشيف الزيتونية', caption: 'تصميم الهوية والمنيو' },
    { src: 'images/brand/delivery-bag.png', alt: 'حقيبة التوصيل الورقية بشعار روزماري', caption: 'تغليف الطلبات (Delivery & Takeaway)' },
    { src: 'images/brand/packaging-box.png', alt: 'عبوة التغليف بلون التيراكوتا', caption: 'تغليف خاص يحفظ الحرارة' },
    { src: 'images/brand/wrap-sandwich.png', alt: 'تغليف الساندوتشات بورق روزماري', caption: 'تقديم طازج يومياً' },
    { src: 'images/brand/chef-uniform.png', alt: 'زي الطهاة الرسمي بشعار روزماري', caption: 'فريق مطبخ روزماري' },
  ];

  getWhatsAppUrl(branchId: 'sheraton' | 'obour'): string {
    const branch = this.branchService.getBranchById(branchId)!;
    return this.branchService.getDirectWhatsAppUrl(branch);
  }
}
