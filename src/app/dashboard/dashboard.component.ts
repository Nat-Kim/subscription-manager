import { Component } from '@angular/core';
import { CarouselModule } from 'primeng/carousel';
import { ToolbarComponent } from '../toolbar/toolbar.component';
import { SubscriptionDashboardComponent } from '../subscription-dashboard/subscription-dashboard.component';
import { BudgetDashboardComponent } from '../budget-dashboard/budget-dashboard.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CarouselModule, ToolbarComponent, SubscriptionDashboardComponent, BudgetDashboardComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  dashboards = ['budgets', 'subscriptions'];
}
