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
    guests: 1,
  };
  isEditMode = false;
  maxTables: number = 100;
  availableTables: number = 0;
  reservations: Reservation[] = [];

  constructor(
    private reservationService: ReservationService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEditMode = true;
      this.reservationService
        .getReservation(id)
        .subscribe((reservation) => (this.reservation = reservation));
    }
    const loggedInEmail = localStorage.getItem('email');
    if (loggedInEmail) {
      this.reservation.email = loggedInEmail;
    }
    this.loadReservations();
  }

  loadReservations(): void {
    this.reservationService.getReservations().subscribe((reservations) => {
      this.reservations = reservations;
      this.calculateAvailableTables();
    });
  }

  calculateAvailableTables(): void {
    const selectedDate = this.getFormattedDate(this.reservation.date);
    const reservedTables = this.reservations
      .filter((r) => r.date === selectedDate && r.id !== this.reservation.id)
      .reduce((sum, r) => sum + r.guests, 0);

    const currentReservationGuests = this.isEditMode
      ? this.reservations.find((r) => r.id === this.reservation.id)?.guests || 0
      : 0;

    this.availableTables = this.maxTables - reservedTables + currentReservationGuests;
  }

  validateTables(): boolean {
    const selectedDate = this.getFormattedDate(this.reservation.date);
    const reservedTables = this.reservations
      .filter((r) => r.date === selectedDate && r.id !== this.reservation.id)
      .reduce((sum, r) => sum + r.guests, 0);

    const currentReservationGuests = this.isEditMode
      ? this.reservations.find((r) => r.id === this.reservation.id)?.guests || 0
      : 0;

    const totalTablesAfterUpdate =
      reservedTables + this.reservation.guests - currentReservationGuests;

    if (totalTablesAfterUpdate > this.maxTables) {
      alert('😐 Oops! All tables are fully reserved for the selected date. Please try another day.');
      return false;
    }
    return true;
  }

  isNameValid(): boolean {
    return /^[A-Za-z ]+$/.test(this.reservation.name || '');
  }

  isEmailValid(): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(this.reservation.email || '');
  }

  isDateValid(): boolean {
    const today = new Date();
    const selectedDate = new Date(this.reservation.date);
    const maxDate = new Date();
    maxDate.setDate(today.getDate() + 30);
    return selectedDate >= today && selectedDate <= maxDate;
  }

  isTimeValid(): boolean {
    const [hours, minutes] = this.reservation.time.split(':').map(Number);
    return (
      (hours >= 10 && hours < 22) ||
      (hours === 22 && minutes === 0) ||
      (hours === 10 && minutes === 0)
    );
  }

  isFormValid(): boolean {
    return (
      this.isNameValid() &&
      this.isEmailValid() &&
      this.isDateValid() &&
      this.isTimeValid() &&
      this.reservation.guests >= 1 &&
      this.reservation.guests <= 20
    );
  }

  getFormattedDate(date: string): string {
    return new Date(date).toISOString().split('T')[0];
  }

  onSubmit(): void {
    if (!this.isFormValid()) {
      alert('🙄 Please ensure all fields are correctly filled.');
      return;
    }

    if (!this.validateTables()) {
      return;
    }

    if (this.isEditMode) {
      this.reservationService
        .updateReservation(this.reservation.id!, this.reservation)
        .subscribe(() => {
          alert('🤩 Your reservation has been successfully updated.');
<<<<<<< HEAD
          this.router.navigate(['/reservation-list']);
=======
          this.router.navigate(['/']);
>>>>>>> 91ac55ac0064eab1530a2cbb0fef4552d2c69a73
        });
    } else {
      this.reservationService
        .createReservation(this.reservation)
        .subscribe(() => {
          alert('🎉Thank you! Your reservation has been successfully made.😊');
<<<<<<< HEAD
          this.router.navigate(['/reservation-list']);
=======
          this.router.navigate(['/']);
>>>>>>> 91ac55ac0064eab1530a2cbb0fef4552d2c69a73
        });
    }
  }

  cancel(): void {
    this.router.navigate(['/reservation-list']);
  }
}
