import { Injectable, inject } from '@angular/core';
import { map } from 'rxjs/operators';
import {
  Firestore,
  collection,
  collectionData,
  addDoc,
  doc,
  updateDoc,
  deleteDoc
} from '@angular/fire/firestore';
import { Subscription } from './interface';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SubscriptionFirestoreService {

  private firestore = inject(Firestore);
  private collectionRef = collection(this.firestore, 'subscriptions');

  getSubscriptions(): Observable<Subscription[]> {
    return collectionData(this.collectionRef, { idField: 'id' }) as Observable<Subscription[]>;
  }

  addSubscription(sub: Subscription) {
    return addDoc(this.collectionRef, {
      name: sub.name,
      cost: sub.cost,
      billingCycle: sub.billingCycle,
      createdAt: new Date()
    });

    
  }

  updateSubscription(sub: Subscription) {
    const ref = doc(this.firestore, `subscriptions/${sub.id}`);
    return updateDoc(ref, {
      name: sub.name,
      cost: sub.cost,
      billingCycle: sub.billingCycle
    });
  }

  deleteSubscription(id: string) {
    const ref = doc(this.firestore, `subscriptions/${id}`);
    return deleteDoc(ref);
  }
}
