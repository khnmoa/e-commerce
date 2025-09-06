import { TestBed } from '@angular/core/testing';

import { CartArea } from './cart-area';

describe('CartArea', () => {
  let service: CartArea;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CartArea);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
