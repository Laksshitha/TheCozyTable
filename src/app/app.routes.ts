import { Routes } from '@angular/router';
import { CartComponent } from './orders/components/cart/cart.component';
import { OrderSummaryComponent } from './orders/components/order-summary/order-summary.component';

export const routes: Routes = [
    { path: '', redirectTo: 'cart', pathMatch: 'full' }, // Default route redirects to CartComponent
    { path: 'cart', component: CartComponent },
    { path: 'order-summary', component: OrderSummaryComponent },
  ];
