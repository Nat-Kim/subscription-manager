import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PanelModule } from 'primeng/panel';
import { CardModule } from 'primeng/card';
import { TooltipModule } from 'primeng/tooltip';

import { Subscription } from '../interface';
import { SubscriptionSupabaseService } from '../subscriptions-supabase.service';

interface CategoryMetric {
  name: string;
  total: number;
  percentage: number;
  count: number;
  icon: string;
  badgeClass: string;
  barColorClass: string;
}

interface SmartTip {
  type: 'info' | 'warning' | 'success' | 'danger';
  icon: string;
  message: string;
}

@Component({
  selector: 'app-spending-insights',
  standalone: true,
  imports: [CommonModule, PanelModule, CardModule, TooltipModule],
  templateUrl: './spending-insights.component.html',
  styleUrls: ['./spending-insights.component.scss']
})
export class SpendingInsightsComponent {
  private subscriptionService = inject(SubscriptionSupabaseService);

  subscriptions = this.subscriptionService.subscriptions;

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

  // Categories metrics
  categoryBreakdown = computed<CategoryMetric[]>(() => {
    const list = this.subscriptions();
    const total = list.reduce((sum, s) => sum + this.toMonthly(s), 0);

    const categoriesList: { name: string; icon: string; badge: string; bar: string }[] = [
      { name: 'Entertainment', icon: 'pi pi-play', badge: 'bg-pink-50 text-pink-700 border border-pink-200/50', bar: 'bg-pink-500' },
      { name: 'Health & Fitness', icon: 'pi pi-heart', badge: 'bg-emerald-50 text-emerald-700 border border-emerald-200/50', bar: 'bg-emerald-500' },
      { name: 'Utilities', icon: 'pi pi-bolt', badge: 'bg-amber-50 text-amber-700 border border-amber-200/50', bar: 'bg-amber-500' },
      { name: 'Finance', icon: 'pi pi-wallet', badge: 'bg-blue-50 text-blue-700 border border-blue-200/50', bar: 'bg-blue-500' }
    ];

    return categoriesList.map(cat => {
      const catSubs = list.filter(s => (s.category || 'Entertainment') === cat.name);
      const catTotal = catSubs.reduce((sum, s) => sum + this.toMonthly(s), 0);
      const percentage = total > 0 ? (catTotal / total) * 100 : 0;

      return {
        name: cat.name,
        total: catTotal,
        percentage,
        count: catSubs.length,
        icon: cat.icon,
        badgeClass: cat.badge,
        barColorClass: cat.bar
      };
    }).sort((a, b) => b.total - a.total);
  });

  // Average cost
  averageCost = computed(() => {
    const list = this.subscriptions();
    if (list.length === 0) return 0;
    const total = list.reduce((sum, s) => sum + this.toMonthly(s), 0);
    return total / list.length;
  });

  // Most expensive
  mostExpensive = computed<Subscription | null>(() => {
    const list = this.subscriptions();
    if (list.length === 0) return null;
    return list.reduce((max, s) => this.toMonthly(s) > this.toMonthly(max) ? s : max, list[0]);
  });

  // Yearly projected
  yearlyProjected = computed(() => {
    return this.subscriptions().reduce((sum, s) => sum + this.toYearly(s), 0);
  });

  // Smart suggestions
  smartTips = computed<SmartTip[]>(() => {
    const list = this.subscriptions();
    const tips: SmartTip[] = [];

    if (list.length === 0) {
      tips.push({
        type: 'info',
        icon: 'pi pi-info-circle',
        message: 'Add subscriptions to get personalized financial insights and optimization tips.'
      });
      return tips;
    }

    // Tip 1: Monthly vs Yearly efficiency
    const monthlySubs = list.filter(s => s.billingCycle === 'Monthly' && s.cost >= 15);
    if (monthlySubs.length > 0) {
      // Pick the most expensive monthly subscription to recommend switching
      const bestCandidate = monthlySubs.reduce((max, s) => s.cost > max.cost ? s : max, monthlySubs[0]);
      const potentialYearlySavings = bestCandidate.cost * 12 * 0.15; // Assume 15% discount
      tips.push({
        type: 'success',
        icon: 'pi pi-percentage',
        message: `Switching ${bestCandidate.name} to yearly billing could save you ~ $${potentialYearlySavings.toFixed(2)}/yr.`
      });
    }

    // Tip 2: High subscription density
    if (list.length > 5) {
      tips.push({
        type: 'warning',
        icon: 'pi pi-exclamation-triangle',
        message: `You have ${list.length} active subscriptions. Consider auditing unused accounts to save cash.`
      });
    }

    // Tip 3: Next payments reminder
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const sevenDaysFromNow = new Date(todayStart);
    sevenDaysFromNow.setDate(sevenDaysFromNow.getDate() + 7);

    const dueSoonList = list.filter(sub => {
      const nextPay = this.getNextPayment(sub);
      return nextPay && nextPay >= todayStart && nextPay <= sevenDaysFromNow;
    });

    if (dueSoonList.length > 0) {
      const dueSoonTotal = dueSoonList.reduce((sum, s) => sum + s.cost, 0);
      tips.push({
        type: 'danger',
        icon: 'pi pi-clock',
        message: `${dueSoonList.length} subscription${dueSoonList.length > 1 ? 's' : ''} due in 7 days, totaling $${dueSoonTotal.toFixed(2)}.`
      });
    }

    // If we have less than 2 tips, add a generic healthy tip
    if (tips.length < 2) {
      tips.push({
        type: 'info',
        icon: 'pi pi-thumbs-up',
        message: 'Your subscription spend is well distributed. Keep tracking your active memberships!'
      });
    }

    return tips;
  });

  private parseDate(d: any): Date {
    if (!d) return new Date();
    if (d instanceof Date) return d;
    const parsed = new Date(d);
    return isNaN(parsed.getTime()) ? new Date() : parsed;
  }

  private getNextPayment(sub: Subscription): Date | null {
    if (!sub.startDate) return null;
    const start = this.parseDate(sub.startDate);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startDay = new Date(start.getFullYear(), start.getMonth(), start.getDate());

    if (startDay >= today) return startDay;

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

  getTipIconClass(type: string): string {
    switch (type) {
      case 'warning': return 'text-amber-500 bg-amber-50';
      case 'danger': return 'text-rose-500 bg-rose-50';
      case 'success': return 'text-emerald-500 bg-emerald-50';
      default: return 'text-blue-500 bg-blue-50';
    }
  }

  getTipBorderClass(type: string): string {
    switch (type) {
      case 'warning': return 'border-amber-100 bg-amber-50/20';
      case 'danger': return 'border-rose-100 bg-rose-50/20';
      case 'success': return 'border-emerald-100 bg-emerald-50/20';
      default: return 'border-blue-100 bg-blue-50/20';
    }
  }
}
