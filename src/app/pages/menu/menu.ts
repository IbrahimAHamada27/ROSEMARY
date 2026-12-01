import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { MenuSectionType } from '../../core/models/menu.model';
import { MenuService } from '../../core/services/menu.service';
import { ProductCardComponent } from '../../shared/components/product-card/product-card';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [FormsModule, ProductCardComponent],
  templateUrl: './menu.html',
  styleUrl: './menu.scss',
})
export class MenuComponent implements OnInit {
  private readonly menuService = inject(MenuService);
  private readonly route = inject(ActivatedRoute);

  readonly activeSection = signal<MenuSectionType>('main');
  readonly activeCategoryId = signal<string>('all');
  readonly searchQuery = signal<string>('');

  readonly categories = computed(() =>
    this.menuService.getCategoriesBySection(this.activeSection())
  );

  readonly filteredGroups = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const selectedCat = this.activeCategoryId();
    const cats = this.categories();

    return cats
      .filter((c) => selectedCat === 'all' || c.id === selectedCat)
      .map((cat) => {
        const items = this.menuService
          .getItemsByCategory(cat.id)
          .filter((item) => {
            if (!query) return true;
            return (
              item.name.toLowerCase().includes(query) ||
              (item.description?.toLowerCase().includes(query) ?? false) ||
              cat.name.toLowerCase().includes(query)
            );
          });
        return { category: cat, items };
      })
      .filter((group) => group.items.length > 0);
  });

  readonly totalVisibleItems = computed(() =>
    this.filteredGroups().reduce((sum, g) => sum + g.items.length, 0)
  );

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      const section = params.get('section');
      const category = params.get('category');

      if (section === 'ready-to-cook' || section === 'main') {
        this.activeSection.set(section);
      }
      if (category) {
        const found = this.menuService.getCategoryById(category);
        if (found) {
          this.activeSection.set(found.sectionType);
          this.activeCategoryId.set(found.id);
        }
      }
    });
  }

  setSection(section: MenuSectionType): void {
    this.activeSection.set(section);
    this.activeCategoryId.set('all');
  }

  selectCategory(catId: string): void {
    this.activeCategoryId.set(catId);
  }

  getCategoryCount(catId: string): number {
    return this.menuService.getItemsByCategory(catId).length;
  }
}
