import { Component, inject, effect, computed } from '@angular/core';
import { PanelModule } from 'primeng/panel';
import { CardModule } from 'primeng/card';
import { CommonModule } from '@angular/common';

import { Subscription } from '../interface';
import { SubscriptionService } from '../service';

@Component({
  selector: 'app-spending-summary',
  imports: [PanelModule, CardModule, CommonModule ],
  templateUrl: './spending-summary.component.html',
  styleUrl: './spending-summary.component.scss'
})
export class SpendingSummaryComponent {

   private subscriptionService = inject(SubscriptionService);

subscriptions = this.subscriptionService.getSubscriptions();

  weekly = computed(() =>
    this.subscriptions().reduce((sum, s) =>
      sum + (
        s.billingCycle === 'Weekly'  ? s.cost :
        s.billingCycle === 'Monthly' ? s.cost / 4.33 :
        s.cost / 52
      ), 0)
  );

  monthly = computed(() =>
    this.subscriptions().reduce((sum, s) =>
      sum + (
        s.billingCycle === 'Weekly'  ? s.cost * 4.33 :
        s.billingCycle === 'Monthly' ? s.cost :
        s.cost / 12
      ), 0)
  );

  yearly = computed(() =>
    this.subscriptions().reduce((sum, s) =>
      sum + (
        s.billingCycle === 'Weekly'  ? s.cost * 52 :
        s.billingCycle === 'Monthly' ? s.cost * 12 :
        s.cost
      ), 0)
  );

}
