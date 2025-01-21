import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReservationService } from '../../services/reservation.service';
import { Reservation } from '../../models/reservation.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-reservation-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './reservation-list.component.html',
  styleUrls: ['./reservation-list.component.css'],
})
export class ReservationListComponent implements OnInit {
<<<<<<< HEAD
  reservations: Reservation[] = []; 

  email: string | null = null; // Logged-in user's email
  userRole: string | null = null; // Logged-in user's role (Admin or Customer)
  userId: string | null = null; // Logged-in user's ID

=======
  reservations: Reservation[] = []; // List of reservations
  email: string | null = null; // Logged-in user's email
  userRole: string | null = null; // Logged-in user's role (Admin or Customer)
  userId: string | null = null; // Logged-in user's ID

>>>>>>> 91ac55ac0064eab1530a2cbb0fef4552d2c69a73
  constructor(private reservationService: ReservationService) {}

  ngOnInit(): void {
    // Retrieve email, userRole, and userId from localStorage
    this.email = localStorage.getItem('email');
    this.userRole = localStorage.getItem('userRole');
    this.userId = localStorage.getItem('userId');

    // If email and userRole exist, load reservations
    if (this.email && this.userRole) {
      this.loadReservations();
    } else {
      alert('You are not logged in. Please log in to view reservations.');
    }
  }

  // Load reservations based on user role
  loadReservations(): void {
    if (this.userRole === 'Admin') {
      // Admin: Fetch all reservations
      this.reservationService.getAllReservations().subscribe((reservations) => {
        this.reservations = reservations;
<<<<<<< HEAD
       
=======
>>>>>>> 91ac55ac0064eab1530a2cbb0fef4552d2c69a73
      });
    } else if (this.userRole === 'Customer') {
      // Customer: Fetch reservations by email or userId
      this.reservationService
        .getReservationsByEmailOrUserId(this.email!, this.userId!)
        .subscribe((reservations) => {
          this.reservations = reservations;
        });
<<<<<<< HEAD
     
=======
>>>>>>> 91ac55ac0064eab1530a2cbb0fef4552d2c69a73
    }
  }
  

<<<<<<< HEAD

=======
>>>>>>> 91ac55ac0064eab1530a2cbb0fef4552d2c69a73
  // Delete a reservation by its ID
  deleteReservation(id?: number): void {
    if (!id) return;
    if (confirm('Are you sure you want to delete this reservation?')) {
      this.reservationService.deleteReservation(id).subscribe(() => {
        this.loadReservations(); // Reload reservations after deletion
      });
    }
  }
}
