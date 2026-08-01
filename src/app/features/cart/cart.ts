import { Component, OnInit } from '@angular/core';
import { CartService } from '../../core/services/cart-service';
import { CartItem } from '../../core/models/cart-item';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart implements OnInit {
  cartItems: CartItem[] = [];

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart() {
    this.cartItems = this.cartService.getCartItems();
  }

  increase(item: CartItem) {
    this.cartService.increaseQuantity(item.product);
    this.loadCart();
  }

  decrease(item: CartItem) {
    this.cartService.decreaseQuantity(item.product);
    this.loadCart();
  }

  remove(item: CartItem) {
    this.cartService.removeItem(item.product.id);
    this.loadCart();
  }

  getCartCount() {
    return this.cartService.getCartCount();
  }

  getTotalAmount() {
    return this.cartService.getTotalAmount();
  }
}
