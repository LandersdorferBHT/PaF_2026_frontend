import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { Membership, MembershipService } from '../services/membership';

/**
 * Component to display a list of all available memberships.
 * It uses the MembershipService to fetch and present the memberships.
 */
@Component({
  selector: 'app-memberships',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './memberships.html'
})
export class MembershipsComponent {

  /** Observable representing the stream of memberships fetched from the service. */
  memberships$: Observable<Membership[]>;

  constructor(private membershipService: MembershipService) {
    /** Initialize memberships$ by calling the getAll method from MembershipService. */
    this.memberships$ = this.membershipService.getAll();
  }
}
