import { Component, inject } from '@angular/core';
import { CatalogData } from '../../shared/services/catalog-data';
import { StoreState } from '../../shared/services/store-state';

@Component({
  selector: 'app-footer',
  standalone: false,
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  readonly catalog = inject(CatalogData);
  readonly store = inject(StoreState);
  readonly year = new Date().getFullYear();
  readonly brandName = 'Sayed Soeb Storefront';
  readonly contact = {
    address: 'Independent portfolio storefront demo',
    phone: 'Available on request',
    email: 'sayed.soeb1@gmail.com',
  };

  selectCategory(category: string): void {
    this.store.setCategory(category);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
