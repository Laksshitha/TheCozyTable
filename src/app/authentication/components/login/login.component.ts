import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import {FormGroup,FormBuilder, FormsModule, ReactiveFormsModule} from '@angular/forms';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {

  public loginForm !: FormGroup
  constructor(private formbuilder: FormBuilder, private http: HttpClient, private router:Router) { }
  ngOnInit(): void {
    this.loginForm = this.formbuilder.group({
      EmailAddress: [''],
      Password: ['']
    });
  }
  login() {
    debugger;
    this.http.get<any>("http://localhost:3000/Signup-user")
    .subscribe(res => {
      const user = res.find((a:any)=>{
        return a.EmailAddress === this.loginForm.value.EmailAddress && a.Password === this.loginForm.value.Password
      });
      if(user) {
        localStorage.setItem("userId",user.id);
        localStorage.setItem("userRole",user.Role);
        this.loginForm.reset();
        this.router.navigate(['home']);
      }else {
        alert('User not found!!');
      }
    }, err=> {
      alert('Something went wrong');
    })

  }

}
