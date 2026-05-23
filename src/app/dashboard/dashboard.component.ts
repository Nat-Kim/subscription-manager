import { Component } from '@angular/core';
import { ToolbarComponent } from '../toolbar/toolbar.component';
import { SubscriptionDashboardComponent } from '../subscription-dashboard/subscription-dashboard.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [ToolbarComponent, SubscriptionDashboardComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
}
