import { HttpClientModule } from '@angular/common/http'; // Import here
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReservationComponent } from './reservations/components/reservation/reservation.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReservationComponent, HttpClientModule], // Add HttpClientModule here
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'My Angular App';
}
