import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'finalform';

@ViewChild('signUpForm')signUpForm!:NgForm
    patterns = {
    onlyText: '^[a-zA-Z ]+$',
    email: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$'
  }
  onSignUp(){

  if (this.signUpForm.invalid) {
    return;
  }
  console.log(this.signUpForm.value);
this.signUpForm.reset();
  }
}
