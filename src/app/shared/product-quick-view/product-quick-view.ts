import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { StoreState } from '../services/store-state';

@Component({
  selector: 'app-product-quick-view',
  standalone: false,
  templateUrl: './product-quick-view.html',
  styleUrl: './product-quick-view.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductQuickView {
  readonly store = inject(StoreState);
  readonly product = computed(() => this.store.quickViewProduct());

  addToCart(productId: string): void {
    this.store.addToCart(productId);
  }

  close(): void {
    this.store.closeQuickView();
  }
}
