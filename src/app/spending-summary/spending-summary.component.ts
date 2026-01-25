import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PanelModule } from 'primeng/panel';
import { CardModule } from 'primeng/card';
import { Subscription } from '../interface';
import { SubscriptionFirestoreService } from '../subscription-firestore.service';

@Component({
  selector: 'app-spending-summary',
  standalone: true,
  imports: [CommonModule, PanelModule, CardModule],
  templateUrl: './spending-summary.component.html',
  styleUrls: ['./spending-summary.component.scss']
})
export class SpendingSummaryComponent {

  private subscriptionService = inject(SubscriptionFirestoreService);

  //subscriptions: Subscription[] = [];

    // ✅ SIGNAL from service (NO manual subscribe)
  subscriptions = this.subscriptionService.subscriptions;

  // ngOnInit() {
  //   this.subscriptionService.getSubscriptions().subscribe(subs => {
  //     this.subscriptions = subs;
  //   });
  // }

  private toWeekly(sub: Subscription): number {
    switch (sub.billingCycle) {
      case 'Weekly': return sub.cost;
      case 'Monthly': return sub.cost / 4.33;
      case 'Yearly': return sub.cost / 52;
      default: return 0;
    }
  }

  private toMonthly(sub: Subscription): number {
    switch (sub.billingCycle) {
      case 'Weekly': return sub.cost * 4.33;
      case 'Monthly': return sub.cost;
      case 'Yearly': return sub.cost / 12;
      default: return 0;
    }
  }

  private toYearly(sub: Subscription): number {
    switch (sub.billingCycle) {
      case 'Weekly': return sub.cost * 52;
      case 'Monthly': return sub.cost * 12;
      case 'Yearly': return sub.cost;
      default: return 0;
    }
  }
  // ---------- Derived totals (computed signals) ----------
  weeklyTotal = computed(() =>
    this.subscriptions().reduce((sum, s) => sum + this.toWeekly(s), 0)
  );

  monthlyTotal = computed(() =>
    this.subscriptions().reduce((sum, s) => sum + this.toMonthly(s), 0)
  );

  yearlyTotal = computed(() =>
    this.subscriptions().reduce((sum, s) => sum + this.toYearly(s), 0)
  );
}
