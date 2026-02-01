import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../../../models';
import { CartService } from '../../../services/cart.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Input() showQuickAdd = true;

  isAddingToCart = false;
  addedToCart = false;

  constructor(
    private cartService: CartService,
    private router: Router
  ) {}

  get mainImage(): string {
    return this.product.images?.[0] || '/assets/images/placeholder.jpg';
  }

  get formattedPrice(): string {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(this.product.price);
  }

  addToCart(event: Event): void {
    event.preventDefault();
    event.stopPropagation();

    if (this.isAddingToCart || this.product.stock <= 0) return;

    this.isAddingToCart = true;
    this.cartService.addToCart(this.product, 1).subscribe({
      next: (success) => {
        this.isAddingToCart = false;
        if (success) {
          this.addedToCart = true;
          setTimeout(() => this.addedToCart = false, 2000);
        }
      },
      error: () => {
        this.isAddingToCart = false;
      }
    });
  }

  goToProduct(): void {
    this.router.navigate(['/products', this.product.id]);
  }
}
