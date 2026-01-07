import { Component, inject, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';
import { PanelModule } from 'primeng/panel';

import { Subscription } from '../interface';
import { SubscriptionService } from '../service';

@Component({
  selector: 'app-subscription-list',
  standalone: true,
  imports: [
    CommonModule,
    TableModule,
    ButtonModule,
    TooltipModule,
    PanelModule
  ],
  templateUrl: './subscription-list.component.html'
})
export class SubscriptionListComponent {

  private subscriptionService = inject(SubscriptionService);

  // IMPORTANT: p-table expects an ARRAY, not a signal
  subscriptions: Subscription[] = [];

  constructor() {
    effect(() => {
      this.subscriptions=this.subscriptionService.getSubscriptions()();
    })
  }

  ngOnInit(): void {
    // unwrap the signal into a normal array for p-table
    this.subscriptions = this.subscriptionService.getSubscriptions()();
  }

  getYearlySpent(sub: Subscription): number {
    switch (sub.billingCycle) {
      case 'Weekly':
        return sub.cost * 52;
      case 'Monthly':
        return sub.cost * 12;
      case 'Yearly':
        return sub.cost;
      default:
        return 0;
    }
  }

  onEdit(sub: Subscription): void {
    console.log('Edit:', sub);
    // later: open PrimeNG dialog
  }

  onDelete(id: string): void {
    this.subscriptionService.deleteSubscription(id);
    // refresh table after delete
    this.subscriptions = this.subscriptionService.getSubscriptions()();
  }
}
