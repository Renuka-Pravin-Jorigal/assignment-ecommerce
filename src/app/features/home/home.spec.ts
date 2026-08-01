import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Home } from './home';
import { ProductService } from '../../core/services/product-service';
import { CartService } from '../../core/services/cart-service';
import { of } from 'rxjs';
import { provideRouter } from '@angular/router';

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;

  const productServiceSpy = jasmine.createSpyObj('ProductService', ['getProducts']);
  const cartServiceSpy = jasmine.createSpyObj('CartService', [
    'addToCart',
    'getQuantity',
    'increaseQuantity',
    'decreaseQuantity',
  ]);

  beforeEach(async () => {
    productServiceSpy.getProducts.and.returnValue(of([]));

    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [
        { provide: ProductService, useValue: productServiceSpy },
        { provide: CartService, useValue: cartServiceSpy },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load products', () => {
    const products = [{ id: 1, title: 'Phone', featured: true }];

    productServiceSpy.getProducts.and.returnValue(of(products));

    component.loadProducts();

    expect(component.products.length).toBe(1);
  });

  it('should filter featured products', () => {
    component.products = [
      { id: 1, title: 'A', featured: true } as any,
      { id: 2, title: 'B', featured: false } as any,
    ];

    const event = {
      target: {
        checked: true,
      },
    } as any;

    component.toggleFeatured(event);

    expect(component.filteredProducts.length).toBe(1);
  });

  it('should add product to cart', () => {
    const product = {
      id: 1,
      title: 'Phone',
    } as any;

    component.addToCart(product);

    expect(cartServiceSpy.addToCart).toHaveBeenCalled();
  });
});
