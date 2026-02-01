import { Injectable } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { BehaviorSubject, Observable, debounceTime, distinctUntilChanged } from 'rxjs';
import { ProductFilters, SortOption } from '../models';

@Injectable({
  providedIn: 'root'
})
export class FilterService {
  private filtersSubject = new BehaviorSubject<ProductFilters>({});
  filters$ = this.filtersSubject.asObservable().pipe(
    debounceTime(300),
    distinctUntilChanged((prev, curr) => JSON.stringify(prev) === JSON.stringify(curr))
  );

  readonly productTypes = ['Pulsera', 'Collar', 'Arete', 'Anillo', 'Accesorio', 'Set'];
  readonly genders = ['Hombre', 'Mujer', 'Unisex'];
  readonly sizes = ['5mm', '6mm', '8mm'];
  readonly sortOptions: { value: SortOption; label: string }[] = [
    { value: 'newest', label: 'Más reciente' },
    { value: 'price_asc', label: 'Precio: menor a mayor' },
    { value: 'price_desc', label: 'Precio: mayor a menor' },
    { value: 'name_asc', label: 'Nombre: A-Z' },
    { value: 'name_desc', label: 'Nombre: Z-A' }
  ];

  constructor(private router: Router) {}

  getFilters(): ProductFilters {
    return this.filtersSubject.value;
  }

  setFilters(filters: ProductFilters): void {
    this.filtersSubject.next({ ...filters });
    this.updateUrl(filters);
  }

  updateFilter(key: keyof ProductFilters, value: any): void {
    const current = this.filtersSubject.value;
    if (value === undefined || value === null || value === '') {
      const { [key]: _, ...rest } = current;
      this.setFilters(rest);
    } else {
      this.setFilters({ ...current, [key]: value });
    }
  }

  toggleFilter(key: keyof ProductFilters, value: string): void {
    const current = this.filtersSubject.value;
    const currentValue = current[key];

    if (currentValue === value) {
      this.updateFilter(key, undefined);
    } else {
      this.updateFilter(key, value);
    }
  }

  resetFilters(): void {
    this.setFilters({});
  }

  setPage(page: number): void {
    this.updateFilter('page', page);
  }

  setSort(sort: SortOption): void {
    this.updateFilter('sort', sort);
  }

  setPriceRange(min?: number, max?: number): void {
    const current = this.filtersSubject.value;
    this.setFilters({
      ...current,
      minPrice: min,
      maxPrice: max
    });
  }

  setSearch(query: string): void {
    this.updateFilter('search', query || undefined);
  }

  loadFromQueryParams(params: { [key: string]: string }): void {
    const filters: ProductFilters = {};

    if (params['type']) filters.type = params['type'];
    if (params['gender']) filters.gender = params['gender'];
    if (params['size']) filters.size = params['size'];
    if (params['minPrice']) filters.minPrice = Number(params['minPrice']);
    if (params['maxPrice']) filters.maxPrice = Number(params['maxPrice']);
    if (params['featured']) filters.featured = params['featured'] === 'true';
    if (params['isNew']) filters.isNew = params['isNew'] === 'true';
    if (params['categoryId']) filters.categoryId = params['categoryId'];
    if (params['search']) filters.search = params['search'];
    if (params['sort']) filters.sort = params['sort'] as SortOption;
    if (params['page']) filters.page = Number(params['page']);
    if (params['limit']) filters.limit = Number(params['limit']);

    this.filtersSubject.next(filters);
  }

  private updateUrl(filters: ProductFilters): void {
    const queryParams: { [key: string]: string | undefined } = {};

    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '' && key !== 'page' && key !== 'limit') {
        queryParams[key] = String(value);
      }
    });

    if (filters.page && filters.page > 1) {
      queryParams['page'] = String(filters.page);
    }

    this.router.navigate([], {
      queryParams,
      queryParamsHandling: 'merge'
    });
  }
}
