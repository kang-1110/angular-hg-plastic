import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-card',
  imports: [CommonModule],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  @Input() imageUrl: string = 'https://via.placeholder.com/300';
  @Input() name: string = 'Tên sản phẩm';
  @Input() volume: string = '500ml';
  @Input() price: string | number = "Liên hệ";

  constructor(private router: Router) { }

  goToProductDetail() {
    this.router.navigate(['/san-pham', this.name]);
  }
}
