import { Component, inject, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { initFlowbite } from 'flowbite';
import { LoginSignupService } from '../../../../core/auth/service/login-signup.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent implements OnInit {
  private readonly loginSignupService = inject(LoginSignupService)
  ngOnInit(): void {
    initFlowbite();
  }

  logOut():void{
    this.loginSignupService.signOut()
  }
}
