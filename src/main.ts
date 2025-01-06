import { bootstrapApplication } from '@angular/platform-browser';
import { Component } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { importProvidersFrom } from '@angular/core';
import { ReservationListComponent } from './app/components/reservation-list/reservation-list.component';
import { ReservationFormComponent } from './app/components/reservation-form/reservation-form.component';

const routes: Routes = [
  { path: '', component: ReservationListComponent },
  { path: 'add', component: ReservationFormComponent },
  { path: 'edit/:id', component: ReservationFormComponent }
];

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule],
  template: `
    <div class="app-container">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: []
})
export class App {}

bootstrapApplication(App, {
  providers: [
    importProvidersFrom(RouterModule.forRoot(routes)),
    importProvidersFrom(HttpClientModule)
  ]
});