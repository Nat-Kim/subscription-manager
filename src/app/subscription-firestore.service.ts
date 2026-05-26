// import { Injectable, inject } from '@angular/core';
// import { map } from 'rxjs/operators';
// import {
//   Firestore,
//   collection,
//   collectionData,
//   addDoc,
//   doc,
//   updateDoc,
//   deleteDoc,
//   query,
//   orderBy
// } from '@angular/fire/firestore';
// import { Subscription } from './interface';
// import { Observable } from 'rxjs';
// import { toSignal } from '@angular/core/rxjs-interop';

// @Injectable({ providedIn: 'root' })
// export class SubscriptionFirestoreService {

//   private firestore = inject(Firestore);
//   private collectionRef = collection(this.firestore, 'subscriptions');

//   // 🔥 Create ONE observable
//   private q = query(this.collectionRef, orderBy('createdAt', 'desc'));
//   private subscriptions$ = collectionData(
//     this.q,
//     { idField: 'id' }
//   ) as Observable<Subscription[]>;

//   // 🔥 Convert observable → signal ONCE
//   subscriptions = toSignal(this.subscriptions$, {
//     initialValue: []
//   });

//   // getSubscriptions(): Observable<Subscription[]> {
//   //   return collectionData(this.collectionRef, { idField: 'id' }) as Observable<Subscription[]>;
//   // }

//   addSubscription(sub: Subscription) {
//     return addDoc(this.collectionRef, {
//       name: sub.name,
//       cost: sub.cost,
//       billingCycle: sub.billingCycle,
//       startDate: sub.startDate,
//       category: sub.category || 'Entertainment',
//       createdAt: new Date()
//     });


//   }

//   updateSubscription(sub: Subscription) {
//     const ref = doc(this.firestore, `subscriptions/${sub.id}`);
//     return updateDoc(ref, {
//       name: sub.name,
//       cost: sub.cost,
//       billingCycle: sub.billingCycle,
//       startDate: sub.startDate,
//       category: sub.category || 'Entertainment'
//     });
//   }

//   deleteSubscription(id: string) {
//     const ref = doc(this.firestore, `subscriptions/${id}`);
//     return deleteDoc(ref);
//   }
// }
