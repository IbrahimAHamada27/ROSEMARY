import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { MenuService } from './core/services/menu.service';
import { ProductViewService } from './core/services/product-view.service';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render header and footer without cart drawer', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-header')).toBeTruthy();
    expect(compiled.querySelector('app-footer')).toBeTruthy();
    expect(compiled.querySelector('app-cart-drawer')).toBeFalsy();
  });

  it('should load real Rosemary Kitchen menu categories and items', () => {
    const menu = TestBed.inject(MenuService);
    expect(menu.categories().length).toBeGreaterThan(15);
    expect(menu.items().length).toBeGreaterThan(100);
  });

  it('should open and close product quick-view modal', () => {
    const menu = TestBed.inject(MenuService);
    const view = TestBed.inject(ProductViewService);
    const item = menu.getItemById('soup-orzo')!;
    view.openProductModal(item);
    expect(view.activeProductModal()?.id).toBe('soup-orzo');
    view.closeProductModal();
    expect(view.activeProductModal()).toBeNull();
  });
});
