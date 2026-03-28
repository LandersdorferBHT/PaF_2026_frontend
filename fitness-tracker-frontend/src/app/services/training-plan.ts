import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {Exercise} from './exercise';

/**
 * Represents a training plan for users.
 */
export interface TrainingPlan {
  planId: number;
  title: string;
  description: string;
}

/**
 * Service to manage training plans and associated exercises.
 */
@Injectable({
  providedIn: 'root'
})
export class TrainingPlanService {

  /** Base URL for the training plans API. */
  private apiUrl = 'http://localhost:8080/api/training-plans';

  constructor(private http: HttpClient) {}

  /**
   * Fetches all training plans.
   * @returns An Observable emitting an array of TrainingPlan objects.
   */
  getAll(): Observable<TrainingPlan[]> {
    return this.http.get<TrainingPlan[]>(this.apiUrl);
  }

  /**
   * Fetches training plans for a specific user.
   * @param userId The ID of the user.
   * @returns An Observable emitting an array of TrainingPlan objects.
   */
  getByUserId(userId: number): Observable<TrainingPlan[]> {
    return this.http.get<TrainingPlan[]>(`${this.apiUrl}/user/${userId}`);
  }

  /**
   * Fetches a specific training plan by its ID.
   * @param id The ID of the training plan.
   * @returns An Observable emitting the TrainingPlan object.
   */
  getById(id: number): Observable<TrainingPlan> {
    return this.http.get<TrainingPlan>(`${this.apiUrl}/${id}`);
  }

  /**
   * Fetches exercises associated with a specific training plan.
   * @param planId The ID of the training plan.
   * @returns An Observable emitting an array of Exercise objects.
   */
  getExercises(planId: number): Observable<Exercise[]> {
    return this.http.get<Exercise[]>(`${this.apiUrl}/${planId}/exercises`);
  }
}

