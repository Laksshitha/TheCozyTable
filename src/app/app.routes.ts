import { Routes } from '@angular/router';
import { ReservationComponent } from './reservations/components/reservation/reservation.component';
import { CartComponent } from './orders/components/cart/cart.component';
import { OrderSummaryComponent } from './orders/components/order-summary/order-summary.component';
import { MenuPageComponent } from './menu-management/components/menu-page/menu-page.component';
import { AddMenuComponent } from './menu-management/components/add-menu/add-menu.component';
import { MenuListComponent } from './menu-management/components/menu-list/menu-list.component';
import { ComponentFeedbackComponent } from './feedback/components/component-feedback/ComponentFeedbackComponent';
import { UserListComponent } from './feedback/components/user-list/user-list.component';

// Added and maintained by springbaord mentor
export const routes: Routes = [
    // Team 1

    // Team 2
    { path: 'reservation', component: ReservationComponent },
    { path: '', redirectTo: '/reservation', pathMatch: 'full' },
    // Team 3
    { path: 'menu', component: MenuPageComponent },
    { path: 'menu-add', component: AddMenuComponent },
    { path: 'menu-list', component: MenuListComponent },
    // Team 4
    { path: 'cart', component: CartComponent },
    { path: 'order-summary', component: OrderSummaryComponent },
    // Team 5
    { path: 'feedback', component: ComponentFeedbackComponent },
    { path: 'feedback-list', component: UserListComponent }
];
