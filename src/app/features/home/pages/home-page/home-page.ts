import { Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval, startWith } from 'rxjs';
import { DealProduct, Product } from '../../../../shared/models/store.models';
import { CatalogData } from '../../../../shared/services/catalog-data';
import { StoreState } from '../../../../shared/services/store-state';

@Component({
  selector: 'app-home-page',
  standalone: false,
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {
  readonly catalog = inject(CatalogData);
  readonly store = inject(StoreState);
  readonly expandedSidebarGroups = signal<string[]>(['clothes']);
  readonly gridProducts = this.store.filteredGridProducts;
  readonly activeCategory = computed(() => this.store.selectedCategory());
  readonly spotlightProducts = computed(() => this.store.filteredCatalogProducts().slice(0, 3));
  readonly departmentCards = computed(() =>
    this.catalog.sidebarGroups.map((group) => ({
      id: group.id,
      title: group.title,
      icon: group.icon,
      alt: group.alt,
      filters: group.items,
      primaryFilter: group.items[0]?.filter ?? group.title,
    }))
  );
  readonly countdownTick = signal(0);

  constructor() {
    interval(1000)
      .pipe(startWith(0), takeUntilDestroyed())
      .subscribe(() => {
        this.countdownTick.update((value) => value + 1);
      });
  }

  toggleSidebarGroup(groupId: string): void {
    this.expandedSidebarGroups.update((ids) =>
      ids.includes(groupId) ? ids.filter((id) => id !== groupId) : [...ids, groupId]
    );
  }

  isSidebarGroupOpen(groupId: string): boolean {
    return this.expandedSidebarGroups().includes(groupId);
  }

  selectCategory(category: string): void {
    this.store.setCategory(category);
    this.store.closeSidebar();
  }

  getSectionProducts(productIds: string[]): Product[] {
    return this.catalog
      .getProducts(productIds)
      .filter((product) => this.store.searchQuery().trim() ? this.store.matchesActiveFilters(product) : true);
  }

  getProgressWidth(deal: DealProduct): string {
    const total = deal.available + deal.sold;
    return `${Math.round((deal.sold / total) * 100)}%`;
  }

  getCountdown(expiresAt: string) {
    this.countdownTick();
    return this.store.getCountdown(expiresAt);
  }

  showQuickView(product: Product): void {
    this.store.openQuickView(product);
  }

  toggleWishlist(productId: string): void {
    this.store.toggleWishlist(productId);
  }

  addToCart(productId: string): void {
    this.store.addToCart(productId);
  }

  isWishlisted(productId: string): boolean {
    return this.store.isWishlisted(productId);
  }

  clearFilters(): void {
    this.store.resetFilters();
  }

	openPanel(panel: 'cart' | 'wishlist' | 'account'): void {
		this.store.openPanel(panel);
	}

  stars(product: Product): number[] {
    return Array.from({ length: Math.floor(product.rating) }, (_, index) => index);
  }

  hasHalfStar(product: Product): boolean {
    return product.rating % 1 !== 0;
  }
}
