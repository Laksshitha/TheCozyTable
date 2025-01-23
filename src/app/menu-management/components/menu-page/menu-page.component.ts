import { Component, HostBinding, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { CartService } from '../../../orders/services/cart.service';
@Component({
  selector: 'app-menu-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu-page.component.html',
  styleUrls: ['./menu-page.component.css'],
})
export class MenuPageComponent implements OnInit {
  menuItems: any[] = []; // All menu items fetched from the backend
  filteredMenuItems: any[] = []; // Menu items filtered based on search or category
  showAdminButtons: boolean = false; // Show admin buttons if the user is an admin

  constructor(private router: Router, private userService: UserService, private cartService : CartService) {}

  ngOnInit(): void {
    // Retrieve role from localStorage and check if it's admin
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      // Retrieve role from localStorage and check if it's admin
      const userRole = localStorage.getItem('userRole');
      if (userRole === 'Admin') {
        this.showAdminButtons = true; // Show admin-specific buttons
      }
    }


    // Fetch menu items on component initialization
    this.userService.getMenuItems().subscribe(
      (items) => {
        this.menuItems = items;
        this.filteredMenuItems = items; // Initially, show all items
      },
      (error) => {
        console.error('Error fetching menu items:', error);
        alert('Failed to fetch menu items.');
      }
    );
  }

  // Navigate to Add Menu
  goToAddMenu(): void {
    this.router.navigate(['/menu-add']);
  }

  // Navigate to Menu List
  goToMenuList(): void {
    this.router.navigate(['/menu-list']);
  }

  // Navigate to Cart
  goToCart(): void {
    this.router.navigate(['/cart']);
  }

  // Filter menu items by category
  filterByCategory(category: string): void {
    if (category === 'All') {
      this.filteredMenuItems = this.menuItems; // Show all items
    } else {
      this.filteredMenuItems = this.menuItems.filter(
        (item) => item.category === category
      );
    }
  }

  // Search menu items by name
  searchMenu(event: Event): void {
    const input = event.target as HTMLInputElement; // Cast to HTMLInputElement
    const query = input.value.toLowerCase();
    this.filteredMenuItems = this.menuItems.filter((item) =>
      item.name.toLowerCase().includes(query)
    );
  }

  // Display the description of the food item
  showDescription(description: string): void {
    alert(description); // Replace with a modal if needed
  }

  // Add item to cart
  addToCart(item: any): void {
    this.cartService.addToCart(item);
    // const userId = localStorage.getItem('userId');

    // this.userService.getCartItems().subscribe(
    //   (cartItems: any[]) => {
    //     const existingItem = cartItems.find(
    //       (cartItem) => cartItem.id === item.id
    //     );

    //     if (existingItem) {
    //       // Item already exists, increase its quantity
    //       existingItem.quantity += 1;

    //       this.userService.updateCartItem(existingItem).subscribe(
    //         (response) => {
    //           alert(
    //             `The quantity of ${item.name} has been increased to ${existingItem.quantity}!`
    //           );
    //           console.log('Cart Item Updated:', response);
    //         },
    //         (error) => {
    //           console.error('Error updating cart item:', error);
    //           alert('Failed to update the item in the cart.');
    //         }
    //       );
    //     } else {
    //       // Item does not exist, add it to the cart
    //       const cartItem = {
    //         id: item.id,
    //         name: item.name,
    //         price: item.price,
    //         image: item.image,
    //         quantity: 1, // Default quantity is 1
    //       };

    //       this.userService.addItemToCart(cartItem).subscribe(
    //         (response) => {
    //           alert(`${item.name} has been added to the cart!`);
    //           console.log('Cart Item Added:', response);
    //         },
    //         (error) => {
    //           console.error('Error adding to cart:', error);
    //           alert('Failed to add the item to the cart.');
    //         }
    //       );
    //     }
    //   },
    //   (error) => {
    //     console.error('Error fetching cart items:', error);
    //     alert('Failed to fetch cart items.');
    //   }
    // );
  }
}
