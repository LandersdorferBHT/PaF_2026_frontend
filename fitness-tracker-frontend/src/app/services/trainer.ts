import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

/**
 * Represents a personal trainer.
 */
export interface Trainer {
  trainerId: number;
  firstName: string;
  lastName: string;
  phoneNumber: string;
}

/**
 * Service to manage trainer-related data.
 */
@Injectable({
  providedIn: 'root'
})
export class TrainerService {

  /** Base URL for the trainers API. */
  private apiUrl = 'http://localhost:8080/api/trainers';

  constructor(private http: HttpClient) {}

  /**
   * Fetches all trainers.
   * @returns An Observable emitting an array of Trainer objects.
   */
  getAll(): Observable<Trainer[]> {
    return this.http.get<Trainer[]>(this.apiUrl);
  }
}
