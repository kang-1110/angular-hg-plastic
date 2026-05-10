import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Slider } from '../../components/slider/slider';
import { ProductCard } from '../../components/product-card/product-card';
import { RouterLink } from '@angular/router';
import { ProductService, Product } from '../../services/productService';

@Component({
  selector: 'app-home',
  imports: [Slider, ProductCard, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  @ViewChild('productSlider') productSlider!: ElementRef;

  products: any[] = [

  ];

  constructor(private productService: ProductService) { }

  scrollLeft() {
    this.productSlider.nativeElement.scrollBy({ left: -320, behavior: 'smooth' });
  }

  scrollRight() {
    this.productSlider.nativeElement.scrollBy({ left: 320, behavior: 'smooth' });
  }

  isLoading: boolean = true;

  ngOnInit() {
    this.getProducts();
  }

  getProducts() {
    this.isLoading = true;
    this.productService.getProducts(undefined, undefined, true).subscribe({
      next: (res) => {
        this.products = res
          .map(p => ({
            name: p.name,
            volume: p.capacity,
            price: p.price,
            // Đảm bảo imageUrl luôn là một mảng, nếu không có ảnh thì lấy ảnh mặc định
            imageUrl: p.photos && p.photos.length > 0 ? p.photos : ['https://via.placeholder.com/300']
          }));
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
      }
    });
  }
}
