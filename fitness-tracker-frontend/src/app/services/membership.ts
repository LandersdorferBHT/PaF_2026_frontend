import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

/**
 * Represents a user membership plan.
 */
export interface Membership {
  membershipId: number;
  type: string;
  price: number;
  status: string;
}

/**
 * Service to handle membership-related data operations.
 */
@Injectable({
  providedIn: 'root'
})
export class MembershipService {

  /** Base URL for the memberships API. */
  private apiUrl = 'http://localhost:8080/api/memberships';

  constructor(private http: HttpClient) {}

  /**
   * Fetches all memberships from the backend.
   * @returns An Observable emitting an array of Membership objects.
   */
  getAll(): Observable<Membership[]> {
    return this.http.get<Membership[]>(this.apiUrl);
  }
}
