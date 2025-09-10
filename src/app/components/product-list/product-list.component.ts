import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormControl } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  search = new FormControl<string | null>('');   // ✅ search filter
  category = new FormControl<string | null>(''); // ✅ category filter
  minPrice = new FormControl<number | null>(null); // ✅ min price filter
  maxPrice = new FormControl<number | null>(null); // ✅ max price filter

  page = 1;
  pageSize = 8;
  total = 0;
  categories: string[] = [];
  loading = false;

  constructor(private svc: ProductService) {}

  ngOnInit(): void {
    this.fetch();

    // fetch categories list
    this.svc.getCategories().subscribe({
      next: (cats: string[]) => {
        console.log('📂 Categories fetched:', cats);
        this.categories = cats;
      },
      error: (err) => console.error('❌ Error fetching categories:', err)
    });
  }

fetch() {
  this.loading = true;
  console.log('📡 Fetching products...');

  const q: string | undefined = this.search.value ?? undefined;
  const cat: string | undefined = this.category.value ?? undefined;
  const min: number | undefined = this.minPrice.value ?? undefined;
  const max: number | undefined = this.maxPrice.value ?? undefined;

  this.svc.getProducts(q, cat, min, max, this.page, this.pageSize).subscribe({
    next: (res: any) => {
      console.log('✅ Raw response from backend:', res);

      // 🔑 FIX: correctly map backend response
      this.products = res.items ?? [];
      this.total = res.total ?? this.products.length;

      console.log(`📦 Assigned ${this.products.length} products to UI`);
      this.loading = false;
    },
    error: (err) => {
      console.error('❌ Error fetching products:', err);
      this.loading = false;
    }
  });
}


  // called when Apply button clicked or Enter pressed
  onSearch() {
    this.page = 1;
    this.fetch();
  }

  // reset all filters
  clearFilters() {
    this.search.reset();
    this.category.reset();
    this.minPrice.reset();
    this.maxPrice.reset();
    this.page = 1;
    this.fetch();
  }

  // pagination
  changePage(p: number) {
    if (p < 1) return;
    this.page = p;
    this.fetch();
  }

  // add to cart demo
  addToCart(p: Product) {
    alert(`${p.name} added to cart!`);
  }
}
