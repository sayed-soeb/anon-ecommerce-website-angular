import { Component, inject, signal } from '@angular/core';
import { CatalogData } from '../../shared/services/catalog-data';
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
    const searchField = document.querySelector<HTMLInputElement>('.search-field');
    searchField?.focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
