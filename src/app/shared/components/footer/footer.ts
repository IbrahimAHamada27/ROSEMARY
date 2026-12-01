import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BranchService } from '../../../core/services/branch.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class FooterComponent {
  private readonly branchService = inject(BranchService);
  readonly info = this.branchService.getRestaurantInfo();
  readonly currentYear = new Date().getFullYear();
}
