import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { MenuPageComponent } from './menu-page.component';
import { UserService } from '../../services/user.service';
import { CommonModule } from '@angular/common';

describe('MenuPageComponent', () => {
  let component: MenuPageComponent;
  let fixture: ComponentFixture<MenuPageComponent>;
  let mockUserService: any;
  let mockRouter: any;

  beforeEach(() => {
    mockUserService = {
      getMenuItems: jasmine.createSpy('getMenuItems').and.returnValue(of([
        { id: 1, name: 'Pasta', category: 'Italian Cuisine', price: 200 },
        { id: 2, name: 'Tacos', category: 'Mexican Cuisine', price: 150 },
      ])),
      getCartItems: jasmine.createSpy('getCartItems').and.returnValue(of([])),
      updateCartItem: jasmine.createSpy('updateCartItem').and.returnValue(of({})),
      addItemToCart: jasmine.createSpy('addItemToCart').and.returnValue(of({})),
    };

    mockRouter = {
      navigate: jasmine.createSpy('navigate'),
    };

    TestBed.configureTestingModule({
      imports: [CommonModule],
      declarations: [MenuPageComponent],
      providers: [
        { provide: UserService, useValue: mockUserService },
        { provide: Router, useValue: mockRouter },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(MenuPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should fetch menu items on initialization', () => {
    expect(mockUserService.getMenuItems).toHaveBeenCalled();
    expect(component.menuItems.length).toBe(2);
    expect(component.filteredMenuItems.length).toBe(2);
  });

  it('should navigate to Add Menu page', () => {
    component.goToAddMenu();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/add-menu']);
  });

  it('should navigate to Manage Menu page', () => {
    component.goToMenuList();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/menu-list']);
  });

  it('should filter menu items by category', () => {
    component.filterByCategory('Mexican Cuisine');
    expect(component.filteredMenuItems.length).toBe(1);
    expect(component.filteredMenuItems[0].name).toBe('Tacos');
  });

  it('should show all menu items when "All" is selected', () => {
    component.filterByCategory('All');
    expect(component.filteredMenuItems.length).toBe(2);
  });

  it('should filter menu items by search query', () => {
    const mockEvent = { target: { value: 'pa' } } as any;
    component.searchMenu(mockEvent);
    expect(component.filteredMenuItems.length).toBe(1);
    expect(component.filteredMenuItems[0].name).toBe('Pasta');
  });

  it('should display description on calling showDescription', () => {
    spyOn(window, 'alert');
    const description = 'Delicious Italian pasta';
    component.showDescription(description);
    expect(window.alert).toHaveBeenCalledWith(description);
  });

  it('should add a new item to the cart', () => {
    const item = { id: 3, name: 'Pizza', price: 300, image: 'pizza.jpg' };
    mockUserService.getCartItems.and.returnValue(of([]));
    component.addToCart(item);
    expect(mockUserService.addItemToCart).toHaveBeenCalledWith({
      id: 3,
      name: 'Pizza',
      price: 300,
      image: 'pizza.jpg',
      quantity: 1,
    });
  });

  it('should increase the quantity of an existing cart item', () => {
    const item = { id: 1, name: 'Pasta', price: 200, image: 'pasta.jpg' };
    mockUserService.getCartItems.and.returnValue(of([{ id: 1, quantity: 1 }]));
    component.addToCart(item);
    expect(mockUserService.updateCartItem).toHaveBeenCalledWith({
      id: 1,
      quantity: 2,
    });
  });

  it('should handle error when fetching cart items fails', () => {
    spyOn(window, 'alert');
    mockUserService.getCartItems.and.returnValue(throwError(() => new Error('Fetch error')));
    const item = { id: 1, name: 'Pasta', price: 200, image: 'pasta.jpg' };
    component.addToCart(item);
    expect(window.alert).toHaveBeenCalledWith('Failed to fetch cart items.');
  });
});
