import { CommonModule } from '@angular/common';
import { Component, HostListener, Inject, PLATFORM_ID } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { FormsModule,NgForm } from '@angular/forms';

@Component({
  selector: 'app-master',
  standalone: true,
  imports: [RouterModule,FormsModule, CommonModule],
  templateUrl: './master.component.html',
  styleUrl: './master.component.css'
})
export class MasterComponent {
  isHeaderShrunk: boolean = false;
  userName: string | null = '';
  userEmail: string | null = '';
  userRole: string | null = '';
  userInitials: string | null = '';
  showMenu: boolean = false;
  isNewsletterSubmitted: boolean = false; // Flag to track newsletter submission
  newsletterEmail: string = ''; // Email for newsletter subscription
  isSubmitted: boolean = false; 

  constructor(@Inject(PLATFORM_ID) private platformId: object, private router: Router) { }

  ngOnInit(): void {
    if (typeof window !== 'undefined' && window.localStorage !== null) {
      this.userName = localStorage.getItem('userName');
      this.userEmail = localStorage.getItem('userEmail');
      this.userRole = localStorage.getItem('userRole');
      this.userInitials = this.getUserInitials(this.userName);
    } else {
      console.warn('localStorage is not initialized or available.');
    }
  }

  getUserInitials(name: string | null): string {
    if (!name) return '';
    const initials = name.split(' ').map(n => n[0]).join('');
    return initials.toUpperCase();
  }

  toggleMenu(): void {
    this.showMenu = !this.showMenu;
  }

  goToProfile(): void {
    this.router.navigate(['/profile']);
  }

  logout(): void {
    alert('You have been logged out!');
    localStorage.clear();
    this.router.navigate(['/login']);
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const scrollPosition = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    this.isHeaderShrunk = scrollPosition > 50;
  }

  onSubmit(form: any): void {
    if (form.valid) {
      console.log('Form submitted successfully', form.value);
      this.isSubmitted = true;  // Show success message
      form.reset();  // Optionally reset the form after successful submission
    } else {
      this.isSubmitted = false;  // Hide success message if form is invalid
    }
  }

  // Resets success message if user changes the input
  onInputChange(): void {
    this.isSubmitted = false;
  }
}
