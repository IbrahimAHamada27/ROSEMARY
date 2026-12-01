import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BranchService } from '../../core/services/branch.service';
import { OrnamentDividerComponent } from '../../shared/components/ornament-divider/ornament-divider';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, OrnamentDividerComponent],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class ContactComponent {
  private readonly branchService = inject(BranchService);

  readonly info = this.branchService.getRestaurantInfo();
  readonly branches = this.branchService.getBranches();
  readonly socials = this.branchService.getSocialLinks();

  readonly name = signal('');
  readonly phone = signal('');
  readonly selectedBranchId = signal<'sheraton' | 'obour'>('obour');
  readonly inquiryType = signal('طلب وجبة / دليفري');
  readonly message = signal('');
  readonly submitted = signal(false);

  submitInquiry(): void {
    const branch = this.branchService.getBranchById(this.selectedBranchId())!;
    const text = [
      `مرحباً Rosemary Kitchen (${branch.name})`,
      `الاسم: ${this.name() || 'عميل'}`,
      `الهاتف: ${this.phone() || 'غير محدد'}`,
      `نوع الاستفسار: ${this.inquiryType()}`,
      `التفاصيل: ${this.message() || '-'}`,
    ].join('\n');

    this.submitted.set(true);
    window.open(this.branchService.getDirectWhatsAppUrl(branch, text), '_blank', 'noopener,noreferrer');
  }
}
