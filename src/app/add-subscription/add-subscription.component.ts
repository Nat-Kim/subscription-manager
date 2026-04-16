import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';
import { CalendarModule } from 'primeng/calendar';

import { Subscription } from '../interface';
//import { SubscriptionService } from '../service';
import { SubscriptionFirestoreService } from '../subscription-firestore.service';

@Component({
  selector: 'app-add-subscription',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ButtonModule,
    InputTextModule,
    DropdownModule,
    CalendarModule
  ],
  templateUrl: './add-subscription.component.html'
})
export class AddSubscriptionComponent {

  private subscriptionService = inject(SubscriptionFirestoreService);

  // 🔥 Firestore-friendly form model (NO id)
  subscription: Omit<Subscription, 'id'> = {
    name: '',
    cost: 0,
    billingCycle: 'Monthly',
    startDate: new Date()
  };

  billingCycles: Subscription['billingCycle'][] = [
    'Weekly',
    'Monthly',
    'Yearly'
  ];

  addSubscription(): void {
    if (!this.subscription.name || this.subscription.cost <= 0) {
      alert('Please enter a valid name and cost.');
      return;
    }

    // ✅ Firestore generates the ID
    this.subscriptionService.addSubscription(this.subscription);

    // Reset form
    this.subscription = {
      name: '',
      cost: 0,
      billingCycle: 'Monthly',
      startDate: new Date()
    };
  }
}
