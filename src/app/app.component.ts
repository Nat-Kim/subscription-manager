import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { SpendingSummaryComponent } from "./spending-summary/spending-summary.component";
import { SubscriptionListComponent } from "./subscription-list/subscription-list.component";
import { AddSubscriptionComponent } from "./add-subscription/add-subscription.component";
import { ToolbarComponent } from "./toolbar/toolbar.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ButtonModule, SpendingSummaryComponent, SubscriptionListComponent, AddSubscriptionComponent, ToolbarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'subscription-manager';
}
