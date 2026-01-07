import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';

import { Subscription } from '../interface';
import { SubscriptionService } from '../service';

@Component({
  selector: 'app-add-subscription',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ButtonModule,
    InputTextModule,
    DropdownModule
  ],
  templateUrl: './add-subscription.component.html'
})
export class AddSubscriptionComponent {

  private subscriptionService = inject(SubscriptionService);

  // Form model
  subscription: Subscription = {
    id: '',
    name: '',
    cost: 0,
    billingCycle: 'Monthly'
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

    this.subscriptionService.addSubscription({
      ...this.subscription,
      id: crypto.randomUUID()
    });

    // Reset form
    this.subscription = {
      id: '',
      name: '',
      cost: 0,
      billingCycle: 'Monthly'
    };
  }
}
