import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LoginModel } from '../../models/login.model';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  // username: string = '';
  // password: string = '';

  // onLogin(){
  //   console.log('Login attempted with username:', this.username, 'and password:', this.password);
  // }
  loginModel = new LoginModel();
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  onLogin() {
    this.errorMessage = '';
    this.authService.loginApiCall(this.loginModel).subscribe({
      next: (response:any)=>{
        this.router.navigate(['/dashboard']);
      },
      error: (error)=>{
        this.errorMessage = 'Login failed. Please check your credentials and try again.';
      }
    });
  }
}
