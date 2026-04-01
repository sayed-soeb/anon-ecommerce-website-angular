import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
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
  readonly quantity = signal(1);

  constructor() {
    effect(() => {
      this.product();
      this.quantity.set(1);
    });
  }

  addToCart(productId: string): void {
    this.store.addToCart(productId, this.quantity());
    this.store.openPanel('cart');
  }

  close(): void {
    this.store.closeQuickView();
  }

  changeQuantity(delta: number): void {
    this.quantity.update((value) => Math.max(1, value + delta));
  }
}
