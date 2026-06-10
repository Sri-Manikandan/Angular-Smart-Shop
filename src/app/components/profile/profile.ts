import { AsyncPipe } from '@angular/common';
import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Observable } from 'rxjs/internal/Observable';

@Component({
  selector: 'app-profile',
  imports: [AsyncPipe],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  currentUser$: Observable<any>;
  constructor(public authService: AuthService) {
    this.currentUser$ = this.authService.currentUser$;
  }
}
