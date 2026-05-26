import { Component, inject, effect, signal, computed } from '@angular/core';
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
import { Observable } from 'rxjs';
//import { SubscriptionService } from '../service';
import { SubscriptionFirestoreService } from '../subscription-firestore.service';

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
    FormsModule
  ],
  templateUrl: './subscription-list.component.html'
})
export class SubscriptionListComponent {

  private subscriptionService = inject(SubscriptionFirestoreService);

  // // IMPORTANT: p-table expects an ARRAY, not a signal
  // subscriptions: Subscription[] = [];


  //subscriptions$!: Observable<Subscription[]>;
  // ✅ SIGNAL (not observable)
  subscriptions = this.subscriptionService.subscriptions;

  // Filter signals
  selectedCategory = signal<string>('All');
  selectedBillingCycle = signal<string>('All');

  /** Dialog state */
  showEditDialog = false;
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

  // Computed signal for double-filtering (category & billing cycle)
  filteredSubscriptions = computed(() => {
    const list = this.subscriptions();
    const cat = this.selectedCategory();
    const cycle = this.selectedBillingCycle();

    return list.filter(sub => {
      const subCat = sub.category || 'Entertainment';
      const matchesCategory = cat === 'All' || subCat === cat;
      const matchesCycle = cycle === 'All' || sub.billingCycle === cycle;
      return matchesCategory && matchesCycle;
    });
  });

  // Computed signal for total spent in the selected category (normalized to monthly)
  categoryTotal = computed(() => {
    const list = this.subscriptions();
    const cat = this.selectedCategory();

    const targetList = cat === 'All'
      ? list
      : list.filter(sub => (sub.category || 'Entertainment') === cat);

    return targetList.reduce((sum, sub) => {
      let monthlyCost = 0;
      switch (sub.billingCycle) {
        case 'Weekly': monthlyCost = sub.cost * 4.33; break;
        case 'Monthly': monthlyCost = sub.cost; break;
        case 'Yearly': monthlyCost = sub.cost / 12; break;
      }
      return sum + monthlyCost;
    }, 0);
  });

  getCategoryIcon(cat: string): string {
    switch (cat) {
      case 'All': return 'pi pi-th-large';
      case 'Entertainment': return 'pi pi-play';
      case 'Health & Fitness': return 'pi pi-heart';
      case 'Utilities': return 'pi pi-bolt';
      case 'Finance': return 'pi pi-wallet';
      default: return 'pi pi-tag';
    }
  }

  getSubCount(cat: string): number {
    const list = this.subscriptions();
    if (cat === 'All') return list.length;
    return list.filter(sub => (sub.category || 'Entertainment') === cat).length;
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

  // constructor(private subService: SubscriptionFirestoreService) {
  //   effect(() => {
  //     this.subscriptions = this.subService.getSubscriptions()();
  //   });
  // }

  //  ngOnInit() {
  //   this.subscriptions$ = this.subscriptionService.getSubscriptions();
  // }

  parseDate(d: any): Date {
    if (!d) return new Date();
    if (d instanceof Date) return d;
    if (typeof d.toDate === 'function') return d.toDate();
    if (typeof d.seconds === 'number') return new Date(d.seconds * 1000);
    const parsed = new Date(d);
    return isNaN(parsed.getTime()) ? new Date() : parsed;
  }

  getNextPayment(sub: Subscription): Date | null {
    if (!sub.startDate) return null;

    const start = this.parseDate(sub.startDate);
    const now = new Date();

    if (start > now) return start;

    let nextPayment = new Date(start);
    while (nextPayment <= now) {
      if (sub.billingCycle === 'Weekly') {
        nextPayment.setDate(nextPayment.getDate() + 7);
      } else if (sub.billingCycle === 'Monthly') {
        nextPayment.setMonth(nextPayment.getMonth() + 1);
      } else if (sub.billingCycle === 'Yearly') {
        nextPayment.setFullYear(nextPayment.getFullYear() + 1);
      } else {
        break; // safety
      }
    }
    return nextPayment;
  }

  openEditDialog(sub: Subscription): void {
    // clone to avoid mutating table row before save
    this.selectedSubscription = { ...sub };
    if (!this.selectedSubscription.category) {
      this.selectedSubscription.category = 'Entertainment';
    }
    const dateValue = this.selectedSubscription.startDate;
    if (dateValue) {
      this.selectedSubscription.startDate = this.parseDate(dateValue);
    }
    this.showEditDialog = true;
  }

  saveEdit(): void {
    if (!this.selectedSubscription.name || this.selectedSubscription.cost <= 0) {
      return;
    }
    if (!this.selectedSubscription.category) {
      this.selectedSubscription.category = 'Entertainment';
    }

    this.subscriptionService.updateSubscription(this.selectedSubscription);
    this.showEditDialog = false;
  }

  cancelEdit(): void {
    this.showEditDialog = false;
  }

  onDelete(id: string): void {
    this.subscriptionService.deleteSubscription(id);
  }
}