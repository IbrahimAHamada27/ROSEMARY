import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BranchService } from '../../core/services/branch.service';

/**
 * صفحة "تواصل معنا" بتصميم شبه Linktree:
 * اللوجو، زرار المنيو، السوشيال ميديا، جوجل ماب والتقييمات، وبعدها باقي اللينكات.
 * الصفحة دي بتظهر من غير الهيدر والفوتر (شوف app.ts).
 */
@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class ContactComponent {
  private readonly branchService = inject(BranchService);

  readonly info = this.branchService.getRestaurantInfo();
  readonly branches = this.branchService.getBranches();
  readonly socials = this.branchService.getSocialLinks();
  readonly year = new Date().getFullYear();
}
