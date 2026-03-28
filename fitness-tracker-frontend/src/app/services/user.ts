import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

/**
 * Represents a user in the fitness tracker.
 */
export interface User {
  userId: number;
  userAppId: string;
  firstName: string;
  lastName: string;
  email: string;
}

/**
 * Service to manage user data.
 */
@Injectable({
  providedIn: 'root'
})
export class UserService {

  /** Base URL for the users API. */
  private apiUrl = 'http://localhost:8080/api/users';

  constructor(private http: HttpClient) {}

  /**
   * Fetches all users.
   * @returns An Observable emitting an array of User objects.
   */
  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  /**
   * Fetches a single user by their ID.
   * @param userId The ID of the user to fetch.
   * @returns An Observable emitting the User object.
   */
  getUserById(userId: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${userId}`);
  }
}

