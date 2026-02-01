import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { tap, catchError, map } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Cart, CartItem, LocalCartItem, AddToCartRequest, Product } from '../models';
import { AuthService } from './auth.service';

const CART_STORAGE_KEY = 'sharyshop_cart';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private apiUrl = `${environment.apiUrl}/cart`;
  private cartSubject = new BehaviorSubject<LocalCartItem[]>([]);
  private cartCountSubject = new BehaviorSubject<number>(0);
  private cartTotalSubject = new BehaviorSubject<number>(0);

  cart$ = this.cartSubject.asObservable();
  cartCount$ = this.cartCountSubject.asObservable();
  cartTotal$ = this.cartTotalSubject.asObservable();

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {
    this.loadCart();
  }

  private loadCart(): void {
    if (this.authService.isAuthenticated()) {
      this.loadServerCart();
    } else {
      this.loadLocalCart();
    }
  }

  private loadLocalCart(): void {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    if (stored) {
      try {
        const items = JSON.parse(stored) as LocalCartItem[];
        this.updateCartState(items);
      } catch {
        this.updateCartState([]);
      }
    }
  }

  private loadServerCart(): void {
    this.http.get<Cart>(this.apiUrl).pipe(
      catchError(() => of({ items: [], total: 0 }))
    ).subscribe(cart => {
      const items = cart.items.map(item => ({
        productId: item.productId,
        product: item.product,
        quantity: item.quantity
      }));
      this.updateCartState(items);
    });
  }

  private updateCartState(items: LocalCartItem[]): void {
    this.cartSubject.next(items);
    this.cartCountSubject.next(items.reduce((sum, item) => sum + item.quantity, 0));
    this.cartTotalSubject.next(items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0));

    if (!this.authService.isAuthenticated()) {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    }
  }

  addToCart(product: Product, quantity: number = 1): Observable<boolean> {
    if (this.authService.isAuthenticated()) {
      return this.http.post<CartItem>(this.apiUrl, {
        productId: product.id,
        quantity
      } as AddToCartRequest).pipe(
        tap(() => this.loadServerCart()),
        map(() => true),
        catchError(() => of(false))
      );
    } else {
      const items = [...this.cartSubject.value];
      const existingIndex = items.findIndex(item => item.productId === product.id);

      if (existingIndex >= 0) {
        const newQuantity = items[existingIndex].quantity + quantity;
        if (newQuantity <= product.stock) {
          items[existingIndex].quantity = newQuantity;
        } else {
          return of(false);
        }
      } else {
        if (quantity <= product.stock) {
          items.push({ productId: product.id, product, quantity });
        } else {
          return of(false);
        }
      }

      this.updateCartState(items);
      return of(true);
    }
  }

  updateQuantity(productId: string, quantity: number): Observable<boolean> {
    if (this.authService.isAuthenticated()) {
      const item = this.cartSubject.value.find(i => i.productId === productId);
      if (!item) return of(false);

      return this.http.put<CartItem>(`${this.apiUrl}/${productId}`, { quantity }).pipe(
        tap(() => this.loadServerCart()),
        map(() => true),
        catchError(() => of(false))
      );
    } else {
      const items = [...this.cartSubject.value];
      const index = items.findIndex(item => item.productId === productId);

      if (index >= 0) {
        if (quantity <= items[index].product.stock) {
          items[index].quantity = quantity;
          this.updateCartState(items);
          return of(true);
        }
      }
      return of(false);
    }
  }

  removeFromCart(productId: string): Observable<boolean> {
    if (this.authService.isAuthenticated()) {
      return this.http.delete(`${this.apiUrl}/${productId}`).pipe(
        tap(() => this.loadServerCart()),
        map(() => true),
        catchError(() => of(false))
      );
    } else {
      const items = this.cartSubject.value.filter(item => item.productId !== productId);
      this.updateCartState(items);
      return of(true);
    }
  }

  clearCart(): Observable<boolean> {
    if (this.authService.isAuthenticated()) {
      return this.http.delete(this.apiUrl).pipe(
        tap(() => this.updateCartState([])),
        map(() => true),
        catchError(() => of(false))
      );
    } else {
      this.updateCartState([]);
      localStorage.removeItem(CART_STORAGE_KEY);
      return of(true);
    }
  }

  syncCartToServer(): void {
    if (!this.authService.isAuthenticated()) return;

    const localCart = this.cartSubject.value;
    if (localCart.length === 0) {
      this.loadServerCart();
      return;
    }

    localCart.forEach(item => {
      this.http.post<CartItem>(this.apiUrl, {
        productId: item.productId,
        quantity: item.quantity
      }).subscribe();
    });

    localStorage.removeItem(CART_STORAGE_KEY);
    setTimeout(() => this.loadServerCart(), 500);
  }

  getCartItems(): LocalCartItem[] {
    return this.cartSubject.value;
  }

  getCartCount(): number {
    return this.cartCountSubject.value;
  }

  getCartTotal(): number {
    return this.cartTotalSubject.value;
  }
}
