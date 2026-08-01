import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private loggedIn = new BehaviorSubject<boolean>(this.isLoggedIn());

  loggedIn$ = this.loggedIn.asObservable();
  login(username: string, password: string): boolean {
    if (username === 'admin' && password === 'admin123') {
      sessionStorage.setItem('isLoggedIn', 'true');
      this.loggedIn.next(true);

      return true;
    }

    return false;
  }

  logout(): void {
    const cart = sessionStorage.getItem('cart');

    if (cart) {
      sessionStorage.setItem('savedCart', cart);
    }

    sessionStorage.removeItem('cart');
    sessionStorage.removeItem('isLoggedIn');

    this.loggedIn.next(false);
  }

  isLoggedIn(): boolean {
    return sessionStorage.getItem('isLoggedIn') === 'true';
  }
}
