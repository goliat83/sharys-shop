import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../../services/product.service';
import { CartService } from '../../../services/cart.service';
import { Product } from '../../../models';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss']
})
export class ProductDetailComponent implements OnInit {
  product: Product | null = null;
  relatedProducts: Product[] = [];
  loading = true;
  loadingRelated = true;

  selectedImage = 0;
  quantity = 1;
  isAddingToCart = false;
  addedToCart = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.loadProduct(id);
      }
    });
  }

  loadProduct(id: string): void {
    this.loading = true;
    this.productService.getProduct(id).subscribe({
      next: (product) => {
        this.product = product;
        this.loading = false;
        this.loadRelatedProducts(id);
      },
      error: () => {
        this.loading = false;
        this.router.navigate(['/collections']);
      }
    });
  }

  loadRelatedProducts(productId: string): void {
    this.loadingRelated = true;
    this.productService.getRelatedProducts(productId).subscribe({
      next: (products) => {
        this.relatedProducts = products;
        this.loadingRelated = false;
      },
      error: () => {
        this.loadingRelated = false;
      }
    });
  }

  get mainImage(): string {
    if (!this.product?.images?.length) return '/assets/images/placeholder.jpg';
    return this.product.images[this.selectedImage] || this.product.images[0];
  }

  get formattedPrice(): string {
    if (!this.product) return '';
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(this.product.price);
  }

  selectImage(index: number): void {
    this.selectedImage = index;
  }

  incrementQuantity(): void {
    if (this.product && this.quantity < this.product.stock) {
      this.quantity++;
    }
  }

  decrementQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  addToCart(): void {
    if (!this.product || this.isAddingToCart) return;

    this.isAddingToCart = true;
    this.cartService.addToCart(this.product, this.quantity).subscribe({
      next: (success) => {
        this.isAddingToCart = false;
        if (success) {
          this.addedToCart = true;
          setTimeout(() => this.addedToCart = false, 3000);
        }
      },
      error: () => {
        this.isAddingToCart = false;
      }
    });
  }

  share(platform: string): void {
    const url = window.location.href;
    const text = `Mira este producto: ${this.product?.name}`;

    const shareUrls: Record<string, string> = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
      whatsapp: `https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`,
      pinterest: `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&description=${encodeURIComponent(text)}`
    };

    if (shareUrls[platform]) {
      window.open(shareUrls[platform], '_blank', 'width=600,height=400');
    }
  }
}
