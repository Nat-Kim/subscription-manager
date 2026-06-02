import { Component } from '@angular/core';
import { SpendingSummaryComponent } from '../spending-summary/spending-summary.component';
import { SubscriptionListComponent } from '../subscription-list/subscription-list.component';
import { SpendingInsightsComponent } from '../spending-insights/spending-insights.component';

@Component({
  selector: 'app-subscription-dashboard',
  standalone: true,
  imports: [SpendingSummaryComponent, SubscriptionListComponent, SpendingInsightsComponent],
  templateUrl: './subscription-dashboard.component.html',
})
export class SubscriptionDashboardComponent {
}

