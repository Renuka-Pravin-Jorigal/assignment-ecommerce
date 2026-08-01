import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart-service';
import { AuthService } from '../../core/services/auth-service';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  isLoggedIn = false;
  constructor(
    private authService: AuthService,
    private cartService: CartService,
    private router: Router,
  ) {}

  cartCount = 0;
  ngOnInit(): void {
    this.authService.loggedIn$.subscribe((status) => {
      this.isLoggedIn = status;
    });
    this.cartService.cart$.subscribe(() => {
      this.cartCount = this.cartService.getCartCount();
    });
  }
  logout() {
    this.authService.logout();
    this.cartService.clearCart();
    this.router.navigate(['/home']);
  }
}
