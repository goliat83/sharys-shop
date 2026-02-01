import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, Subject, takeUntil } from 'rxjs';
import { CartService } from '../../../services/cart.service';
import { AuthService } from '../../../services/auth.service';
import { LocalCartItem } from '../../../models';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  cartItems: LocalCartItem[] = [];
  cartTotal$: Observable<number>;
  isAuthenticated$: Observable<boolean>;
  updatingItems: Set<string> = new Set();

  constructor(
    private cartService: CartService,
    private authService: AuthService,
    private router: Router
  ) {
    this.cartTotal$ = this.cartService.cartTotal$;
    this.isAuthenticated$ = this.authService.isAuthenticated$;
  }

  ngOnInit(): void {
    this.cartService.cart$
      .pipe(takeUntil(this.destroy$))
      .subscribe(items => {
        this.cartItems = items;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(price);
  }

  updateQuantity(item: LocalCartItem, quantity: number): void {
    if (quantity < 1 || quantity > item.product.stock) return;

    this.updatingItems.add(item.productId);
    this.cartService.updateQuantity(item.productId, quantity).subscribe({
      next: () => {
        this.updatingItems.delete(item.productId);
      },
      error: () => {
        this.updatingItems.delete(item.productId);
      }
    });
  }

  removeItem(productId: string): void {
    this.updatingItems.add(productId);
    this.cartService.removeFromCart(productId).subscribe({
      next: () => {
        this.updatingItems.delete(productId);
      },
      error: () => {
        this.updatingItems.delete(productId);
      }
    });
  }

  clearCart(): void {
    if (confirm('¿Estás seguro de que deseas vaciar el carrito?')) {
      this.cartService.clearCart().subscribe();
    }
  }

  proceedToCheckout(): void {
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login'], {
        queryParams: { returnUrl: '/checkout' }
      });
    } else {
      this.router.navigate(['/checkout']);
    }
  }

  isUpdating(productId: string): boolean {
    return this.updatingItems.has(productId);
  }

  get itemCount(): number {
    return this.cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }
}
