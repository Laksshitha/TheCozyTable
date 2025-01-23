import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject, Observable, catchError, map, throwError } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { CartItem } from '../models/cart.model';




@Injectable({
  providedIn: 'root',
})
export class CartService {
  private cart: CartItem[] = [];
  private apiUrl = 'http://localhost:3000/cartItems';
  private orderSummaryUrl = 'http://localhost:3000/orderSummary';
  private cartSubject = new BehaviorSubject<CartItem[]>([]);

  constructor(private http: HttpClient, private router: Router,) {
    this.loadCart();
  }

  getCart(): Observable<CartItem[]> {
    return this.cartSubject.asObservable();
  }

  removeFromCart(id: string): void {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      console.error('No user ID found in localStorage.');
      return;
    }
  
    // Fetch the user's cart by userId
    this.http.get<any[]>(`${this.apiUrl}?userId=${userId}`).subscribe(
      (cartData) => {
        const userCart = cartData[0]; 
  
        if (userCart) {
          // Filter out the item to be removed from the cart
          userCart.items = userCart.items.filter((item: CartItem) => item.id !== id);
  
          // Update the cart with the remaining items
          this.http.put(`${this.apiUrl}/${userCart.id}`, userCart).subscribe(
            () => {
              console.log('Item removed from cart successfully');
              this.loadCart(); // Reload the cart after updating
            },
            (error) => console.error('Error removing item from cart:', error)
          );
        }
      },
      (error) => console.error('Error fetching cart data:', error)
    );
  }

  updateQuantity(id: string, quantity: number): void {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      console.error('No user ID found in localStorage.');
      return;
    }
  
    // Fetch the user's cart by userId
    this.http.get<any[]>(`${this.apiUrl}?userId=${userId}`).subscribe(
      (cartData) => {
        const userCart = cartData[0];
  
        if (userCart) {
          const itemToUpdate = userCart.items.find((item: CartItem) => item.id === id);
  
          if (itemToUpdate) {
            itemToUpdate.quantity = quantity;
            this.http.put(`${this.apiUrl}/${userCart.id}`, userCart).subscribe(
              () => {
                console.log('Item quantity updated successfully');
                this.loadCart(); 
              },
              (error) => console.error('Error updating item quantity:', error)
            );
          }
        }
      },
      (error) => console.error('Error fetching cart data:', error)
    );
  }
  
  addToCart(item: any): void {
    const userId = localStorage.getItem('userId');
  
    if (!userId) {
      console.error('No user ID found in localStorage.');
      return;
    }
  
    // Fetch the user's cart by userId
    this.http.get<any[]>(`${this.apiUrl}?userId=${userId}`).subscribe(
      (cartData) => {
        const userCart = cartData[0]; // Assuming there's only one cart per user
  
        if (userCart) {
          // Check if the item already exists in the user's cart
          const existingItem = userCart.items.find((cartItem: CartItem) => cartItem.id === item.id);
  
          if (existingItem) {
            // Item already exists, increase its quantity
            existingItem.quantity += 1;
  
            // Update the cart with the modified quantity
            this.http.put(`${this.apiUrl}/${userCart.id}`, userCart).subscribe(
              () => {
                console.log(`Quantity updated for item: ${item.name}`);
                this.loadCart(); // Reload the cart after the update
              },
              (error) => console.error('Error updating item quantity:', error)
            );
          } else {
            // Item does not exist, add it to the cart
            const CartItem: any = {
              id: item.id,
              name: item.name,
              price: item.price,
              image: item.image,
              quantity: 1, // Default quantity is 1
            };
  
            userCart.items.push(CartItem); // Add the new item to the cart
  
            // Update the cart with the new item
            this.http.put(`${this.apiUrl}/${userCart.id}`, userCart).subscribe(
              () => {
                console.log(`${item.name} added to the cart successfully`);
                this.loadCart(); // Reload the cart after adding
                alert(`${item.name} has been added to the cart!`);
              },
              (error) => {
                console.error('Error adding item to cart:', error);
                alert('Failed to add the item to the cart.');
              }
            );
          }
        } else {
          // If the cart does not exist (this case is unlikely), create a new cart
          const newCart = {
            userId: userId,
            items: [
              {
                id: item.id,
                name: item.name,
                price: item.price,
                image: item.image,
                quantity: 1,
              },
            ],
          };
  
          // POST request to create a new cart
          this.http.post(this.apiUrl, newCart).subscribe(
            () => {
              console.log(`${item.name} added to a new cart successfully`);
              this.loadCart(); // Reload the cart after creating a new one
              alert(`${item.name} has been added to the cart!`);
            },
            (error) => {
              console.error('Error creating new cart:', error);
              alert('Failed to add the item to the cart.');
            }
          );
        }
      },
      (error) => {
        console.error('Error fetching cart data:', error);
        alert('Failed to fetch cart data.');
      }
    );
  }
  loadCart(): void {

    const userId = localStorage.getItem('userId');
    if (!userId) {
      console.error('No user ID found in localStorage.');
      this.cartSubject.next([]);
      return;
    }

    this.http.get<any[]>(this.apiUrl).subscribe(
      (data) => {
        const userCart = data.find((cart) => cart.userId === userId);
        this.cartSubject.next(userCart?.items || []); // Set cart items or an empty array
      },
      (error) => {
        console.error('Error fetching cart data:', error);
      }
    );
  }

  saveOrderSummary(data: any): Observable<any> {
    return this.http.post(this.orderSummaryUrl, data);
  }

  clearCart(): void {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      console.error('No user ID found in localStorage.');
      return;
    }
  
    this.http.get<any[]>(`${this.apiUrl}?userId=${userId}`).subscribe(
      (cartData) => {
        const userCart = cartData[0]; 
  
        if (userCart && userCart.items.length > 0) {
          console.log('Clearing cart for user:', userId);
          this.http.delete(`${this.apiUrl}/${userCart.id}`).subscribe(
            () => {

              const clearedCart = { userId: userCart.userId, items: [] };
              this.http.post(this.apiUrl, clearedCart).subscribe(
                () => {
                  console.log('Cart cleared successfully');
                  this.cartSubject.next([]); 
                },
                (error) => console.error('Error creating empty cart after clearing:', error)
              );
            },
            (error) => console.error('Error clearing cart items:', error)
          );
        } else {
          console.warn('No items found in cart to clear.');
        }
      },
      (error) => console.error('Error fetching user cart:', error)
    );
  }

  PlaceOrder(orderData : any){
    this.http.post(this.orderSummaryUrl, orderData).subscribe(
      () => {
        alert('Order placed successfully!');
        this.clearCart();
        this.router.navigate(['/order-summary']);
      },
      (error) => {
        console.error('Error placing order:', error);
      }
    );
  }

  fetchOrderSummary(): Observable<CartItem[]> {
    const userId = localStorage.getItem('userId');
    
    if (!userId) {
      console.error('No user ID found in localStorage.');
      return throwError('No user ID found in localStorage.');
    }
  
    return this.http.get<any[]>(`${this.apiUrl}?userId=${userId}`).pipe(
      map((data) => {
        const userCart = data[0];
        return userCart ? userCart.items : []; // Return cart items or empty array
      }),
      catchError((error) => {
        console.error('Error fetching order summary:', error);
        return throwError(error);
      })
    );
  }

}
