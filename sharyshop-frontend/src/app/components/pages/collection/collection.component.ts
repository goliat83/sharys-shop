import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subject, takeUntil, switchMap, combineLatest } from 'rxjs';
import { ProductService } from '../../../services/product.service';
import { FilterService } from '../../../services/filter.service';
import { Product, ProductsResponse, Category, ProductFilters, SortOption } from '../../../models';

@Component({
  selector: 'app-collection',
  templateUrl: './collection.component.html',
  styleUrls: ['./collection.component.scss']
})
export class CollectionComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  products: Product[] = [];
  category: Category | null = null;
  loading = true;

  currentPage = 1;
  totalPages = 1;
  totalItems = 0;
  itemsPerPage = 12;

  pageTitle = 'Todas las Colecciones';
  pageDescription = 'Explora nuestra selección completa de accesorios artesanales';

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    public filterService: FilterService
  ) {}

  ngOnInit(): void {
    combineLatest([
      this.route.paramMap,
      this.route.queryParamMap
    ]).pipe(
      takeUntil(this.destroy$)
    ).subscribe(([paramMap, queryParamMap]) => {
      const slug = paramMap.get('slug');

      // Load query params into filter service
      const queryParams: { [key: string]: string } = {};
      queryParamMap.keys.forEach(key => {
        const value = queryParamMap.get(key);
        if (value) queryParams[key] = value;
      });
      this.filterService.loadFromQueryParams(queryParams);

      if (slug) {
        this.loadCategoryAndProducts(slug);
      } else {
        this.category = null;
        this.updatePageMeta();
        this.loadProducts();
      }
    });

    this.filterService.filters$
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        this.loadProducts();
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadCategoryAndProducts(slug: string): void {
    // Handle special slugs
    if (slug === 'new-arrivals') {
      this.category = null;
      this.pageTitle = 'Nuevos Productos';
      this.pageDescription = 'Descubre las últimas incorporaciones a nuestra colección';
      this.filterService.updateFilter('isNew', true);
      return;
    }

    if (slug === 'best-sellers') {
      this.category = null;
      this.pageTitle = 'Más Vendidos';
      this.pageDescription = 'Los favoritos de nuestra comunidad';
      this.filterService.updateFilter('featured', true);
      return;
    }

    this.productService.getCategoryBySlug(slug).subscribe({
      next: (category) => {
        this.category = category;
        this.pageTitle = category.name;
        this.pageDescription = `Explora nuestra colección de ${category.name.toLowerCase()}`;
        this.filterService.updateFilter('categoryId', category.id);
      },
      error: () => {
        this.category = null;
        this.updatePageMeta();
        this.loadProducts();
      }
    });
  }

  loadProducts(): void {
    this.loading = true;
    const filters = this.filterService.getFilters();

    this.productService.getProducts({
      ...filters,
      page: this.currentPage,
      limit: this.itemsPerPage
    }).subscribe({
      next: (response: ProductsResponse) => {
        this.products = response.products;
        this.currentPage = response.pagination.page;
        this.totalPages = response.pagination.totalPages;
        this.totalItems = response.pagination.total;
        this.loading = false;
      },
      error: () => {
        this.products = [];
        this.loading = false;
      }
    });
  }

  updatePageMeta(): void {
    const filters = this.filterService.getFilters();

    if (filters.search) {
      this.pageTitle = `Resultados para "${filters.search}"`;
      this.pageDescription = '';
    } else {
      this.pageTitle = 'Todas las Colecciones';
      this.pageDescription = 'Explora nuestra selección completa de accesorios artesanales';
    }
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.filterService.setPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  onSortChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.filterService.setSort(select.value as SortOption);
  }

  get currentSort(): string {
    return this.filterService.getFilters().sort || 'newest';
  }
}
