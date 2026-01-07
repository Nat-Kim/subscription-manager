// services/subscription.service.ts
import { Injectable, signal } from '@angular/core';
import { Subscription } from './interface';
import { subscriptionList } from './db.data';

@Injectable({
  providedIn: 'root'
})
export class SubscriptionService {

  private subscriptionsSig = signal<Subscription[]>(subscriptionList);

  getSubscriptions() {
    return this.subscriptionsSig;
  }

  addSubscription(sub: Subscription) {
    this.subscriptionsSig.update(list => [...list, sub]);
  }

  updateSubscription(updated: Subscription) {
    this.subscriptionsSig.update(list =>
      list.map(s => s.id === updated.id ? updated : s)
    );
  }

  deleteSubscription(id: string) {
    this.subscriptionsSig.update(list =>
      list.filter(s => s.id !== id)
    );
  }
}
