import { Component, OnInit, inject } from '@angular/core';
import { CategoryNavComponent } from '../../components/category-nav/category-nav.component';
import { FilterPanelComponent, FilterFormValue } from '../../components/filter-panel/filter-panel.component';
import { ProductGridComponent } from '../../components/product-grid/product-grid.component';
import { CategoryService } from '../../services/category.service';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Category } from '../../models/category';
import { Product } from '../../models/product';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CategoryNavComponent, FilterPanelComponent, ProductGridComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent implements OnInit {
  private categoryService = inject(CategoryService);
  private productService = inject(ProductService);
  private cartService = inject(CartService);

  categories: Category[] = [];
  products: Product[] = [];
  selectedCategoryId: number | null = null;
  filterValue: FilterFormValue = { vegeterian: false, noNuts: false, spiciness: null };

  cartCount = toSignal(this.cartService.cartCount$, { initialValue: 0 });

  ngOnInit() {
    this.loadCategories();
    this.fetchProducts();
  }

  loadCategories() {
    this.categoryService.getAll().subscribe((categories) => {
      this.categories = categories;
    });
  }

  onCategorySelected(categoryId: number | null) {
    this.selectedCategoryId = categoryId;
    this.fetchProducts(this.filterValue, categoryId);
  }

  onApplyFilters(value: FilterFormValue) {
    this.filterValue = value;
    this.fetchProducts(value, this.selectedCategoryId);
  }

  onResetFilters() {
    this.filterValue = { vegeterian: false, noNuts: false, spiciness: null };
    this.selectedCategoryId = null;
    this.fetchProducts(this.filterValue, this.selectedCategoryId);
  }

  onAddToCart(product: Product) {
    this.cartService.addToCart(product).subscribe();
  }

  private fetchProducts(filters: FilterFormValue = this.filterValue, categoryId: number | null = this.selectedCategoryId) {
    const hasFilters =
      filters.vegeterian || filters.noNuts || filters.spiciness !== null || categoryId !== null;

    if (!hasFilters) {
      this.productService.getAll().subscribe((products) => {
        this.products = products;
      });
      return;
    }

    this.productService
      .getFiltered({
        vegeterian: filters.vegeterian ? true : undefined,
        nuts: filters.noNuts ? false : undefined,
        spiciness: filters.spiciness,
        categoryId: categoryId
      })
      .subscribe((products) => {
        this.products = products;
      });
  }
}
