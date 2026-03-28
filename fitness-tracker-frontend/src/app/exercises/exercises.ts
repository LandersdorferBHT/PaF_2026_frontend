import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExerciseService, Exercise } from '../services/exercise';
import { Observable } from 'rxjs';

/**
 * Component to display a list of all available exercises.
 * It uses the ExerciseService to fetch and present the exercises.
 */
@Component({
  selector: 'app-exercises',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './exercises.html',
})
export class Exercises {
  /** Observable representing the stream of exercises fetched from the service. */
  exercises$: Observable<Exercise[]>;

  constructor(private exerciseService: ExerciseService) {
    /** Initialize exercises$ by calling the getAllExercises method from ExerciseService. */
    this.exercises$ = this.exerciseService.getAllExercises();
  }
}
