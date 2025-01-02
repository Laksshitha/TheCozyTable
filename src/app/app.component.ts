import { Component } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { CartComponent } from './orders/components/cart/cart.component';
import { OrderSummaryComponent } from './orders/components/order-summary/order-summary.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CartComponent, HttpClientModule, OrderSummaryComponent, RouterModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'AngularProject';
  constructor(private router: Router) {}
  isOrderSummaryPage(): boolean {
    return this.router.url.includes('order-summary');
  }
}
