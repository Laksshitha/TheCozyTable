import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { CartItem } from '../../models/cart.model';


@Component({
  selector: 'app-cart', // This is the tag you'll use to embed the component
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule], // Import any necessary modules
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css'],
})
export class CartComponent implements OnInit, OnDestroy {
  private unsubscribe$ = new Subject<void>();
  cartItems: CartItem[] = [];
  total: number = 0;

  constructor(@Inject(CartService) private cartService: CartService, private router: Router) {}

  redirectToPayment() {
    this.router.navigate(['/order-summary']);
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  ngOnInit(): void {
    this.cartService.getCart().subscribe((cart) => {
      this.cartItems = cart;
      this.calculateTotal();
    });
  }

  removeItem(id: number) {
    this.cartService.removeFromCart(id);
  }

  updateQuantity(id: number, quantity: number) {
    if (quantity > 0) {
      this.cartService.updateQuantity(id, quantity);
    } else {
      console.warn('Quantity must be greater than zero.');
    }
  }

  calculateTotal() {
    this.total = this.cartItems.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );
  }

  getCurrentDate(): string {
    const today = new Date();
    return today.toISOString().split('T')[0];
  }
  

  placeOrder() {
    const orderSummary = {
      items: this.cartItems.map((item) => ({
        menuId: item.id,
        quantity: item.quantity,
        price: item.price,
      })),
      total: this.total,
      orderDate: this.getCurrentDate(),
    };

    // Save formatted order summary to order-summary.json
    this.cartService.saveOrderSummary(orderSummary).subscribe(() => {
      // Clear cart.json after saving the order summary

      this.cartService.clearCart().subscribe(() => {
        // Clear orderSummary.json
        this.cartService.clearOrderSummary().subscribe(() => {
          console.log('Order Summary cleared successfully');
          // Navigate to another page if necessary
          this.router.navigate(['/order-summary']);
        });
      });

      // this.cartService.clearCart();
      
      this.cartService.clearCart();
      //.subscribe(() => {
        // Navigate to Order Summary page
        this.router.navigate(['/order-summary']);
     // });


    });
    this.redirectToPayment();
  }
}
