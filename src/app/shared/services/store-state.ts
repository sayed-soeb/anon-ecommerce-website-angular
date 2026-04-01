import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { CatalogData } from './catalog-data';
import { CountdownParts, Product } from '../models/store.models';

const CART_KEY = 'anon-angular-cart';
const WISHLIST_KEY = 'anon-angular-wishlist';
const NEWSLETTER_KEY = 'anon-angular-newsletter';

@Injectable({
  providedIn: 'root',
})
export class StoreState {
  private readonly catalog = inject(CatalogData);

  readonly searchQuery = signal('');
  readonly selectedCategory = signal('All');
  readonly isMobileNavOpen = signal(false);
  readonly isSidebarOpen = signal(false);
  readonly isNewsletterOpen = signal(!this.readFlag(NEWSLETTER_KEY));
  readonly quickViewProduct = signal<Product | null>(null);
  readonly wishlistIds = signal<string[]>(this.readStringArray(WISHLIST_KEY));
  readonly cartIds = signal<string[]>(this.readStringArray(CART_KEY));

  readonly wishlistCount = computed(() => this.wishlistIds().length);
  readonly cartCount = computed(() => this.cartIds().length);
  readonly isOverlayVisible = computed(() => this.isMobileNavOpen() || this.isSidebarOpen());
  readonly filteredGridProducts = computed(() => this.catalog.productGrid.filter((product) => this.matchesActiveFilters(product)));

  constructor() {
    effect(() => this.writeStringArray(WISHLIST_KEY, this.wishlistIds()));
    effect(() => this.writeStringArray(CART_KEY, this.cartIds()));
  }

  setSearchQuery(query: string): void {
    this.searchQuery.set(query.trimStart());
  }

  clearSearch(): void {
    this.searchQuery.set('');
  }

  setCategory(category: string): void {
    this.selectedCategory.set(category || 'All');
  }

  resetFilters(): void {
    this.selectedCategory.set('All');
    this.searchQuery.set('');
  }

  toggleMobileNav(): void {
    this.isMobileNavOpen.update((value) => !value);
  }

  openSidebar(): void {
    this.isSidebarOpen.set(true);
  }

  closeSidebar(): void {
    this.isSidebarOpen.set(false);
  }

  toggleSidebar(): void {
    this.isSidebarOpen.update((value) => !value);
  }

  clearOverlayPanels(): void {
    this.isMobileNavOpen.set(false);
    this.isSidebarOpen.set(false);
  }

  openQuickView(product: Product): void {
    this.quickViewProduct.set(product);
  }

  closeQuickView(): void {
    this.quickViewProduct.set(null);
  }

  toggleWishlist(productId: string): void {
    this.wishlistIds.update((ids) => ids.includes(productId) ? ids.filter((id) => id !== productId) : [...ids, productId]);
  }

  isWishlisted(productId: string): boolean {
    return this.wishlistIds().includes(productId);
  }

  addToCart(productId: string): void {
    this.cartIds.update((ids) => [...ids, productId]);
  }

  dismissNewsletter(): void {
    this.isNewsletterOpen.set(false);
    this.writeFlag(NEWSLETTER_KEY, true);
  }

  matchesActiveFilters(product: Product): boolean {
    const selectedCategory = this.selectedCategory().toLowerCase();
    const searchValue = this.searchQuery().toLowerCase().trim();
    const categoryMatch =
      selectedCategory === 'all' ||
      product.group.toLowerCase().includes(selectedCategory) ||
      product.category.toLowerCase().includes(selectedCategory) ||
      product.title.toLowerCase().includes(selectedCategory);
    const searchMatch =
      !searchValue ||
      [product.title, product.category, product.group, product.description ?? ''].join(' ').toLowerCase().includes(searchValue);

    return categoryMatch && searchMatch;
  }

  getCountdown(expiresAt: string): CountdownParts {
    const difference = new Date(expiresAt).getTime() - Date.now();

    if (difference <= 0) {
      return { days: '00', hours: '00', minutes: '00', seconds: '00' };
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    return {
      days: this.pad(days),
      hours: this.pad(hours),
      minutes: this.pad(minutes),
      seconds: this.pad(seconds),
    };
  }

  private pad(value: number): string {
    return value.toString().padStart(2, '0');
  }

  private readStringArray(key: string): string[] {
    if (typeof localStorage === 'undefined') {
      return [];
    }

    const rawValue = localStorage.getItem(key);

    if (!rawValue) {
      return [];
    }

    try {
      const parsed = JSON.parse(rawValue);
      return Array.isArray(parsed) ? parsed.filter((value): value is string => typeof value === 'string') : [];
    } catch {
      return [];
    }
  }

  private writeStringArray(key: string, value: string[]): void {
    if (typeof localStorage === 'undefined') {
      return;
    }

    localStorage.setItem(key, JSON.stringify(value));
  }

  private readFlag(key: string): boolean {
    if (typeof localStorage === 'undefined') {
      return false;
    }

    return localStorage.getItem(key) === 'true';
  }

  private writeFlag(key: string, value: boolean): void {
    if (typeof localStorage === 'undefined') {
      return;
    }

    localStorage.setItem(key, String(value));
  }
}
