import { Component, inject, OnDestroy } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginSignupService } from '../../core/auth/service/login-signup.service';
import { HttpErrorResponse } from '@angular/common/http';
import { Subscription } from 'rxjs';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent implements OnDestroy {
  private readonly loginSignupService = inject(LoginSignupService);
  private readonly router = inject(Router);
  
  messageError: string = "";
  loading: boolean = false;
  registerSubscription: Subscription = new Subscription();
  
  registerForm: FormGroup = new FormGroup({
    name: new FormControl("", [Validators.required, Validators.minLength(3)]),
    username: new FormControl(""), 
    email: new FormControl("", [Validators.required, Validators.email]),
    dateOfBirth: new FormControl("", Validators.required),
    gender: new FormControl("", Validators.required),
    password: new FormControl("", [
      Validators.required, 
      Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)
    ]),
    rePassword: new FormControl("", Validators.required)
  }, { validators: [this.confirmPassword], updateOn: "submit" });

  submitForm(): void {
    if (this.registerForm.valid) {
      this.loading = true;
      
      // Cancel any pending request 
      this.registerSubscription.unsubscribe(); 
      
      this.registerSubscription = this.loginSignupService.signUp(this.registerForm.value).subscribe({
        next: (res) => {
          if (res.success) {
            this.router.navigate(['/login']);
          }
        },
        error: (err: HttpErrorResponse) => {
          this.messageError = err.error.message;
          this.loading = false;
        },
        complete: () => {
          this.loading = false;
        }
      });
    } else {
      this.registerForm.markAllAsTouched();
    }
  }

  confirmPassword(group: AbstractControl) {
    const password = group.get('password')?.value;
    const rePassword = group.get('rePassword')?.value;

    if (rePassword !== password && rePassword !== "") {
      group.get('rePassword')?.setErrors({ mismatch: true });
      return { mismatch: true };
    } 
    return null;
  } 

  showPassword(password:HTMLInputElement):void{
    if(password.type === "password"){
      password.type = "text"
    }else{
      password.type = "password"
    }
  }

  // Clean up the subscription when the component is destroyed
  ngOnDestroy(): void {
    this.registerSubscription.unsubscribe();
  }
}