import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { CatalogData } from './catalog-data';
import {
  AccountProfile,
  CartEntry,
  CartItemView,
  CountdownParts,
  Product,
  SearchSuggestion,
} from '../models/store.models';

const CART_KEY = 'anon-angular-cart';
const WISHLIST_KEY = 'anon-angular-wishlist';
const NEWSLETTER_KEY = 'anon-angular-newsletter';
const ACCOUNT_KEY = 'anon-angular-account';
const SEARCHES_KEY = 'anon-angular-searches';

type ActivePanel = 'cart' | 'wishlist' | 'account' | null;

const DEFAULT_ACCOUNT_PROFILE: AccountProfile = {
  name: 'Sayed Soeb',
  email: 'sayed.soeb1@gmail.com',
  phone: '',
  city: '',
  tier: 'Owner account',
};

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
  readonly activePanel = signal<ActivePanel>(null);
  readonly wishlistIds = signal<string[]>(this.readStringArray(WISHLIST_KEY));
  readonly cartEntries = signal<CartEntry[]>(this.readCartEntries(CART_KEY));
  readonly savedSearches = signal<string[]>(this.readStringArray(SEARCHES_KEY).slice(0, 5));
  readonly accountProfile = signal<AccountProfile>(this.readAccountProfile());

  readonly wishlistCount = computed(() => this.wishlistIds().length);
  readonly cartCount = computed(() => this.cartEntries().reduce((total, entry) => total + entry.quantity, 0));
  readonly cartUniqueCount = computed(() => this.cartEntries().length);
  readonly isOverlayVisible = computed(() => this.isMobileNavOpen() || this.isSidebarOpen());
  readonly filteredCatalogProducts = computed(() => this.catalog.products.filter((product) => this.matchesActiveFilters(product)));
  readonly filteredGridProducts = computed(() => this.catalog.productGrid.filter((product) => this.matchesActiveFilters(product)));
  readonly wishlistProducts = computed(() =>
    this.wishlistIds()
      .map((productId) => this.catalog.getProduct(productId))
      .filter((product): product is Product => Boolean(product))
  );
  readonly cartItems = computed<CartItemView[]>(() =>
    this.cartEntries()
      .map((entry) => {
        const product = this.catalog.getProduct(entry.productId);

        if (!product) {
          return null;
        }

        return {
          product,
          quantity: entry.quantity,
          lineTotal: product.price * entry.quantity,
        };
      })
      .filter((entry): entry is CartItemView => Boolean(entry))
  );
  readonly cartSubtotal = computed(() => this.cartItems().reduce((total, entry) => total + entry.lineTotal, 0));
  readonly cartSavings = computed(() =>
    this.cartItems().reduce((total, entry) => {
      const originalPrice = entry.product.originalPrice ?? entry.product.price;
      return total + Math.max(originalPrice - entry.product.price, 0) * entry.quantity;
    }, 0)
  );
  readonly searchSuggestions = computed<SearchSuggestion[]>(() => {
    const query = this.searchQuery().trim().toLowerCase();

    if (!query) {
      return [];
    }

    return this.catalog.products
      .filter((product) => [product.title, product.group, product.category, product.description ?? ''].join(' ').toLowerCase().includes(query))
      .slice(0, 6)
      .map((product) => ({
        id: product.id,
        title: product.title,
        group: product.group,
        category: product.category,
        image: product.image,
      }));
  });
  readonly searchResultCount = computed(() => this.filteredCatalogProducts().length);

  constructor() {
    effect(() => this.writeStringArray(WISHLIST_KEY, this.wishlistIds()));
    effect(() => this.writeCartEntries(CART_KEY, this.cartEntries()));
    effect(() => this.writeStringArray(SEARCHES_KEY, this.savedSearches()));
    effect(() => this.writeObject(ACCOUNT_KEY, this.accountProfile()));
  }

  setSearchQuery(query: string): void {
    this.searchQuery.set(query.trimStart());
  }

  commitSearch(query = this.searchQuery()): void {
    const normalizedQuery = query.trim();

    if (!normalizedQuery) {
      return;
    }

    this.searchQuery.set(normalizedQuery);
    this.savedSearches.update((entries) => [normalizedQuery, ...entries.filter((entry) => entry.toLowerCase() !== normalizedQuery.toLowerCase())].slice(0, 5));
  }

  clearSearch(): void {
    this.searchQuery.set('');
  }

  useRecentSearch(query: string): void {
    this.searchQuery.set(query);
    this.commitSearch(query);
  }

  removeRecentSearch(query: string): void {
    this.savedSearches.update((entries) => entries.filter((entry) => entry !== query));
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
    this.activePanel.set(null);
  }

  openQuickView(product: Product): void {
    this.activePanel.set(null);
    this.quickViewProduct.set(product);
  }

  closeQuickView(): void {
    this.quickViewProduct.set(null);
  }

  openPanel(panel: Exclude<ActivePanel, null>): void {
    this.activePanel.set(panel);
    this.isMobileNavOpen.set(false);
  }

  closePanel(): void {
    this.activePanel.set(null);
  }

  togglePanel(panel: Exclude<ActivePanel, null>): void {
    this.activePanel.update((activePanel) => activePanel === panel ? null : panel);
    this.isMobileNavOpen.set(false);
  }

  isPanelOpen(panel: Exclude<ActivePanel, null>): boolean {
    return this.activePanel() === panel;
  }

  toggleWishlist(productId: string): void {
    this.wishlistIds.update((ids) => ids.includes(productId) ? ids.filter((id) => id !== productId) : [...ids, productId]);
  }

  isWishlisted(productId: string): boolean {
    return this.wishlistIds().includes(productId);
  }

  addToCart(productId: string, quantity = 1): void {
    this.cartEntries.update((entries) => {
      const existingEntry = entries.find((entry) => entry.productId === productId);

      if (existingEntry) {
        return entries.map((entry) => entry.productId === productId ? { ...entry, quantity: entry.quantity + quantity } : entry);
      }

      return [...entries, { productId, quantity }];
    });
  }

  updateCartQuantity(productId: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }

    this.cartEntries.update((entries) =>
      entries.map((entry) => entry.productId === productId ? { ...entry, quantity } : entry)
    );
  }

  removeFromCart(productId: string): void {
    this.cartEntries.update((entries) => entries.filter((entry) => entry.productId !== productId));
  }

  clearCart(): void {
    this.cartEntries.set([]);
  }

  moveWishlistToCart(productId: string): void {
    this.addToCart(productId);

    if (this.isWishlisted(productId)) {
      this.toggleWishlist(productId);
    }
  }

  applySuggestion(suggestionId: string): void {
    const product = this.catalog.getProduct(suggestionId);

    if (!product) {
      return;
    }

    this.selectedCategory.set(product.group);
    this.commitSearch(product.title);
    this.openQuickView(product);
  }

  updateAccountProfile(profile: Partial<AccountProfile>): void {
    this.accountProfile.update((currentProfile) => ({ ...currentProfile, ...profile }));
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

  private readCartEntries(key: string): CartEntry[] {
    if (typeof localStorage === 'undefined') {
      return [];
    }

    const rawValue = localStorage.getItem(key);

    if (!rawValue) {
      return [];
    }

    try {
      const parsed = JSON.parse(rawValue);

      if (!Array.isArray(parsed)) {
        return [];
      }

      if (parsed.every((value) => typeof value === 'string')) {
        return parsed.map((productId) => ({ productId, quantity: 1 }));
      }

      return parsed
        .filter((entry): entry is CartEntry =>
          typeof entry === 'object' &&
          entry !== null &&
          typeof entry.productId === 'string' &&
          typeof entry.quantity === 'number' &&
          entry.quantity > 0
        )
        .map((entry) => ({ productId: entry.productId, quantity: Math.floor(entry.quantity) }));
    } catch {
      return [];
    }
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

  private writeCartEntries(key: string, value: CartEntry[]): void {
    if (typeof localStorage === 'undefined') {
      return;
    }

    localStorage.setItem(key, JSON.stringify(value));
  }

  private readAccountProfile(): AccountProfile {
    if (typeof localStorage === 'undefined') {
      return DEFAULT_ACCOUNT_PROFILE;
    }

    const rawValue = localStorage.getItem(ACCOUNT_KEY);

    if (!rawValue) {
      return DEFAULT_ACCOUNT_PROFILE;
    }

    try {
      const parsed = JSON.parse(rawValue) as Partial<AccountProfile>;

      const sanitizedName = parsed.name?.trim();
      const sanitizedEmail = parsed.email?.trim();
      const sanitizedPhone = parsed.phone?.trim();
      const sanitizedCity = parsed.city?.trim();
      const sanitizedTier = parsed.tier?.trim();

      const hasLegacyIdentity =
        sanitizedEmail?.endsWith('@anon-store.demo') ||
        sanitizedTier === 'Gold member';

      return {
        name: hasLegacyIdentity ? DEFAULT_ACCOUNT_PROFILE.name : sanitizedName || DEFAULT_ACCOUNT_PROFILE.name,
        email: hasLegacyIdentity ? DEFAULT_ACCOUNT_PROFILE.email : sanitizedEmail || DEFAULT_ACCOUNT_PROFILE.email,
        phone: hasLegacyIdentity ? DEFAULT_ACCOUNT_PROFILE.phone : sanitizedPhone || DEFAULT_ACCOUNT_PROFILE.phone,
        city: hasLegacyIdentity ? DEFAULT_ACCOUNT_PROFILE.city : sanitizedCity || DEFAULT_ACCOUNT_PROFILE.city,
        tier: sanitizedTier || DEFAULT_ACCOUNT_PROFILE.tier,
      };
    } catch {
      return DEFAULT_ACCOUNT_PROFILE;
    }
  }

  private writeObject(key: string, value: object): void {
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
