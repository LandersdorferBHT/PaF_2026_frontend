import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';
import { UserService, User } from './services/user';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  users: User[] = [];

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    console.log('App initialized');

    this.userService.getAllUsers().subscribe({
      next: data => {
        this.users = data;
        console.log('Users from backend:', data);
      },
      error: err => console.error('Backend error:', err)
    });
  }
}


