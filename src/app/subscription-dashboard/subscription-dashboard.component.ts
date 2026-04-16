import { Component } from '@angular/core';
import { SpendingSummaryComponent } from '../spending-summary/spending-summary.component';
import { SubscriptionListComponent } from '../subscription-list/subscription-list.component';
import { AddSubscriptionComponent } from '../add-subscription/add-subscription.component';

@Component({
  selector: 'app-subscription-dashboard',
  standalone: true,
  imports: [SpendingSummaryComponent, SubscriptionListComponent, AddSubscriptionComponent],
  templateUrl: './subscription-dashboard.component.html',
})
export class SubscriptionDashboardComponent {
}
