import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import {FormGroup,FormBuilder, FormsModule, ReactiveFormsModule} from '@angular/forms';
import { Route, Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule,RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {

  public loginForm !: FormGroup
  constructor(private formbuilder: FormBuilder, private http: HttpClient, private router:Router) { }
  ngOnInit(): void {
    this.loginForm = this.formbuilder.group({
      EmailAddress:[''],
      Password: ['']
    });
  }
  login() {
<<<<<<< HEAD
    this.http.get<any>("http://localhost:3000/users").subscribe(
      (res) => {
        const user = res.find((a: any) => {
          return a.EmailAddress === this.loginForm.value.EmailAddress && a.Password === this.loginForm.value.Password;
        });
        if (user) {
          localStorage.setItem('email', user.EmailAddress);
          localStorage.setItem('userRole', user.Role);
          localStorage.setItem('userId', user.id); // Save User ID
          this.loginForm.reset();
          this.router.navigate(['reservation-list']);
        } else {
          alert('User not found!');
        }
      },
      (err) => {
        alert('Something went wrong');
=======
    debugger;
    this.http.get<any>("http://localhost:3000/users")
    .subscribe(res => {
      const user = res.find((a:any)=>{
        return a.EmailAddress === this.loginForm.value.EmailAddress && a.Password === this.loginForm.value.Password
      });
      if(user) {
        // alert('Login successful');
        localStorage.setItem("userId", user.id);
        localStorage.setItem("userName", user.FullName);
        localStorage.setItem("userEmail", user.EmailAddress);
        // localStorage.setItem("userId",user.id);
        // localStorage.setItem("userRole",user.Role);
        this.loginForm.reset();
        this.router.navigate(['home']);
      }else {
        alert('User not found!!');
>>>>>>> 91ac55ac0064eab1530a2cbb0fef4552d2c69a73
      }
    );
  }
  
}

