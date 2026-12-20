import { Component, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { BranchService } from '../../core/services/branch.service';
import { Branch } from '../../core/models/branch.model';
import { ORDERING_BRANCHES } from '../../core/data/ordering.data';
import { OrnamentDividerComponent } from '../../shared/components/ornament-divider/ornament-divider';

@Component({
  selector: 'app-branches',
  standalone: true,
  imports: [OrnamentDividerComponent],
  templateUrl: './branches.html',
  styleUrl: './branches.scss',
})
export class BranchesComponent {
  private readonly branchService = inject(BranchService);
  private readonly sanitizer = inject(DomSanitizer);

  readonly branches = this.branchService.getBranches();
  readonly obourMapEmbedUrl: SafeResourceUrl =
    this.sanitizer.bypassSecurityTrustResourceUrl(
      'https://maps.google.com/maps?q=30.245955661612,31.473456043575&z=16&output=embed'
    );

  hoursFor(branch: Branch): string | undefined {
    return ORDERING_BRANCHES.find((b) => b.branchId === branch.id)?.hoursLabel;
  }

  getWhatsApp(branch: Branch): string {
    return this.branchService.getDirectWhatsAppUrl(branch);
  }
}
