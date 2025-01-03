import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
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

  constructor(private http: HttpClient, @Inject(PLATFORM_ID) private platformId: Object) {
    this.loadCart();
  }

  getCart(): Observable<CartItem[]> {
    return this.cartSubject.asObservable();
  }


  addToCart(item: CartItem): void {
    this.http.post<CartItem>(this.apiUrl, item).subscribe(
      () => this.loadCart(),
      (error) => console.error('Error adding item to cart:', error)
    );
  }

  removeFromCart(id: number): void {
    this.http.delete(`${this.apiUrl}/${id}`).subscribe(
      () => this.loadCart(),
      (error) => console.error('Error removing item from cart:', error)
    );
  }


  updateQuantity(id: number, quantity: number): void {
    this.http
      .patch(`${this.apiUrl}/${id}`, { quantity })
      .subscribe(
        () => this.loadCart(),
        (error) => console.error('Error updating quantity:', error)
      );
  }

  loadCart(): void {
    this.http.get<CartItem[]>(this.apiUrl).subscribe(
      (cart) => {
        this.cartSubject.next(cart);
      },
      (error) => {
        console.error('Error fetching cart data:', error);
      }
    );
  }

  saveOrderSummary(data: any): Observable<any> {
    return this.http.post(this.orderSummaryUrl, data);
  }

  // Clear cart.json
  clearCart(): Observable<any> {
    return this.http.delete(this.apiUrl);
  }

  clearOrderSummary(): Observable<any> {
    const url = 'http://localhost:3000/orderSummary'; // Replace with your endpoint
    return this.http.put(url, []); // Replace the contents with an empty array
  }
  

}
