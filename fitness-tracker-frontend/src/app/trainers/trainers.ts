import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { Trainer, TrainerService } from '../services/trainer';

/**
 * Component to display a list of all fitness trainers.
 * It uses the TrainerService to fetch and present the trainer data.
 */
@Component({
  selector: 'app-trainers',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trainers.html'
})
export class TrainersComponent {

  /** Observable representing the stream of trainers fetched from the service. */
  trainers$: Observable<Trainer[]>;

  constructor(private trainerService: TrainerService) {
    /** Initialize trainers$ by calling the getAll method from TrainerService. */
    this.trainers$ = this.trainerService.getAll();
  }
}
