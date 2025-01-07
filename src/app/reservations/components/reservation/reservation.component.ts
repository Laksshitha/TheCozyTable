import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';  // Import FormsModule here
import { HttpClient } from '@angular/common/http'; // Import HttpClient
import { ReservationService } from '../../services/reservation.service';
import { Reservation } from '../../models/reservation.model';

@Component({
  selector: 'app-reservation',
  standalone: true,
  templateUrl: './reservation.component.html',
  styleUrls: ['./reservation.component.css'],
  imports: [FormsModule,CommonModule], // Add FormsModule to imports array here
})
export class ReservationComponent {
  reservation: Reservation = {
    name: '',
    numberOfPeople: 0,
    email: '',
    phone: '',
    reservationDate: '',
    reservationTime: '',
    tableType: '', // Initialize this property
    requests: '', // Added this field to match the interface
  };

  constructor(private http: HttpClient) {} // Inject HttpClient
  
  onSubmit() {
    // console.log('Reservation:', this.reservation);
    
    // Send the reservation data to json-server
    this.http.post('http://localhost:3000/reservations', this.reservation)
      .subscribe(response => {
        console.log('Data successfully sent to json-server:', response);
      }, error => {
        console.error('Error while sending data to json-server:', error);
      });
  }
}
