import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../models/product';
import { CartItem } from '../models/cart-item';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private cartItems: CartItem[] = [];

  private cartSubject = new BehaviorSubject<CartItem[]>([]);

  cart$ = this.cartSubject.asObservable();

  constructor() {
    this.loadCart();
  }

  private loadCart(): void {
    const cart = sessionStorage.getItem('cart');

    if (cart) {
      this.cartItems = JSON.parse(cart);
      this.cartSubject.next(this.cartItems);
    }
  }

  private saveCart(): void {
    sessionStorage.setItem('cart', JSON.stringify(this.cartItems));
    this.cartSubject.next(this.cartItems);
  }

  addToCart(product: Product): void {
    const item = this.cartItems.find((x) => x.product.id === product.id);

    if (item) {
      item.quantity++;
    } else {
      this.cartItems.push({
        product,
        quantity: 1,
      });
    }

    this.saveCart();
  }
  getQuantity(product: Product): number {
    const item = this.cartItems.find((x) => x.product.id === product.id);

    return item ? item.quantity : 0;
  }

  increaseQuantity(product: Product): void {
    this.addToCart(product);
  }

  decreaseQuantity(product: Product): void {
    const item = this.cartItems.find((x) => x.product.id === product.id);

    if (!item) return;

    item.quantity--;

    if (item.quantity === 0) {
      this.cartItems = this.cartItems.filter((x) => x.product.id !== product.id);
    }

    this.saveCart();
  }
  getCartCount(): number {
    return this.cartItems.reduce((total, item) => total + item.quantity, 0);
  }

  getTotalAmount(): number {
    return this.cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0);
  }
  getCartItems(): CartItem[] {
    return this.cartItems;
  }
  removeItem(productId: number): void {
    this.cartItems = this.cartItems.filter((item) => item.product.id !== productId);

    this.saveCart();
  }
  clearCart(): void {
    this.cartItems = [];

    sessionStorage.removeItem('cart');

    this.cartSubject.next(this.cartItems);
  }
  restoreCart(): void {
    const savedCart = sessionStorage.getItem('savedCart');

    if (savedCart) {
      this.cartItems = JSON.parse(savedCart);

      sessionStorage.setItem('cart', savedCart);
    } else {
      this.cartItems = [];
    }

    this.cartSubject.next(this.cartItems);
  }
}
