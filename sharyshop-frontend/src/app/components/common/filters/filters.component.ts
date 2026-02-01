import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { FilterService } from '../../../services/filter.service';
import { ProductFilters, SortOption } from '../../../models';

@Component({
  selector: 'app-filters',
  templateUrl: './filters.component.html',
  styleUrls: ['./filters.component.scss']
})
export class FiltersComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  filters: ProductFilters = {};
  isMobileFiltersOpen = false;

  minPrice = 0;
  maxPrice = 500;
  priceRange = { min: 0, max: 500 };

  constructor(public filterService: FilterService) {}

  ngOnInit(): void {
    this.filterService.filters$
      .pipe(takeUntil(this.destroy$))
      .subscribe(filters => {
        this.filters = filters;
        if (filters.minPrice !== undefined) this.priceRange.min = filters.minPrice;
        if (filters.maxPrice !== undefined) this.priceRange.max = filters.maxPrice;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  toggleFilter(key: keyof ProductFilters, value: string): void {
    this.filterService.toggleFilter(key, value);
  }

  isFilterActive(key: keyof ProductFilters, value: string): boolean {
    return this.filters[key] === value;
  }

  onPriceChange(): void {
    this.filterService.setPriceRange(
      this.priceRange.min > this.minPrice ? this.priceRange.min : undefined,
      this.priceRange.max < this.maxPrice ? this.priceRange.max : undefined
    );
  }

  onSortChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.filterService.setSort(select.value as SortOption);
  }

  resetFilters(): void {
    this.priceRange = { min: this.minPrice, max: this.maxPrice };
    this.filterService.resetFilters();
  }

  toggleMobileFilters(): void {
    this.isMobileFiltersOpen = !this.isMobileFiltersOpen;
  }

  get activeFiltersCount(): number {
    let count = 0;
    if (this.filters.type) count++;
    if (this.filters.gender) count++;
    if (this.filters.size) count++;
    if (this.filters.minPrice || this.filters.maxPrice) count++;
    return count;
  }
}
