import { TestBed } from '@angular/core/testing';

import { AuthService } from './auth-service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});

    service = TestBed.inject(AuthService);
  });

  it('should login successfully', () => {
    expect(service.login('admin', 'admin123')).toBeTrue();
  });

  it('should fail for invalid credentials', () => {
    expect(service.login('abc', '123')).toBeFalse();
  });
});
