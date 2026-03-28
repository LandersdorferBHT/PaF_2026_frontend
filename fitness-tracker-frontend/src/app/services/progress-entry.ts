import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

/**
 * Represents a progress entry for an exercise.
 */
export interface ProgressEntry {
  progressEntryId: number;
  userId: number;
  exerciseId: number;
  date: string;
  repetitions: number;
  weight: number;
}

/**
 * Service to manage progress entries.
 * Handles fetching progress data for all users or a specific user.
 */
@Injectable({
  providedIn: 'root'
})
export class ProgressEntryService {

  /** Base URL for the progress entries API. */
  private apiUrl = 'http://localhost:8080/api/progress-entries';

  constructor(private http: HttpClient) {}

  /**
   * Fetches all progress entries.
   * @returns An Observable emitting an array of ProgressEntry objects.
   */
  getAll(): Observable<ProgressEntry[]> {
    return this.http.get<ProgressEntry[]>(this.apiUrl);
  }

  /**
   * Fetches progress entries for a specific user.
   * @param userId The ID of the user whose entries to fetch.
   * @returns An Observable emitting an array of ProgressEntry objects.
   */
  getByUserId(userId: number): Observable<ProgressEntry[]> {
    return this.http.get<ProgressEntry[]>(`${this.apiUrl}/user/${userId}`);
  }
}
