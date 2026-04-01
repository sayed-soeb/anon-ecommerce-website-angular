import { Component, inject } from '@angular/core';
import { StoreState } from '../../shared/services/store-state';

@Component({
  selector: 'app-layout-shell',
  standalone: false,
  templateUrl: './layout-shell.html',
  styleUrl: './layout-shell.css',
})
export class LayoutShell {
  readonly store = inject(StoreState);

  closeOverlayPanels(): void {
    this.store.clearOverlayPanels();
  }
}
