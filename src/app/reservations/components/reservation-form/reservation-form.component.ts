import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ReservationService } from '../../services/reservation.service';
import { Reservation } from '../../models/reservation.model';

@Component({
  selector: 'app-reservation-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reservation-form.component.html',
  styleUrls: ['./reservation-form.component.css'],
  
})
 
export class ReservationFormComponent implements OnInit {
  reservation: Reservation = {
    name: '',
    email: '',
    date: '',
    time: '',
    phone: '',
    requests: '',
    tableType: '',
    guests: 1
  };
  isEditMode = false;

  constructor(
    private reservationService: ReservationService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEditMode = true;
      this.reservationService.getReservation(id)
        .subscribe(reservation => this.reservation = reservation);
    }
  }

  // Name validation
  isNameValid(): boolean {
    return /^[A-Za-z ]+$/.test(this.reservation.name || '');
  }

  // Email validation
  isEmailValid(): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(this.reservation.email || '');
  }

  // Guests validation
  isGuestsValid(): boolean {
    return this.reservation.guests >= 2 && this.reservation.guests <= 20;
  }

  // Form validity check
  isFormValid(): boolean {
    return this.isNameValid() && this.isEmailValid() && this.isGuestsValid();
  }

  onSubmit(): void {
    if (!this.reservation.email.match(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/)) {
      alert('Please enter a valid email address.');
      return;
    }
  
    // Proceed with form submission
    if (this.isEditMode) {
      this.reservationService.updateReservation(this.reservation.id!, this.reservation)
        .subscribe(() => this.router.navigate(['/']));
    } else {
      this.reservationService.createReservation(this.reservation)
        .subscribe(() => this.router.navigate(['/']));
    }
  }
  

  cancel(): void {
    this.router.navigate(['/']);
  }
}
