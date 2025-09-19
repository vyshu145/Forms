import { Component } from '@angular/core';  
import { CommonModule } from '@angular/common';       

import { FormsModule, ReactiveFormsModule,FormBuilder,FormGroup,Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  userForm: FormGroup;
 
  constructor(private fb: FormBuilder) {
    this.userForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(3)]],
      lastName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      mobile: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(10)]],
    });
  }
  
 
  onReset() {
    this.userForm.reset();
  }
onSubmit() {
throw new Error('Method not implemented.');
}
contactForm: any;
  get f() {
    return this.userForm.controls;
  }

}
