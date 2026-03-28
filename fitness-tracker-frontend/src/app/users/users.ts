import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService, User } from '../services/user';
import { Observable } from 'rxjs';
import { RouterModule } from '@angular/router';

/**
 * Component to display a list of all registered users.
 * It uses the UserService to fetch and present the user data.
 */
@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './users.html',
})
export class Users {
  /** Observable representing the stream of users fetched from the service. */
  users$: Observable<User[]>;

  constructor(private userService: UserService) {
    /** Initialize users$ by calling the getAllUsers method from UserService. */
    this.users$ = this.userService.getAllUsers();
  }
}


