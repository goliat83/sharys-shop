import { Component, Input } from '@angular/core';
import { Product } from '../../../models';

@Component({
  selector: 'app-product-grid',
  templateUrl: './product-grid.component.html',
  styleUrls: ['./product-grid.component.scss']
})
export class ProductGridComponent {
  @Input() products: Product[] = [];
  @Input() loading = false;
  @Input() columns: 2 | 3 | 4 = 4;
  @Input() showQuickAdd = true;

  get gridClass(): string {
    const colClasses: Record<number, string> = {
      2: 'grid-cols-1 sm:grid-cols-2',
      3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
      4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
    };
    return colClasses[this.columns];
  }

  trackByProductId(index: number, product: Product): string {
    return product.id;
  }
}
