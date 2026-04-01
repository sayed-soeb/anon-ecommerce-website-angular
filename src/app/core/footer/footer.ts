import { Component, inject } from '@angular/core';
import { CatalogData } from '../../shared/services/catalog-data';

@Component({
  selector: 'app-footer',
  standalone: false,
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  readonly catalog = inject(CatalogData);
  readonly year = new Date().getFullYear();
}
