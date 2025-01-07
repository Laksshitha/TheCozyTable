import { Component, OnInit } from "@angular/core";
import { UserService } from "../../services/user.service";
import { Router } from "@angular/router";
import { FormsModule, NgForm } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { User } from "../../models/user.model";

@Component({
  selector: "app-user-list",
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: "./user-list.component.html",
  styleUrls: ["./user-list.component.css"],
})
export class UserListComponent implements OnInit {
  userList: User[] = [];
  errorMessage: string = "";
  editingIndex: number | null = null; // Index of the row being edited
  editingUser: Partial<User> = {}; // Temporary object for editing
  replyingUserId: any; // ID of the user being replied to
  replyMessage: string = ""; // Message to send in reply

  // replyToUser(userId: string): void {
  //   this.replyingUserId = userId; // Set the user ID being replied to
  //   this.replyMessage = ""; // Reset the reply message
  // }

  constructor(private userService: UserService, private router: Router) {}

  ngOnInit(): void {
    this.fetchUsers();
  }

  fetchUsers(): void {
    this.userService.getUsers().subscribe({
      next: (data: User[]) => {
        this.userList = data;
      },
      error: (err: any) => {
        this.errorMessage =
          "Failed to load the user list. Please try again later.";
        console.error(err);
      },
    });
  }

  navigateToRegistration(): void {
    this.router.navigate(["/registration"]);
  }

  startEdit(index: number): void {
    this.editingIndex = index;
    // Create a copy of the selected user for editing
    this.editingUser = { ...this.userList[index] };
  }

  saveEdit(userId: string): void {
    if (this.editingIndex !== null) {
      this.userService.updateUser(userId, this.editingUser).subscribe({
        next: (updatedUser: User) => {
          this.userList[this.editingIndex!] = updatedUser; // Update the list with the new data
          this.editingIndex = null; // Exit editing mode
          this.editingUser = {}; // Reset the temporary object
          alert("Feedback updated successfully");
        },
        error: (err: any) => {
          this.errorMessage =
            "Failed to update the user. Please try again later.";
          console.error(err);
        },
      });
    }
  }

  cancelEdit(): void {
    this.editingIndex = null; // Exit editing mode
    this.editingUser = {}; // Reset the temporary object
  }

  deleteUser(userId: string): void {
    const confirmDelete = confirm("Are you sure you want to delete this user?");
    if (confirmDelete) {
      this.userService.deleteUser(userId).subscribe({
        next: () => {
          this.userList = this.userList.filter((user) => user.id !== userId);
          alert("User deleted successfully!");
        },
        error: (err: any) => {
          this.errorMessage =
            "Failed to delete the user. Please try again later.";
          console.error(err);
        },
      });
    }
  }
  replyToUser(userId: any): void {
    this.replyingUserId = userId;
    this.replyMessage = '';
  }

 
  sendReply(userId: any): void {
    if (!this.replyMessage.trim()) {
      this.errorMessage = 'Reply message cannot be empty.';
      return;
    }
  
    this.userService.sendReply(userId, this.replyMessage).subscribe({
      next: () => {
        const user = this.userList.find((u) => u.id === userId);
        if (user) {
          if (!user.replies) {
            user.replies = [];
          }
          user.replies.push({
            message: this.replyMessage,
            timestamp: new Date().toLocaleString(),
          });
        }
        alert('Reply added successfully!');
        this.cancelReply();
      },
      error: (err: any) => {
        console.error('Error adding reply:', err);
        this.errorMessage = 'Failed to add the reply. Please try again.';
      },
    });
  }
  
  
  

  cancelReply(): void {
    this.replyingUserId = null;
    this.replyMessage = '';
  }

  toggleShowReplies(userId: string): void {
    const user = this.userList.find((u) => u.id === userId);
    if (user) {
      user.showReplies = !user.showReplies;
    }
  }

 

  getStars(rating: number): number[] {
    return Array(rating)
      .fill(0)
      .map((_, i) => i + 1);
  }
}
