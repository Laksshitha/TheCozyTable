import { Component, OnInit } from "@angular/core";
import { UserService } from "../../services/user.service";
import { Router } from "@angular/router";
import { FormsModule, NgForm } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { Feedback } from "../../models/user.model";
import { ChangeDetectorRef } from "@angular/core";

@Component({
  selector: "app-user-list",
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: "./user-list.component.html",
  styleUrls: ["./user-list.component.css"],
})
export class UserListComponent implements OnInit {
  userList: Feedback[] = [];
  errorMessage: string = "";
  editingIndex: number | null = null;
  editingUser: Partial<Feedback> = {};
  loggedInUserId: string | null = "";
  loggedInUserRole: string = "";
  replyingUserId: any;
  replyMessage: string = "";

  constructor(private userService: UserService, private router: Router, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loggedInUserId = localStorage.getItem("userId");
    this.loggedInUserRole = localStorage.getItem("userRole") || '';
    this.fetchFeedback();
  }

  fetchFeedback(): void {
    this.userService.getFeedback().subscribe({
      next: (data: Feedback[]) => {
        if (this.loggedInUserRole === 'Admin') {
          this.userList = data;
        } else if (this.loggedInUserId) {
          this.userList = data.filter(
            (feedback) => feedback.uId === this.loggedInUserId
          );
        }
      },
      error: (err) => {
        this.errorMessage = "Failed to load feedback data. Please try again later.";
        console.error(err);
      },
    });
  }

  navigateToRegistration(): void {
    this.router.navigate(["/feedback"]);
  }

  startEdit(index: number): void {
    this.editingIndex = index;
    this.editingUser = { ...this.userList[index] };
  }

  saveEdit(uId: string): void {
    if (this.editingIndex !== null) {
      this.userService.updateFeedback(uId, this.editingUser).subscribe({
        next: (updatedUser: Feedback) => {
          this.userList[this.editingIndex!] = updatedUser;
          this.editingIndex = null;
          this.editingUser = {};
          alert("Feedback updated successfully");
        },
        error: (err: any) => {
          this.errorMessage = "Failed to update the feedback. Please try again later.";
          console.error(err);
        },
      });
    }
  }

  cancelEdit(): void {
    this.editingIndex = null;
    this.editingUser = {};
  }

  deleteUser(uId: string): void {
    const confirmDelete = confirm("Are you sure you want to delete this feedback?");
    if (confirmDelete) {
      this.userService.deleteFeedback(uId).subscribe({
        next: () => {
          this.userList = this.userList.filter((user) => user.uId !== uId);
          location.reload();
          alert("Feedback deleted successfully!");
        },
        error: (err: any) => {
          this.errorMessage = "Failed to delete the feedback. Please try again later.";
          console.error(err);
        },
      });
    }
  }

  replyToUser(uId: string): void {
    this.replyingUserId = uId;
    this.replyMessage = "";
  }

  sendReply(uId: string): void {
    if (!this.replyMessage.trim()) {
      this.errorMessage = "Reply message cannot be empty.";
      return;
    }

    this.userService.sendReply(uId, this.replyMessage).subscribe({
      next: () => {
        const user = this.userList.find((u) => u.uId === uId);
        if (user) {
          if (!user.replies) {
            user.replies = [];
          }
          user.replies.push({
            message: this.replyMessage,
            timestamp: new Date().toLocaleString(),
          });
        }
        alert("Reply added successfully!");
        location.reload();
        this.cancelReply();
      },
      error: (err: any) => {
        console.error("Error adding reply:", err);
        this.errorMessage = "Failed to add the reply. Please try again.";
      },
    });
  }

  cancelReply(): void {
    this.replyingUserId = null;
    this.replyMessage = "";
  }

  toggleShowReplies(uId: string): void {
    const user = this.userList.find((u) => u.uId === uId);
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
