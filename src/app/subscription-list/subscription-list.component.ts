import { Component, inject, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';
import { PanelModule } from 'primeng/panel';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';

import { Subscription } from '../interface';
import { SubscriptionSupabaseService } from '../subscriptions-supabase.service';
import { AddSubscriptionComponent } from '../add-subscription/add-subscription.component';

@Component({
  selector: 'app-subscription-list',
  standalone: true,

  imports: [
    CommonModule,
    TableModule,
    ButtonModule,
    TooltipModule,
    PanelModule,
    DialogModule,
    InputTextModule,
    SelectModule,
    DatePickerModule,
    FormsModule,
    AddSubscriptionComponent
  ],

  templateUrl: './subscription-list.component.html'
})
export class SubscriptionListComponent {

  private subscriptionService = inject(SubscriptionSupabaseService);

  // Signal from service
  subscriptions = this.subscriptionService.subscriptions;

  // Filters
  selectedCategory = signal<string>('All');
  selectedBillingCycle = signal<string>('All');

  // Dialogs
  showEditDialog = false;
  showAddDialog = false;
  selectedSubscription!: Subscription;


  billingCycles: Subscription['billingCycle'][] = [
    'Weekly',
    'Monthly',
    'Yearly'
  ];

  billingCyclesWithAll: string[] = [
    'All',
    'Weekly',
    'Monthly',
    'Yearly'
  ];

  categories: string[] = [
    'Entertainment',
    'Health & Fitness',
    'Utilities',
    'Finance'
  ];

  categoriesWithAll: string[] = [
    'All',
    'Entertainment',
    'Health & Fitness',
    'Utilities',
    'Finance'
  ];

  // Filtered subscriptions
  filteredSubscriptions = computed(() => {

    const list = this.subscriptions();
    const cat = this.selectedCategory();
    const cycle = this.selectedBillingCycle();

    return list.filter(sub => {

      const subCat = sub.category || 'Entertainment';

      const matchesCategory =
        cat === 'All' || subCat === cat;

      const matchesCycle =
        cycle === 'All' || sub.billingCycle === cycle;

      return matchesCategory && matchesCycle;
    });
  });

  // Monthly total
  categoryTotal = computed(() => {

    const list = this.subscriptions();
    const cat = this.selectedCategory();

    const targetList =
      cat === 'All'
        ? list
        : list.filter(
          sub => (sub.category || 'Entertainment') === cat
        );

    return targetList.reduce((sum, sub) => {

      let monthlyCost = 0;

      switch (sub.billingCycle) {

        case 'Weekly':
          monthlyCost = sub.cost * 4.33;
          break;

        case 'Monthly':
          monthlyCost = sub.cost;
          break;

        case 'Yearly':
          monthlyCost = sub.cost / 12;
          break;
      }

      return sum + monthlyCost;

    }, 0);
  });

  getCategoryIcon(cat: string): string {

    switch (cat) {

      case 'All':
        return 'pi pi-th-large';

      case 'Entertainment':
        return 'pi pi-play';

      case 'Health & Fitness':
        return 'pi pi-heart';

      case 'Utilities':
        return 'pi pi-bolt';

      case 'Finance':
        return 'pi pi-wallet';

      default:
        return 'pi pi-tag';
    }
  }

  getSubCount(cat: string): number {

    const list = this.subscriptions();

    if (cat === 'All') {
      return list.length;
    }

    return list.filter(
      sub => (sub.category || 'Entertainment') === cat
    ).length;
  }

  getCategoryBadgeClass(category?: string): string {

    switch (category) {

      case 'Entertainment':
        return 'bg-pink-50 text-pink-700 border border-pink-200/50';

      case 'Health & Fitness':
        return 'bg-emerald-50 text-emerald-700 border border-emerald-200/50';

      case 'Utilities':
        return 'bg-amber-50 text-amber-700 border border-amber-200/50';

      case 'Finance':
        return 'bg-blue-50 text-blue-700 border border-blue-200/50';

      default:
        return 'bg-pink-50 text-pink-700 border border-pink-200/50';
    }
  }

  parseDate(d: any): Date {

    if (!d) {
      return new Date();
    }

    if (d instanceof Date) {
      return d;
    }

    const parsed = new Date(d);

    return isNaN(parsed.getTime())
      ? new Date()
      : parsed;
  }

  getNextPayment(sub: Subscription): Date | null {

    if (!sub.startDate) {
      return null;
    }

    const start = this.parseDate(sub.startDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (start > today) {
      return start;
    }

    let nextPayment = new Date(start);

    while (nextPayment <= today) {

      if (sub.billingCycle === 'Weekly') {

        nextPayment.setDate(
          nextPayment.getDate() + 7
        );

      } else if (sub.billingCycle === 'Monthly') {

        nextPayment.setMonth(
          nextPayment.getMonth() + 1
        );

      } else if (sub.billingCycle === 'Yearly') {

        nextPayment.setFullYear(
          nextPayment.getFullYear() + 1
        );
      }
    }

    return nextPayment;
  }

  openEditDialog(sub: Subscription): void {

    this.selectedSubscription = { ...sub };

    if (!this.selectedSubscription.category) {
      this.selectedSubscription.category = 'Entertainment';
    }

    if (this.selectedSubscription.startDate) {
      this.selectedSubscription.startDate =
        this.parseDate(this.selectedSubscription.startDate);
    }

    this.showEditDialog = true;
  }

  async saveEdit(): Promise<void> {

    if (
      !this.selectedSubscription.name ||
      this.selectedSubscription.cost <= 0
    ) {
      return;
    }

    if (!this.selectedSubscription.category) {
      this.selectedSubscription.category = 'Entertainment';
    }

    await this.subscriptionService.updateSubscription(
      this.selectedSubscription
    );

    this.showEditDialog = false;
  }

  cancelEdit(): void {
    this.showEditDialog = false;
  }

  async onDelete(id: string): Promise<void> {
    await this.subscriptionService.deleteSubscription(id);
  }
}