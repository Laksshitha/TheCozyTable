import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { Location } from '@angular/common';
import { Renderer2 } from '@angular/core';
import { UserService } from '../../services/user.service';
import { AddMenuComponent } from './add-menu.component';
import { of } from 'rxjs';

class MockUserService {
  addMenuItem() {
    return of({});
  }
}

class MockLocation {
  back() {}
}

describe('AddMenuComponent', () => {
  let component: AddMenuComponent;
  let fixture: ComponentFixture<AddMenuComponent>;
  let mockUserService: MockUserService;
  let mockLocation: MockLocation;

  beforeEach(async () => {
    mockUserService = new MockUserService();
    mockLocation = new MockLocation();

    await TestBed.configureTestingModule({
      declarations: [AddMenuComponent],
      imports: [FormsModule],
      providers: [
        { provide: UserService, useValue: mockUserService },
        { provide: Location, useValue: mockLocation },
        Renderer2,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AddMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should show a warning if item name is empty', () => {
    const form = { valid: true, reset: jasmine.createSpy() };
    component.menu.name = ''; // Empty name
    spyOn(window, 'alert');
    component.onSubmit(form);
    expect(window.alert).toHaveBeenCalledWith('Item name is required');
  });

  it('should show a warning if price is 0 or negative', () => {
    const form = { valid: true, reset: jasmine.createSpy() };
    component.menu.price = 0; // Invalid price
    spyOn(window, 'alert');
    component.onSubmit(form);
    expect(window.alert).toHaveBeenCalledWith('Price must be greater than zero');
  });

  it('should show a warning if category is not selected', () => {
    const form = { valid: true, reset: jasmine.createSpy() };
    component.menu.category = ''; // No category selected
    spyOn(window, 'alert');
    component.onSubmit(form);
    expect(window.alert).toHaveBeenCalledWith('Category is required');
  });

  it('should not show image preview if image URL is invalid', () => {
    const invalidUrls = [
      'https://example.com/image.txt',
      'https://example.com/image'
    ];

    invalidUrls.forEach((url) => {
      component.imageUrl = url;
      component.onImageUrlChange();
      expect(component.imagePreview).toBeNull();
    });
  });

  it('should disable the submit button if form is invalid', () => {
    component.menu.name = ''; // Invalid form field
    component.menu.price = -10; // Invalid price
    fixture.detectChanges();
    const submitButton = fixture.nativeElement.querySelector('button[type="submit"]');
    expect(submitButton.disabled).toBeTrue();
  });

  it('should enable the submit button if form is valid', () => {
    component.menu.name = 'Pasta'; // Valid name
    component.menu.price = 10; // Valid price
    component.menu.category = 'Main Course'; // Valid category
    component.imageUrl = 'https://example.com/image.png'; // Valid image URL
    fixture.detectChanges();
    const submitButton = fixture.nativeElement.querySelector('button[type="submit"]');
    expect(submitButton.disabled).toBeFalse();
  });
});
