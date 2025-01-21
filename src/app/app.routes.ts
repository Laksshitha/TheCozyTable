import { Routes } from '@angular/router';
import { CartComponent } from './orders/components/cart/cart.component';
import { OrderSummaryComponent } from './orders/components/order-summary/order-summary.component';
import { MenuPageComponent } from './menu-management/components/menu-page/menu-page.component';
import { AddMenuComponent } from './menu-management/components/add-menu/add-menu.component';
import { MenuListComponent } from './menu-management/components/menu-list/menu-list.component';
import { ComponentFeedbackComponent } from './feedback/components/component-feedback/ComponentFeedbackComponent';
import { UserListComponent } from './feedback/components/user-list/user-list.component';
import { LoginComponent } from './authentication/components/login/login.component';
import { SignupComponent } from './authentication/components/signup/signup.component';
import { HomeComponent } from './authentication/components/home/home.component';
import { ReservationFormComponent } from './reservations/components/reservation-form/reservation-form.component';
import { ReservationListComponent } from './reservations/components/reservation-list/reservation-list.component';
import { ProfileComponent } from './authentication/components/profile/profile.component';
import { AdminDashboardComponent } from './dashboard/components/admin-dashboard/admin-dashboard.component';
import { CustomerDashboardComponent } from './dashboard/components/customer-dashboard/customer-dashboard.component';
import { MasterComponent } from './core/master/master.component';

// Added and maintained by springbaord mentor
export const routes: Routes = [
    // Team 1
    { path: 'login', component: LoginComponent },
    { path: '', redirectTo: '/login', pathMatch: 'full' },
    { path: 'signup', component: SignupComponent },
    { path: '', component: MasterComponent,
        children: [
            { path: 'home-test', component: HomeComponent },
            { path: 'profile', component: ProfileComponent },
            // Team 2
            { path: 'reservation-list', component: ReservationListComponent },
            { path: 'edit/:id', component: ReservationFormComponent }, 
            { path: 'add', component: ReservationFormComponent }, 
            // Team 3
            { path: 'menu', component: MenuPageComponent },
            { path: 'menu-add', component: AddMenuComponent },
            { path: 'menu-list', component: MenuListComponent },
            // Dashboard
            { path: 'admin-dashboard', component: AdminDashboardComponent },
            { path: 'customer-dashboard', component: CustomerDashboardComponent },
            // Team 4
            { path: 'cart', component: CartComponent },
            { path: 'order-summary', component: OrderSummaryComponent },
            // Team 5
            { path: 'feedback', component: ComponentFeedbackComponent },
            { path: 'feedback-list', component: UserListComponent }     
        ],
      },
   
];
