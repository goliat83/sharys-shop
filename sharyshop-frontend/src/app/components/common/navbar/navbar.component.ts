import { Component, OnInit, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { CartService } from '../../../services/cart.service';
import { AuthService } from '../../../services/auth.service';
import { User } from '../../../models';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
  cartCount$: Observable<number>;
  user$: Observable<User | null>;
  isAuthenticated$: Observable<boolean>;

  isScrolled = false;
  isMobileMenuOpen = false;
  isSearchOpen = false;
  searchQuery = '';

  navLinks = [
    { path: '/collections/new-arrivals', label: 'NEW ARRIVALS' },
    { path: '/collections/best-sellers', label: 'BEST SELLERS' },
    { path: '/collections', label: 'COLECCIONES' },
    { path: '/collections/pulseras-miyuki', label: 'PULSERAS MIYUKI' },
    { path: '/collections/accesorios', label: 'ACCESORIOS' },
    { path: '/collections/bisuteria', label: 'BISUTERÍA' }
  ];

  constructor(
    private cartService: CartService,
    private authService: AuthService,
    private router: Router
  ) {
    this.cartCount$ = this.cartService.cartCount$;
    this.user$ = this.authService.user$;
    this.isAuthenticated$ = this.authService.isAuthenticated$;
  }

  ngOnInit(): void {}

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    this.isScrolled = window.scrollY > 50;
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  toggleSearch(): void {
    this.isSearchOpen = !this.isSearchOpen;
    if (this.isSearchOpen) {
      setTimeout(() => {
        const input = document.getElementById('search-input');
        if (input) input.focus();
      }, 100);
    }
  }

  onSearch(): void {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/collections'], {
        queryParams: { search: this.searchQuery }
      });
      this.isSearchOpen = false;
      this.searchQuery = '';
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
