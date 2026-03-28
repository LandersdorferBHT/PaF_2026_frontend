import { Routes } from '@angular/router';
import { Users } from './users/users';
import { UserDetailComponent } from './users/user-detail/user-detail';
import { Exercises } from './exercises/exercises';
import { ProgressEntriesComponent } from './progress-entries/progress-entries';
import { TrainingPlansComponent } from './training-plans/training-plans';
import { TrainingPlanDetailComponent } from './training-plans/training-plan-detail/training-plan-detail';
import { MembershipsComponent } from './memberships/memberships';
import { TrainersComponent } from './trainers/trainers';

export const routes: Routes = [
  { path: 'users', component: Users },
  { path: 'users/:id', component: UserDetailComponent },
  { path: 'exercises', component: Exercises },
  { path: 'progress', component: ProgressEntriesComponent },
  { path: 'training-plans', component: TrainingPlansComponent },
  { path: 'training-plans/:id', component: TrainingPlanDetailComponent },
  { path: 'memberships', component: MembershipsComponent },
  { path: 'trainers', component: TrainersComponent },
  { path: '', redirectTo: 'users', pathMatch: 'full' }
];

