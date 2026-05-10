// services/product.service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map, delay } from 'rxjs/operators';

export interface Product {
    id: string;
    name: string;
    type?: string;
    price: string | number;
    capDiameter?: string;
    capacity?: string;
    isBestSelling?: boolean;
    photos?: string[];
}

@Injectable({
    providedIn: 'root' // Service này là singleton và có sẵn ở mọi nơi
})
export class ProductService {
    // private apiUrl = 'http://localhost:3000/products';
    private apiUrl = 'https://hg-plastic-json-server.onrender.com/products';

    private http = inject(HttpClient); // Khai báo dependency injection kiểu mới

    // Khác với async/await trả về Promise, Angular trả về Observable
    getProducts(type?: string, capacity?: string, isBestSelling?: boolean): Observable<Product[]> {
        return this.http.get<Product[]>(this.apiUrl).pipe(
            delay(1000),
            map(products => {
                let result = products;
                if (isBestSelling) {
                    result = result.filter(p => p.isBestSelling === true);
                }
                if (type) {
                    result = result.filter(p => p.type === type);
                }
                if (capacity) {
                    result = result.filter(p => p.capacity === capacity);
                }
                return result;
            })
        );
    }

    // Hàm tìm kiếm chung: truyền vào 1 chuỗi, sẽ tự động tìm trong tên, loại hoặc dung tích
    searchProducts(query: string): Observable<Product[]> {
        return this.http.get<Product[]>(this.apiUrl).pipe(
            delay(1000),
            map(products => {
                if (!query || query.trim() === '') {
                    return products;
                }

                // Cắt chuỗi tìm kiếm thành các từ khóa riêng biệt (ví dụ "chai 500ml" -> ["chai", "500ml"])
                const keywords = query.toLowerCase().trim().split(/\s+/);

                return products.filter(p => {
                    // Gom tất cả thông tin của sản phẩm thành 1 chuỗi duy nhất để dễ tìm
                    const productText = [
                        p.name || '',
                        p.type || '',
                        p.capacity || ''
                    ].join(' ').toLowerCase();

                    // Chỉ cần chứa MỘT TRONG CÁC từ khóa là trả về true (logic HOẶC)
                    return keywords.some(keyword => productText.includes(keyword));
                });
            })
        );
    }
    getProductsById(id: string): Observable<Product> {
        return this.http.get<Product>(`${this.apiUrl}/${id}`);
    }
    addProduct(product: Omit<Product, 'id'>): Observable<Product> {
        return this.http.post<Product>(this.apiUrl, product);
    }
    deleteProduct(id: string): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}