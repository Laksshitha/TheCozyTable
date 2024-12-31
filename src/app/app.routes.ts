import { Routes } from '@angular/router';
import { ReservationComponent } from './reservations/components/reservation/reservation.component';
import { CartComponent } from './orders/components/cart/cart.component';
import { OrderSummaryComponent } from './orders/components/order-summary/order-summary.component';

// Added by springbaord mentor
export const routes: Routes = [
    { path: 'reservation', component: ReservationComponent },
    { path: '', redirectTo: '/reservation', pathMatch: 'full' },
    { path: 'cart', component: CartComponent },
    { path: 'order', component: OrderSummaryComponent }
];
