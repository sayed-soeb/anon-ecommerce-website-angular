import { Component, computed, inject, signal } from '@angular/core';
import { CatalogData } from '../../shared/services/catalog-data';
import { AccountProfile, Product } from '../../shared/models/store.models';
import { StoreState } from '../../shared/services/store-state';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  readonly catalog = inject(CatalogData);
  readonly store = inject(StoreState);
  readonly expandedMobileGroups = signal<string[]>(['electronics']);
  readonly isSearchDropdownOpen = signal(false);
  readonly isSearchDropdownVisible = computed(
    () => this.isSearchDropdownOpen() && (!!this.store.searchQuery().trim() || this.store.savedSearches().length > 0)
  );
  readonly accountSummary = computed(() => this.store.accountProfile());
  readonly recommendations = computed(() =>
    this.catalog.productGrid
      .filter((product) => !this.store.isWishlisted(product.id))
      .slice(0, 3)
  );
  accountForm: AccountProfile = { ...this.store.accountProfile() };

  get searchTerm(): string {
    return this.store.searchQuery();
  }

  set searchTerm(value: string) {
    this.store.setSearchQuery(value);
  }

  toggleMobileGroup(groupId: string): void {
    this.expandedMobileGroups.update((ids) =>
      ids.includes(groupId) ? ids.filter((id) => id !== groupId) : [...ids, groupId]
    );
  }

  isMobileGroupOpen(groupId: string): boolean {
    return this.expandedMobileGroups().includes(groupId);
  }

  focusSearch(): void {
    this.store.closePanel();
    this.isSearchDropdownOpen.set(true);
    const searchField = document.querySelector<HTMLInputElement>('.search-field');
    searchField?.focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  submitSearch(): void {
    this.store.commitSearch();
    this.isSearchDropdownOpen.set(false);
    this.focusSearch();
  }

  openSearchDropdown(): void {
    this.isSearchDropdownOpen.set(true);
  }

  closeSearchDropdown(): void {
    window.setTimeout(() => {
      this.isSearchDropdownOpen.set(false);
    }, 120);
  }

  clearSearchDropdown(): void {
    this.store.clearSearch();
    this.isSearchDropdownOpen.set(false);
  }

  openPanel(panel: 'cart' | 'wishlist' | 'account'): void {
    if (panel === 'account') {
      this.accountForm = { ...this.store.accountProfile() };
    }

    this.store.togglePanel(panel);
  }

  closePanel(): void {
    this.store.closePanel();
  }

  applySuggestion(suggestionId: string): void {
    this.isSearchDropdownOpen.set(false);
    this.store.applySuggestion(suggestionId);
  }

  openProduct(product: Product): void {
    this.store.openQuickView(product);
  }

  updateQuantity(productId: string, quantity: number): void {
    this.store.updateCartQuantity(productId, quantity);
  }

  removeFromCart(productId: string): void {
    this.store.removeFromCart(productId);
  }

  saveAccount(): void {
    this.store.updateAccountProfile(this.accountForm);
  }

  useRecentSearch(search: string): void {
    this.store.useRecentSearch(search);
    this.isSearchDropdownOpen.set(false);
    this.focusSearch();
  }
}
