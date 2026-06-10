import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs/internal/Observable';

@Component({
  selector: 'app-header',
  imports: [RouterLink, AsyncPipe],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  currentUser$: Observable<any>;
  constructor(private router: Router, public authService: AuthService) {
    this.currentUser$ = this.authService.currentUser$;
  }

  logout(){
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
