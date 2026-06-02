import { Component, inject, Output, EventEmitter } from '@angular/core';

import { FormsModule } from '@angular/forms';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';

import { Subscription } from '../interface';
//import { SubscriptionService } from '../service';

import { SubscriptionSupabaseService } from '../subscriptions-supabase.service';

@Component({
  selector: 'app-add-subscription',
  standalone: true,
  imports: [
    FormsModule,
    ButtonModule,
    InputTextModule,
    SelectModule,
    DatePickerModule
  ],
  templateUrl: './add-subscription.component.html'
})
export class AddSubscriptionComponent {

  private subscriptionService = inject(SubscriptionSupabaseService);

  @Output() close = new EventEmitter<void>();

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

  async addSubscription(): Promise<void> {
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
    await this.subscriptionService.addSubscription(this.subscription);

    // Reset form
    this.resetForm();

    // Emit close
    this.close.emit();
  }

  cancel(): void {
    this.resetForm();
    this.close.emit();
  }

  private resetForm(): void {
    this.subscription = {
      name: '',
      cost: 0,
      billingCycle: 'Monthly',
      startDate: new Date(),
      category: 'Entertainment'
    };
  }
}

