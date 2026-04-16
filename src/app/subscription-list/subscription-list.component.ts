import { Component, inject, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';
import { PanelModule } from 'primeng/panel';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';
import { CalendarModule } from 'primeng/calendar';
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
    DropdownModule,
    CalendarModule,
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

    /** Dialog state */
  showEditDialog = false;
  selectedSubscription!: Subscription;

    billingCycles: Subscription['billingCycle'][] = [
    'Weekly',
    'Monthly',
    'Yearly'
  ];

// constructor(private subService: SubscriptionFirestoreService) {
//   effect(() => {
//     this.subscriptions = this.subService.getSubscriptions()();
//   });
// }

//  ngOnInit() {
//   this.subscriptions$ = this.subscriptionService.getSubscriptions();
// }

  getNextPayment(sub: Subscription): Date | null {
    if (!sub.startDate) return null;

    // Handle Firestore Timestamp or ISO string
    const start = (sub.startDate as any)?.toDate?.() || new Date(sub.startDate);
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
    const dateValue = this.selectedSubscription.startDate;
    if (dateValue) {
      this.selectedSubscription.startDate = (dateValue as any)?.toDate?.() || new Date(dateValue);
    }
    this.showEditDialog = true;
  }

    saveEdit(): void {
    if (!this.selectedSubscription.name || this.selectedSubscription.cost <= 0) {
      return;
    }

    this.subscriptionService.updateSubscription(this.selectedSubscription);
    this.showEditDialog = false;
  }

  // onEdit(sub: Subscription): void {
  //   console.log('Edit:', sub);
  //   // later: open PrimeNG dialog
  // }

    cancelEdit(): void {
    this.showEditDialog = false;
  }

 onDelete(id: string): void {
  this.subscriptionService.deleteSubscription(id);
  // NO manual refresh needed
}
}