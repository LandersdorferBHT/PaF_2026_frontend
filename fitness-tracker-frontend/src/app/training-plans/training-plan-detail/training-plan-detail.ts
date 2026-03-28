import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { map, filter, switchMap } from 'rxjs/operators';

import { TrainingPlan, TrainingPlanService } from '../../services/training-plan';
import { Exercise } from '../../services/exercise';

/**
 * Component to display the details of a specific training plan.
 * It uses the ActivatedRoute to get the plan ID and TrainingPlanService to fetch the details and associated exercises.
 */
@Component({
  selector: 'app-training-plan-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './training-plan-detail.html'
})
export class TrainingPlanDetailComponent {

  /** Observable representing the specific training plan fetched from the service. */
  plan$: Observable<TrainingPlan>;

  /** Observable representing the list of exercises associated with the training plan. */
  exercises$: Observable<Exercise[]>;

  constructor(
    private route: ActivatedRoute,
    private trainingPlanService: TrainingPlanService
  ) {

    /**
     * Extract the 'id' parameter from the route.
     * Maps it to a number and filters out invalid values.
     */
    const planId$ = this.route.paramMap.pipe(
      map(params => Number(params.get('id'))),
      filter(id => !isNaN(id))
    );

    /** Initialize plan$ by switching to the getById call from TrainingPlanService whenever planId$ emits. */
    this.plan$ = planId$.pipe(
      switchMap(id => this.trainingPlanService.getById(id))
    );

    /** Initialize exercises$ by switching to the getExercises call from TrainingPlanService whenever planId$ emits. */
    this.exercises$ = planId$.pipe(
      switchMap(id => this.trainingPlanService.getExercises(id))
    );
  }
}
