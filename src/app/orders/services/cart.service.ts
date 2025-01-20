import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject, Observable, catchError, throwError } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { CartItem } from '../models/cart.model';




@Injectable({
  providedIn: 'root',
})
export class CartService {
  private cart: CartItem[] = [];
  private apiUrl = 'http://localhost:3000/CartItems';
  private orderSummaryUrl = 'http://localhost:3000/orderSummary';
  private cartSubject = new BehaviorSubject<CartItem[]>([]);

  constructor(private http: HttpClient) {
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
  
  

}
