import { Component, inject, OnInit } from '@angular/core';
import { Product } from '../../core/models/product';
import { ProductService } from '../../core/services/product-service';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { CartService } from '../../core/services/cart-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [CurrencyPipe, CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  products: Product[] = [];
  showFeatured = false;
  filteredProducts: Product[] = [];

  private productService = inject(ProductService);
  private cartService = inject(CartService);

  ngOnInit(): void {
    this.loadProducts();
  }
  addToCart(product: Product): void {
    this.cartService.addToCart(product);
  }
  loadProducts(): void {
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data;

        this.filteredProducts = data;
      },
      error: (err) => {
        console.error(err);
      },
    });
  }
  toggleFeatured(event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;

    this.filteredProducts = checked
      ? this.products.filter((product) => product.featured)
      : this.products;
  }
  getQuantity(product: Product): number {
    return this.cartService.getQuantity(product);
  }

  increaseQuantity(product: Product): void {
    this.cartService.increaseQuantity(product);
  }

  decreaseQuantity(product: Product): void {
    this.cartService.decreaseQuantity(product);
  }
}
