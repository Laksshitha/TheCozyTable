import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { provideHttpClient } from '@angular/common/http';
import { Route, provideRouter } from '@angular/router';
import { CartComponent } from './app/orders/components/cart/cart.component';
import { OrderSummaryComponent } from './app/orders/components/order-summary/order-summary.component';
import { CommonModule } from '@angular/common';
import { importProvidersFrom } from '@angular/core';
import { routes } from './app/app.routes';

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(),
    provideRouter(routes),
    importProvidersFrom(CommonModule) // <-- Add this line to provide HttpClient
  ],
}).catch((err) => console.error(err));
