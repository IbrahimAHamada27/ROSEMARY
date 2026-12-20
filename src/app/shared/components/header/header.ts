import { Component, HostListener, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { BranchService } from '../../../core/services/branch.service';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class HeaderComponent {
  private readonly branchService = inject(BranchService);

  readonly cart = inject(CartService);
  readonly info = this.branchService.getRestaurantInfo();
  readonly isScrolled = signal(false);
  readonly mobileMenuOpen = signal(false);
  readonly callMenuOpen = signal(false);

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.isScrolled.set(window.scrollY > 36);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.mobileMenuOpen.set(false);
    this.callMenuOpen.set(false);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((v) => !v);
    this.callMenuOpen.set(false);
  }

  toggleCallMenu(): void {
    this.callMenuOpen.update((v) => !v);
  }

  closeAllMenus(): void {
    this.mobileMenuOpen.set(false);
    this.callMenuOpen.set(false);
  }
}
