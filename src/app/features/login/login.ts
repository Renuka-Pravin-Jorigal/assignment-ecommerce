import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { AuthService } from '../../core/services/auth-service';
import { CartService } from '../../core/services/cart-service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  username = '';
  password = '';

  constructor(
    private authService: AuthService,

    private cartService: CartService,
    private router: Router,
  ) {}

  login() {
    const success = this.authService.login(this.username, this.password);

    if (success) {
      this.cartService.restoreCart();
      Swal.fire({
        icon: 'success',
        title: 'Login Successful',
        timer: 1500,
        showConfirmButton: false,
      });

      this.router.navigate(['/home']);
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Invalid Username or Password',
      });
    }
  }
}
