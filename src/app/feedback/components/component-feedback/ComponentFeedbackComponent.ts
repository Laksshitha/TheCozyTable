import { Component } from '@angular/core';
import { User } from '../../models/user.model'; // Import User model
import { UserService } from '../../services/user.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { map } from 'rxjs/operators'; // Import map for the RxJS operator

@Component({
  selector: 'app-component-feedback',
  standalone: true,
  imports: [FormsModule, CommonModule], // Include CommonModule for directives like *ngFor
  templateUrl: './component-feedback.component.html',
  styleUrls: ['./component-feedback.component.css'],
})
export class ComponentFeedbackComponent {
  user: User = new User(); // Initialize 'user' property
  stars = [1, 2, 3, 4, 5]; // Array representing 5 stars
  hoverRatingValue: number = 0; // Temporary hover rating
  event: KeyboardEvent | undefined;

  constructor(private userService: UserService, private router: Router) {}

  // Method to handle star rating selection
  setRating(value: number): void {
    this.user.rating = value; // Set rating in the user object
  }

  // Method to handle hover effect for star rating
  hoverRating(value: number): void {
    this.hoverRatingValue = value; // Temporarily set hover rating
  }

  // Method to handle form submission
  onSubmit(form: any): void {
    let isValid = true;

    // Check if the required fields are filled
    if (!this.user.name) {
      alert('Name is required!');
      isValid = false;
    }
    if (!this.user.phone) {
      alert('Phone number is required!');
      isValid = false;
    } else if (!this.isPhoneNumberValid(this.user.phone)) {
      alert(
        'Please enter a valid 10-digit phone number! Please do not enter the country code when providing your phone number!'
      );
      isValid = false;
    }
    if (!this.user.email) {
      alert('Email is required!');
      isValid = false;
    } else if (!this.isEmailValid(this.user.email)) {
      alert('Please enter a valid email address!');
      isValid = false;
    }
    if (!this.user.rating) {
      alert('Rating is required!');
      isValid = false;
    }
    if (!this.user.address) {
      alert('Address is required!');
      isValid = false;
    }

    // If fields are valid, check if the email already exists
    if (isValid) {
      // Check if email exists before submitting
      this.userService.checkEmailExistence(this.user.email).subscribe({
        next: (emailExists) => {
          if (emailExists) {
            alert('This email is already in use!');
          } else {
            // Submit the form if email doesn't exist
            this.userService.registerUser(this.user).subscribe({
              next: () => {
                alert('User registered successfully!');
                form.reset();
                this.router.navigate(['/users']);
              },
              error: (err: any) => {
                console.error('Error registering user:', err);
                alert('An error occurred while registering the user.');
              }
            });
          }
        },
        error: (err) => {
          console.error('Error checking email existence:', err);
          alert('An error occurred while checking the email.');
        }
      });
    }
  }
  
          

  // Method to check if the phone number is valid (10 digits)
  isPhoneNumberValid(phone: string): boolean {
    const phonePattern = /^[0-9]{10}$/; // Regex for 10-digit phone number
    return phonePattern.test(phone); // Returns true if valid, false otherwise
  }

  // Method to check if the email format is valid
  isEmailValid(email: string): boolean {
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/; // Regex for valid email format
    return emailPattern.test(email); // Returns true if valid, false otherwise
  }

  // Method to check if the name contains only letters and spaces
  isNameValid(name: string): boolean {
    const namePattern = /^[A-Za-z\s]+$/; // Regex for only letters and spaces
    return namePattern.test(name); // Returns true if valid, false otherwise
  }

  // Method to prevent invalid characters in the name field
  validateNameInput(event: KeyboardEvent): void {
    const regex = /^[A-Za-z\s]*$/; // Only allow letters and spaces

    // Get the input value (i.e., what the user is typing)
    const currentValue = event.target as HTMLInputElement;
    const newValue = currentValue.value;

    // If the value is invalid, prevent the input
    if (!regex.test(newValue)) {
      // Block the input if it's not valid
      event.preventDefault();
      alert('Only letters and spaces are allowed in the name!');
    }
  }
  
}
