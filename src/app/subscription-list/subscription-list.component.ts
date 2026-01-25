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

  getMonthlySpent(sub: Subscription): number {
    switch (sub.billingCycle) {
      case 'Weekly':
        return (sub.cost * 52) / 12;
      case 'Monthly':
        return sub.cost;
      case 'Yearly':
        return sub.cost / 12;
      default:
        return 0;
    }
  }

    openEditDialog(sub: Subscription): void {
    // clone to avoid mutating table row before save
    this.selectedSubscription = { ...sub };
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