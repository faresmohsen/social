import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { LoginSignupService } from '../../core/auth/service/login-signup.service';


@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
 private readonly loginSignupService = inject(LoginSignupService);
  private readonly router = inject(Router);
 
  messageError:string=""
  loading:boolean = false;
  signInSubscripe:Subscription = new Subscription()
  loginForm : FormGroup = new FormGroup({
    login : new FormControl("" , [Validators.required , Validators.minLength(3)]),
    password : new FormControl("" , [Validators.required , Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]),
  },{updateOn:"submit"} )

  
  submitForm():void{
    if(this.loginForm.valid){
      this.loading = true
      this.signInSubscripe.unsubscribe()
      
      this.signInSubscripe = this.loginSignupService.signIn(this.loginForm.value).subscribe({
        next:(res) => {
          if (res.success) {
            // save ll token - user
            localStorage.setItem('socialToken' , res.data.token);
            localStorage.setItem('socialUser',JSON.stringify(res.data.user));
            // navigat to feed
            this.router.navigate(['/feed'])
            
          }
        },
        error:(err:HttpErrorResponse)=>{
          this.messageError = err.error.message;
          this.loading = false;
        },
        complete:()=>{
          this.loading=false
        }
      })

    } else{
      this.loginForm.markAllAsTouched();
    }
  }

    showPassword(password:HTMLInputElement):void{
    if(password.type === "password"){
      password.type = "text"
    }else{
      password.type = "password"
    }
  }
      
}
