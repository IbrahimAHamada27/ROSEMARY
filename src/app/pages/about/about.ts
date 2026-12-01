import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BranchService } from '../../core/services/branch.service';
import { OrnamentDividerComponent } from '../../shared/components/ornament-divider/ornament-divider';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink, OrnamentDividerComponent],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class AboutComponent {
  private readonly branchService = inject(BranchService);
  readonly info = this.branchService.getRestaurantInfo();
}
