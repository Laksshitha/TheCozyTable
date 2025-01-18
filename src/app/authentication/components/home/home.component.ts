
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements OnInit {
  userName: string | null = '';
  userEmail: string | null = '';
  userInitials: string | null = '';
  showMenu: boolean = false;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.userName = localStorage.getItem('userName');
    this.userEmail = localStorage.getItem('userEmail');
    this.userInitials = this.getUserInitials(this.userName);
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
}


