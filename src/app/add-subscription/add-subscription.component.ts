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
    startDate: new Date(),
    category: 'Entertainment'
  };

  billingCycles: Subscription['billingCycle'][] = [
    'Weekly',
    'Monthly',
    'Yearly'
  ];

  categories: NonNullable<Subscription['category']>[] = [
    'Entertainment',
    'Health & Fitness',
    'Utilities',
    'Finance'
  ];

  isDuplicate(): boolean {
    const currentName = this.subscription.name?.trim().toLowerCase();
    if (!currentName) return false;
    
    // Check against active Firestore subscriptions list
    return this.subscriptionService.subscriptions().some(
      sub => sub.name.trim().toLowerCase() === currentName
    );
  }

  addSubscription(): void {
    if (!this.subscription.name || this.subscription.cost <= 0) {
      alert('Please enter a valid name and cost.');
      return;
    }

    // ⚠️ Warn user about duplicate subscriptions
    if (this.isDuplicate()) {
      const confirmAdd = confirm(`You already have a subscription named "${this.subscription.name}". Do you want to add this duplicate subscription?`);
      if (!confirmAdd) {
        return;
      }
    }

    // ✅ Firestore generates the ID
    this.subscriptionService.addSubscription(this.subscription);

    // Reset form
    this.subscription = {
      name: '',
      cost: 0,
      billingCycle: 'Monthly',
      startDate: new Date(),
      category: 'Entertainment'
    };
  }
}
