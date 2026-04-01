import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductQuickView } from './product-quick-view/product-quick-view';



@NgModule({
  declarations: [
    ProductQuickView
  ],
  imports: [
    CommonModule,
    FormsModule,
  ],
  exports: [CommonModule, FormsModule, ProductQuickView],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SharedModule { }
