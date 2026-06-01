import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PanelModule } from 'primeng/panel';
import { CardModule } from 'primeng/card';
import { Subscription } from '../interface';

import { SubscriptionSupabaseService } from '../subscriptions-supabase.service';

@Component({
  selector: 'app-spending-summary',
  standalone: true,
  imports: [CommonModule, PanelModule, CardModule],
  templateUrl: './spending-summary.component.html',
  styleUrls: ['./spending-summary.component.scss']
})
export class SpendingSummaryComponent {

  private subscriptionService = inject(SubscriptionSupabaseService);

  //subscriptions: Subscription[] = [];

  // ✅ SIGNAL from service (NO manual subscribe)
  subscriptions = this.subscriptionService.subscriptions;

  // ngOnInit() {
  //   this.subscriptionService.getSubscriptions().subscribe(subs => {
  //     this.subscriptions = subs;
  //   });
  // }

  private parseDate(d: any): Date {
    if (!d) {
      return new Date();
    }
    if (d instanceof Date) {
      return d;
    }
    const parsed = new Date(d);
    return isNaN(parsed.getTime()) ? new Date() : parsed;
  }

  private getNextPayment(sub: Subscription): Date | null {
    if (!sub.startDate) {
      return null;
    }
    const start = this.parseDate(sub.startDate);
    const now = new Date();

    // Normalize now to start of today for fair day-based comparison
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    // Normalize start to start of day
    const startDay = new Date(start.getFullYear(), start.getMonth(), start.getDate());

    if (startDay >= today) {
      return startDay;
    }

    let nextPayment = new Date(startDay);
    while (nextPayment < today) {
      if (sub.billingCycle === 'Weekly') {
        nextPayment.setDate(nextPayment.getDate() + 7);
      } else if (sub.billingCycle === 'Monthly') {
        nextPayment.setMonth(nextPayment.getMonth() + 1);
      } else if (sub.billingCycle === 'Yearly') {
        nextPayment.setFullYear(nextPayment.getFullYear() + 1);
      } else {
        break;
      }
    }
    return nextPayment;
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

  // ---------- Derived totals and counts (computed signals) ----------
  dueSoonCount = computed(() => {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const sevenDaysFromNow = new Date(todayStart);
    sevenDaysFromNow.setDate(sevenDaysFromNow.getDate() + 7);

    const dueSoon = this.subscriptions().filter(sub => {
      const nextPayment = this.getNextPayment(sub);

      if (!nextPayment) {
        return false;
      }

      const result =
        nextPayment >= todayStart &&
        nextPayment <= sevenDaysFromNow;

      console.log(
        sub.name,
        "next payment:",
        nextPayment.toDateString(),
        "dueSoon:",
        result
      );

      return result;
    });

    console.table(dueSoon);

    return dueSoon.length;
  });

  monthlyTotal = computed(() =>
    this.subscriptions().reduce((sum, s) => sum + this.toMonthly(s), 0)
  );

  yearlyTotal = computed(() =>
    this.subscriptions().reduce((sum, s) => sum + this.toYearly(s), 0)
  );
}
