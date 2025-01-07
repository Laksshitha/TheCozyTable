import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CartComponent } from '../cart/cart.component';
import { CartService } from '../../services/cart.service';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-order-summary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order-summary.component.html',
  styleUrl: './order-summary.component.css'
})
export class OrderSummaryComponent {
  private orderSummaryUrl = 'http://localhost:3000/orderSummary';
  orderSummary: any;
  itemCount: number = 0;
  totalItemsCost: number = 0;
  shippingCost: number = 100; // Example static shipping cost
  taxCollected: number = 0;

  constructor(private cartService: CartService, private router: Router, private http: HttpClient) {
  }
  ngOnInit(): void {
    this.fetchOrderSummary();
  }
  handlePlaceOrder() {
    alert("Order placed")
    this.cartService.clearCart();
  }
  redirectToCart() {
    this.router.navigate(['/cart']);
  }
  fetchOrderSummary(): void {
    this.http.get<any[]>(this.orderSummaryUrl).subscribe(
      (data) => {
        if (data.length > 0) {
          this.orderSummary = data[data.length - 1]; // Ensure the latest order is assigned
          this.calculateOrderDetails(); // Calculate details after fetching
        } else {
          console.error('No orders found in the order summary JSON.');
        }
      },
      (error) => {
        console.error('Error fetching order summary:', error);
      }
    );
  }

  calculateOrderDetails(): void {
    if (this.orderSummary && this.orderSummary.items) {
      this.itemCount = this.orderSummary.items.reduce(
        (total: number, item: any) => total + item.quantity,
        0
      );
      this.totalItemsCost = this.orderSummary.items.reduce(
        (total: number, item: any) => total + item.quantity * item.price,
        0
      );

      if (this.totalItemsCost > 500) {
        this.shippingCost = 0; // Free shipping
      } else {
        this.shippingCost = 100; // Static shipping cost
      }
      this.taxCollected = (this.totalItemsCost + this.shippingCost) * 0.18; // Example tax rate of 18%
    }
  }

}
