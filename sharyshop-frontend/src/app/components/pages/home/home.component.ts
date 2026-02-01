import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../../services/product.service';
import { Product, Category } from '../../../models';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  featuredProducts: Product[] = [];
  newProducts: Product[] = [];
  categories: Category[] = [];
  loadingFeatured = true;
  loadingNew = true;
  loadingCategories = true;

  heroSlides = [
    {
      title: 'Pulseras Miyuki',
      subtitle: 'Artesanía que brilla',
      description: 'Descubre nuestra colección de pulseras tejidas a mano con cuentas Miyuki Delica.',
      image: '/assets/images/hero-1.jpg',
      buttonText: 'Ver colección',
      buttonLink: '/collections/pulseras-miyuki'
    },
    {
      title: 'Nueva Colección',
      subtitle: 'Temporada 2024',
      description: 'Diseños únicos inspirados en la naturaleza y el arte contemporáneo.',
      image: '/assets/images/hero-2.jpg',
      buttonText: 'Explorar',
      buttonLink: '/collections/new-arrivals'
    }
  ];

  currentSlide = 0;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadFeaturedProducts();
    this.loadNewProducts();
    this.loadCategories();
    this.startSlideshow();
  }

  loadFeaturedProducts(): void {
    this.productService.getFeaturedProducts().subscribe({
      next: (products) => {
        this.featuredProducts = products;
        this.loadingFeatured = false;
      },
      error: () => {
        this.loadingFeatured = false;
      }
    });
  }

  loadNewProducts(): void {
    this.productService.getNewProducts().subscribe({
      next: (products) => {
        this.newProducts = products;
        this.loadingNew = false;
      },
      error: () => {
        this.loadingNew = false;
      }
    });
  }

  loadCategories(): void {
    this.productService.getCategories().subscribe({
      next: (categories) => {
        this.categories = categories;
        this.loadingCategories = false;
      },
      error: () => {
        this.loadingCategories = false;
      }
    });
  }

  startSlideshow(): void {
    setInterval(() => {
      this.currentSlide = (this.currentSlide + 1) % this.heroSlides.length;
    }, 5000);
  }

  goToSlide(index: number): void {
    this.currentSlide = index;
  }
}
