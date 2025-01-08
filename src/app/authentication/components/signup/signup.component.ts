import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import {FormGroup,FormBuilder, FormsModule, ReactiveFormsModule} from '@angular/forms';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-signup',
 standalone: true,
  imports: [FormsModule, CommonModule,ReactiveFormsModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent implements OnInit {
  public signupForm!: FormGroup;
  constructor(private formbuilder:FormBuilder, private http: HttpClient, private router: Router) { }

  ngOnInit():void {
    this.signupForm = this.formbuilder.group({
      FullName:[''],
      MobileNumber:[''],
      EmailAddress:[''],
      Password:['']
    });
  }
  onSubmit(){
    this.http.post('http://localhost:3000/Signup-user',this.signupForm.value)
    .subscribe((res)=>{
      alert('Signup Successfull');
      this.signupForm.reset();
      this.router.navigate(['login']);
    }, err=>{
      alert('Something went wrong');
    });

  }
}

