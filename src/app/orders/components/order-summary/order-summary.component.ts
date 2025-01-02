import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CartComponent } from '../cart/cart.component';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-order-summary',
  standalone: true,
  imports: [],
  templateUrl: './order-summary.component.html',
  styleUrl: './order-summary.component.css'
})
export class OrderSummaryComponent {
  total : number = 0;

  constructor( private router: Router) {}
  handlePlaceOrder() {}
  redirectToCart() {
    this.router.navigate(['/cart']);
  }
  

}
