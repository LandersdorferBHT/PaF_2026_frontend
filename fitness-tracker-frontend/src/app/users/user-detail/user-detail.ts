import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {ActivatedRoute, RouterModule} from '@angular/router';
import { Observable } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { User, UserService } from '../../services/user';
import { ProgressEntry, ProgressEntryService } from '../../services/progress-entry';
import { TrainingPlan, TrainingPlanService } from '../../services/training-plan';

/**
 * Component to display the details of a specific user.
 * It shows user information, their progress entries, and assigned training plans.
 */
@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './user-detail.html'
})
export class UserDetailComponent {

  /** Observable representing the specific user fetched from the service. */
  user$: Observable<User>;

  /** Observable representing the list of progress entries associated with the user. */
  progressEntries$: Observable<ProgressEntry[]>;

  /** Observable representing the list of training plans associated with the user. */
  trainingPlans$: Observable<TrainingPlan[]>;

  constructor(
    private route: ActivatedRoute,
    private userService: UserService,
    private progressEntryService: ProgressEntryService,
    private trainingPlanService: TrainingPlanService
  ) {
    /**
     * Extract the user ID from the route parameters.
     * Maps the 'id' parameter to an observable stream.
     */
    const userId$ = this.route.params.pipe(
      switchMap(params => [params['id']])
    );

    /** Initialize user$ by switching to the getUserById call from UserService whenever userId$ emits. */
    this.user$ = userId$.pipe(
      switchMap(id => this.userService.getUserById(+id))
    );

    /** Initialize progressEntries$ by switching to the getByUserId call from ProgressEntryService whenever userId$ emits. */
    this.progressEntries$ = userId$.pipe(
      switchMap(id => this.progressEntryService.getByUserId(+id))
    );

    /** Initialize trainingPlans$ by switching to the getByUserId call from TrainingPlanService whenever userId$ emits. */
    this.trainingPlans$ = userId$.pipe(
      switchMap(id => this.trainingPlanService.getByUserId(+id))
    );
  }
}
