import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subject, takeUntil, Observable } from 'rxjs';
import { CartService } from '../../../services/cart.service';
import { OrderService } from '../../../services/order.service';
import { LocalCartItem } from '../../../models';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss']
})
export class CheckoutComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  checkoutForm: FormGroup;
  cartItems: LocalCartItem[] = [];
  cartTotal$: Observable<number>;
  isSubmitting = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private orderService: OrderService,
    private router: Router
  ) {
    this.cartTotal$ = this.cartService.cartTotal$;
    this.checkoutForm = this.fb.group({
      address: ['', [Validators.required, Validators.minLength(10)]],
      phone: ['', [Validators.required, Validators.minLength(10)]],
      notes: ['']
    });
  }

  ngOnInit(): void {
    this.cartService.cart$
      .pipe(takeUntil(this.destroy$))
      .subscribe(items => {
        this.cartItems = items;
        if (items.length === 0) {
          this.router.navigate(['/cart']);
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  formatPrice(price: number | null): string {
    if (price === null) return '$0.00';
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(price);
  }

  onSubmit(): void {
    if (this.checkoutForm.invalid || this.isSubmitting) return;

    this.isSubmitting = true;
    this.error = '';

    this.orderService.createOrder(this.checkoutForm.value).subscribe({
      next: (order) => {
        this.isSubmitting = false;
        this.router.navigate(['/orders', order.id], {
          queryParams: { success: true }
        });
      },
      error: (err) => {
        this.isSubmitting = false;
        this.error = err.error?.error || 'Error al procesar el pedido. Por favor intenta de nuevo.';
      }
    });
  }

  get f() {
    return this.checkoutForm.controls;
  }

  get itemCount(): number {
    return this.cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }
}
