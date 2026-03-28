import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

/**
 * Represents an exercise in the fitness tracker.
 */
export interface Exercise {
  exerciseId: number;
  name: string;
  muscleGroup: string;
  sets: number;
  repetitions: number;
}

/**
 * Service to handle exercise-related data operations.
 * It interacts with the backend API to fetch exercise information.
 */
@Injectable({
  providedIn: 'root'
})
export class ExerciseService {

  /** Base URL for the exercises API. */
  private apiUrl = 'http://localhost:8080/api/exercises';

  constructor(private http: HttpClient) {}

  /**
   * Fetches all available exercises from the backend.
   * @returns An Observable emitting an array of Exercise objects.
   */
  getAllExercises(): Observable<Exercise[]> {
    return this.http.get<Exercise[]>(this.apiUrl);
  }
}
