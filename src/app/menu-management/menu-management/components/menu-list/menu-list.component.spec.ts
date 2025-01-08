import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MenuListComponent } from './menu-list.component';
import { UserService } from '../../services/user.service';
import { Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { of, throwError } from 'rxjs';

describe('MenuListComponent', () => {
  let component: MenuListComponent;
  let fixture: ComponentFixture<MenuListComponent>;
  let userServiceMock: jasmine.SpyObj<UserService>;
  let locationMock: jasmine.SpyObj<Location>;

  beforeEach(async () => {
    userServiceMock = jasmine.createSpyObj('UserService', ['getMenuItems', 'updateMenuItem', 'deleteMenuItem']);
    locationMock = jasmine.createSpyObj('Location', ['back']);

    await TestBed.configureTestingModule({
      imports: [FormsModule, CommonModule],
      declarations: [MenuListComponent],
      providers: [
        { provide: UserService, useValue: userServiceMock },
        { provide: Location, useValue: locationMock },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MenuListComponent);
    component = fixture.componentInstance;

    // Mock menu items data
    userServiceMock.getMenuItems.and.returnValue(
      of([
        {
          id: 1,
          name: 'Pizza',
          category: 'Food',
          price: 200,
          availability: true,
          description: 'Delicious pizza',
          image: 'pizza.jpg',
        },
      ])
    );

    fixture.detectChanges(); // Trigger component initialization
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should load menu items on initialization', () => {
    expect(userServiceMock.getMenuItems).toHaveBeenCalled();
    expect(component.menuItems.length).toBe(1);
    expect(component.menuItems[0].name).toBe('Pizza');
  });

  it('should toggle night mode', () => {
    expect(component.isNightMode).toBeFalse();
    component.toggleMode();
    expect(component.isNightMode).toBeTrue();
    component.toggleMode();
    expect(component.isNightMode).toBeFalse();
  });

  it('should call goBack() and navigate back', () => {
    component.goBack();
    expect(locationMock.back).toHaveBeenCalled();
  });

  it('should edit a menu item', () => {
    const menuItem = component.menuItems[0];
    component.editMenuItem(menuItem);
    expect(component.editingMenuId).toBe(menuItem.id);
    expect(component.tempMenuData).toEqual(menuItem);
  });

  it('should save a menu item', () => {
    const menuItem = component.menuItems[0];
    const updatedMenu = { ...menuItem, name: 'Updated Pizza' };
    component.editMenuItem(menuItem);

    userServiceMock.updateMenuItem.and.returnValue(of(updatedMenu));

    component.tempMenuData.name = 'Updated Pizza';
    component.saveMenuItem();

    expect(userServiceMock.updateMenuItem).toHaveBeenCalledWith(String(menuItem.id), updatedMenu);
    expect(component.editingMenuId).toBeNull();
  });

  it('should handle save menu item error', () => {
    const menuItem = component.menuItems[0];
    component.editMenuItem(menuItem);

    userServiceMock.updateMenuItem.and.returnValue(throwError(() => new Error('Update failed')));

    component.tempMenuData.name = 'Updated Pizza';
    component.saveMenuItem();

    expect(userServiceMock.updateMenuItem).toHaveBeenCalled();
    expect(component.editingMenuId).toBe(menuItem.id); // Should not reset on error
  });

  it('should delete a menu item', () => {
    const menuItem = component.menuItems[0];
    userServiceMock.deleteMenuItem.and.returnValue(of(undefined));

    component.deleteMenuItem(menuItem.id);
    expect(userServiceMock.deleteMenuItem).toHaveBeenCalledWith(String(menuItem.id));
  });

  it('should handle delete menu item error', () => {
    const menuItem = component.menuItems[0];
    userServiceMock.deleteMenuItem.and.returnValue(throwError(() => new Error('Delete failed')));

    component.deleteMenuItem(menuItem.id);
    expect(userServiceMock.deleteMenuItem).toHaveBeenCalled();
  });

  it('should cancel editing', () => {
    component.editingMenuId = 1;
    component.tempMenuData = { name: 'Test' };
    component.cancelEdit();

    expect(component.editingMenuId).toBeNull();
    expect(component.tempMenuData).toEqual({});
  });
});
