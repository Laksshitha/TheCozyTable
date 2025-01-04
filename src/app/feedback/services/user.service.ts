import { Injectable } from '@angular/core';
import { User } from '../models/user.model';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  // sendReply(replyData: { userId: string; message: string; }) {
  //   throw new Error('Method not implemented.');
  // }
  
  private apiUrl = 'http://localhost:3000/users'; // Replace with your JSON server URL
  userService: any;
  // userList: {
  //   showReplies: boolean; // Initialize showReplies state for each user
  //   id: any; name: string; email: string; phone: string; password: string; address: string; feedback: string; rating: number; replies: any;
  // }[];
  errorMessage: string | undefined;

  constructor(private http: HttpClient) {}

  // Register a new user
  registerUser(user: User): Observable<any> {
    return this.http.post(this.apiUrl, user).pipe(
      catchError(error => {
        console.error('Error occurred while registering user:', error);
        return throwError(() => new Error('Registration failed. Please try again.'));
      })
    );
  }

  // Fetch all users
  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      catchError(error => {
        console.error('Error occurred while fetching users:', error);
        return throwError(() => new Error('Failed to load users.'));
      })
    );
  }
 

  // Delete a user by ID
  deleteUser(userId: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${userId}`).pipe(
      catchError(error => {
        console.error('Error occurred while deleting user:', error);
        return throwError(() => new Error('Failed to delete the user.'));
      })
    );
  }

  // Update a user (Edit)
  updateUser(userId: any, user: Partial<User>): Observable<any> {
    return this.http.put(`${this.apiUrl}/${userId}`, user).pipe(
      catchError(error => {
        console.error('Error occurred while updating user:', error);
        return throwError(() => new Error('Failed to update user.'));
      })
    );
  }
  sendReply(userId: string, replyMessage: string): Observable<any> {
    const reply = { message: replyMessage, timestamp: new Date().toLocaleString() };
  
    // Fetch user, update replies, and persist the change
    return this.http.get<User>(`${this.apiUrl}/${userId}`).pipe(
      switchMap((user) => {
        const updatedReplies = [...(user.replies || []), reply];
        return this.http.patch(`${this.apiUrl}/${userId}`, { replies: updatedReplies });
      }),
      catchError((error) => {
        console.error('Error sending reply:', error);
        return throwError(() => new Error('Failed to send reply.'));
      })
    );
  }
  
  
  checkEmailExistence(email: string): Observable<boolean> {
    return this.http.get<any[]>(`${this.apiUrl}?email=${email}`).pipe(
      map(users => users.length > 0),
      catchError(error => {
        console.error('Error checking email existence:', error);
        return throwError(() => new Error('Failed to check email existence.'));
      })
    );
  }
  
  
  

}
