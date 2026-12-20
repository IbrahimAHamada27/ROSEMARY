import { TestBed } from '@angular/core/testing';
import { CartService } from './cart.service';

describe('CartService', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  const base = {
    itemId: 'soup-orzo',
    categoryId: 'soups',
    name: 'شوربة لسان عصفور',
    basePrice: 55,
    options: [],
    addons: [],
    note: '',
    qty: 1,
  };

  it('merges identical lines and keeps different choices apart', () => {
    const cart = TestBed.inject(CartService);
    cart.add(base);
    cart.add({ ...base, qty: 2 });
    cart.add({ ...base, note: 'سخنة' });
    expect(cart.lines().length).toBe(2);
    expect(cart.count()).toBe(4);
    expect(cart.subtotal()).toBe(220);
  });

  it('removes a line when qty hits zero and persists to storage', () => {
    const cart = TestBed.inject(CartService);
    cart.add(base);
    const key = cart.lines()[0].key;
    expect(JSON.parse(localStorage.getItem('rosemary-cart-v1')!).length).toBe(1);
    cart.setQty(key, 0);
    expect(cart.lines().length).toBe(0);
  });
});
