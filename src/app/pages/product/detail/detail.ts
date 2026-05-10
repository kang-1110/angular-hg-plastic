import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ProductService, Product } from '../../../services/productService';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './detail.html',
  styleUrl: './detail.css',
})
export class Detail implements OnInit {
  productId: string | null = null;
  isLoading: boolean = true;

  product: Product = {
    id: '',
    name: '',
    type: '',
    capDiameter: '',
    capacity: '',
    price: '',
    photos: [],
  };

  mainImage: string = '';

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.productId = params.get('id');
      console.log('[Detail] productId từ URL:', this.productId);

      if (this.productId) {
        this.getProductDetail(this.productId);
      }
    });
  }

  getProductDetail(id: string) {
    this.isLoading = true;
    this.productService.getProductsById(id).subscribe({
      next: (res) => {
        console.log('[Detail] API trả về:', res);
        this.product = res;
        this.mainImage = res.photos?.[0] || '';
        this.isLoading = false;
        this.cdr.detectChanges(); // Ép Angular cập nhật UI
      },
      error: (err) => {
        console.error('[Detail] Lỗi API:', err);
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  setMainImage(image: string) {
    this.mainImage = image;
  }
}
