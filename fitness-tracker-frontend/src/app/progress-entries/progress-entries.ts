import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { ProgressEntry, ProgressEntryService } from '../services/progress-entry';

/**
 * Component to display a list of all user progress entries.
 * It uses the ProgressEntryService to fetch and present the training progress data.
 */
@Component({
  selector: 'app-progress-entries',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './progress-entries.html'
})
export class ProgressEntriesComponent {

  /** Observable representing the stream of progress entries fetched from the service. */
  entries$: Observable<ProgressEntry[]>;

  constructor(private progressEntryService: ProgressEntryService) {
    /** Initialize entries$ by calling the getAll method from ProgressEntryService. */
    this.entries$ = this.progressEntryService.getAll();
  }
}
