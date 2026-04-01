import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { LayoutShell } from './layout-shell/layout-shell';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { NewsletterModal } from './newsletter-modal/newsletter-modal';
import { NotificationToast } from './notification-toast/notification-toast';
import { SharedModule } from '../shared/shared-module';



@NgModule({
  declarations: [
    LayoutShell,
    Header,
    Footer,
    NewsletterModal,
    NotificationToast
  ],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    SharedModule,
  ],
  exports: [LayoutShell],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CoreModule { }
