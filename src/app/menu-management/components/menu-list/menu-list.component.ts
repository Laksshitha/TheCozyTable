
import { Component, HostBinding, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { UserService } from '../../services/user.service';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-menu-list',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './menu-list.component.html',
  styleUrl: './menu-list.component.css'
})

export class MenuListComponent {
  menuItems: any[] = []; // This will hold your menu items
  editingMenuId: number | null = null; // Store the ID of the menu item being edited
  tempMenuData: any = {}; // Store temporary data when editing

  constructor(private userService: UserService, private location: Location) {}

  ngOnInit() {
    this.loadMenuItems(); // Load menu items when the component is initialized
  }

  loadMenuItems() {
    this.userService.getMenuItems().subscribe((menus) => {
      this.menuItems = menus;
    });
  }

  editMenuItem(menu: any) {
    this.editingMenuId = menu.id; // Mark the item as being edited
    this.tempMenuData = { ...menu }; // Copy current data to tempMenuData for editing
  }



  saveMenuItem() {
    if (this.editingMenuId !== null) {
      const updatedMenu = this.tempMenuData;
  
      // Cast `editingMenuId` to a string before passing it to the service
      this.userService.updateMenuItem(String(this.editingMenuId), updatedMenu).subscribe(() => {
        this.loadMenuItems(); // Reload the menu list after saving
        this.editingMenuId = null; // Reset editing state
      });
    }
  }
  
  deleteMenuItem(id: number) {
    // Cast `id` to a string if needed
    this.userService.deleteMenuItem(String(id)).subscribe(() => {
      this.loadMenuItems(); // Reload the menu list after deletion
    });
  }
  
  cancelEdit() {
    this.editingMenuId = null; // Cancel editing
    this.tempMenuData = {}; // Reset the temporary data
  }

  goBack() {
    this.location.back();
  }

  @HostBinding('class.night') 
  isNightMode: boolean = false; // Bind 'night' class to the host element dynamically

  // Listen for button clicks to toggle the mode
  toggleMode() {
    this.isNightMode = !this.isNightMode;
  
    const body = document.body;
    if (this.isNightMode) {
      body.classList.remove('day'); // Remove day class
      body.classList.add('night'); // Add night class
    } else {
      body.classList.remove('night'); // Remove night class
      body.classList.add('day'); // Add day class
    }
  }

}


