import { Routes } from '@angular/router';
import { ReservationComponent } from './reservations/components/reservation/reservation.component';
import { CartComponent } from './orders/components/cart/cart.component';
import { OrderSummaryComponent } from './orders/components/order-summary/order-summary.component';

// Added and maintained by springbaord mentor
export const routes: Routes = [
    // Team 1

    // Team 2

    // Team 3
    { path: 'reservation', component: ReservationComponent },
    { path: '', redirectTo: '/reservation', pathMatch: 'full' },
    // Team 4
    { path: 'cart', component: CartComponent },
    { path: 'order', component: OrderSummaryComponent }
    // Team 5
];
