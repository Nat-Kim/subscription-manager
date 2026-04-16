import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CarouselModule } from 'primeng/carousel';
import { ToolbarComponent } from "./toolbar/toolbar.component";
import { SubscriptionDashboardComponent } from './subscription-dashboard/subscription-dashboard.component';
import { BudgetDashboardComponent } from './budget-dashboard/budget-dashboard.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CarouselModule, ToolbarComponent, SubscriptionDashboardComponent, BudgetDashboardComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'subscription-manager';
  dashboards = ['subscriptions', 'budgets'];
}
