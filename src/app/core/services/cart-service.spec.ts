import { TestBed } from '@angular/core/testing';

import { CartService } from './cart-service';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';

describe('CartService', () => {
  let service: CartService;

  beforeEach(async () => {
    sessionStorage.clear();
    await TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideRouter([])],
    });
    service = TestBed.inject(CartService);
  });

  it('should add item to cart', () => {
    const product = {
      id: 1,
    } as any;

    service.addToCart(product);

    expect(service.getQuantity(product)).toBe(1);
  });

  it('should increase quantity', () => {
    const product = {
      id: 1,
    } as any;

    service.addToCart(product);

    service.increaseQuantity(product);

    expect(service.getQuantity(product)).toBe(2);
  });

  it('should decrease quantity', () => {
    const product = {
      id: 1,
    } as any;

    service.addToCart(product);

    service.decreaseQuantity(product);

    expect(service.getQuantity(product)).toBe(0);
  });
});
