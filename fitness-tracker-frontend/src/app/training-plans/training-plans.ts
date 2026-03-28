import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { TrainingPlan, TrainingPlanService } from '../services/training-plan';
import { RouterModule } from '@angular/router';


/**
 * Component to display a list of all training plans.
 * It uses the TrainingPlanService to fetch and present the training plans.
 */
@Component({
  selector: 'app-training-plans',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './training-plans.html'
})
export class TrainingPlansComponent {

  /** Observable representing the stream of training plans fetched from the service. */
  plans$: Observable<TrainingPlan[]>;

  constructor(private trainingPlanService: TrainingPlanService) {
    /** Initialize plans$ by calling the getAll method from TrainingPlanService. */
    this.plans$ = this.trainingPlanService.getAll();
  }
}

