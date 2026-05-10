import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ProductSidebar } from '../../components/product-sidebar/product-sidebar';
import { ProductCard } from '../../components/product-card/product-card';
import { ProductService, Product as ProductModel } from '../../services/productService';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [ProductSidebar, ProductCard, CommonModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit {
  allProducts: ProductModel[] = [];
  displayedProducts: ProductModel[] = [];

  currentPage: number = 1;
  pageSize: number = 9;
  totalPages: number = 1;
  isLoading: boolean = true;

  constructor(
    private productService: ProductService,
    private cdr: ChangeDetectorRef,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
    // Lắng nghe queryParam ?q= từ thanh tìm kiếm trên nav
    this.route.queryParamMap.subscribe(params => {
      const q = params.get('q');
      if (q && q.trim()) {
        this.onFilterChange(q.trim());
      } else {
        this.loadAllProducts();
      }
    });
  }

  loadAllProducts() {
    this.isLoading = true;
    this.cdr.detectChanges();

    this.productService.getProducts().pipe(
      finalize(() => {
        this.isLoading = false;
        this.cdr.detectChanges();
      })
    ).subscribe({
      next: (res) => {
        this.allProducts = res || [];
        this.currentPage = 1;
        this.updatePagination();
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  onFilterChange(query: string) {
    if (!query || query.trim() === '') {
      this.loadAllProducts();
      return;
    }

    this.isLoading = true;
    this.cdr.detectChanges();

    this.productService.searchProducts(query).pipe(
      finalize(() => {
        this.isLoading = false;
        this.cdr.detectChanges();
      })
    ).subscribe({
      next: (res) => {
        this.allProducts = res || [];
        this.currentPage = 1;
        this.updatePagination();
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  updatePagination() {
    this.totalPages = Math.ceil(this.allProducts.length / this.pageSize);
    if (this.totalPages === 0) this.totalPages = 1;

    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.displayedProducts = this.allProducts.slice(startIndex, endIndex);
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePagination();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  get pagesArray() {
    return Array(this.totalPages).fill(0).map((x, i) => i + 1);
  }
}
