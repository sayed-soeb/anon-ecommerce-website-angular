import { Component, inject, signal } from '@angular/core';
import { StoreState } from '../../shared/services/store-state';

@Component({
  selector: 'app-newsletter-modal',
  standalone: false,
  templateUrl: './newsletter-modal.html',
  styleUrl: './newsletter-modal.css',
})
export class NewsletterModal {
  readonly store = inject(StoreState);
  readonly successMessage = signal('');
  email = '';

  submit(): void {
    if (!this.email.trim()) {
      return;
    }

    this.successMessage.set('You are subscribed. New drops and deal alerts will show in this browser.');
    this.store.dismissNewsletter();
  }

  close(): void {
    this.store.dismissNewsletter();
  }
}
