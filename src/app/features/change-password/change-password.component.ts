import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ChangePasswordService } from './change-password.service';

@Component({
  selector: 'app-change-password',
  imports: [ReactiveFormsModule],
  templateUrl: './change-password.component.html',
  styleUrl: './change-password.component.css',
})
export class ChangePasswordComponent {
 private readonly fb = inject(FormBuilder)
 private readonly changePasswordService = inject(ChangePasswordService)

 passowrdForm : FormGroup = this.fb.group({
  password: ['' , [Validators.required]],
  newPassword : ['' , [Validators.required , Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]]
 })

 chnagePassword():void{
  const payload = {
      oldPassword: this.passowrdForm.value.password,
      newPassword: this.passowrdForm.value.newPassword
    };
  this.changePasswordService.chagePassword(payload).subscribe({
    next:(res)=>{
      console.log(res)
    },
    error:(err)=>{
      console.log(err)
    }
  })
 }
}
