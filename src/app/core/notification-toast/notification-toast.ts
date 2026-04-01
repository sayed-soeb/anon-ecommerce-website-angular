import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval, startWith } from 'rxjs';
import { CatalogData } from '../../shared/services/catalog-data';

@Component({
  selector: 'app-notification-toast',
  standalone: false,
  templateUrl: './notification-toast.html',
  styleUrl: './notification-toast.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotificationToast {
  readonly catalog = inject(CatalogData);
  readonly isClosed = signal(false);
  readonly currentIndex = signal(0);
  readonly items = this.catalog.bestSellers;
  readonly currentItem = computed(() => this.items[this.currentIndex() % this.items.length]);

  constructor() {
    interval(4500)
      .pipe(startWith(0), takeUntilDestroyed())
      .subscribe(() => {
        this.currentIndex.update((value) => (value + 1) % this.items.length);
      });
  }

  close(): void {
    this.isClosed.set(true);
  }
}
