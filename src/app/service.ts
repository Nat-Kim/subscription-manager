// // services/subscription.service.ts
// import { Injectable, signal, effect, inject } from '@angular/core';
// import { Subscription } from './interface';
// import { subscriptionList } from './db.data';
// import { SubscriptionFirestoreService } from './subscription-firestore.service';


// @Injectable({
//   providedIn: 'root'
// })
// export class SubscriptionService {

//   private firestoreService = inject(SubscriptionFirestoreService);

//   private subscriptionsSig = signal<Subscription[]>(subscriptionList);

//     constructor() {
//     effect(() => {
//       this.firestoreService.getSubscriptions().subscribe(subs => {
//         this.subscriptionsSig.set(subs);
//       });
//     });
//   }

//   getSubscriptions() {
//     return this.subscriptionsSig;
//   }

//   addSubscription(sub: Subscription) {
//     this.subscriptionsSig.update(list => [...list, sub]);
//   }

//   updateSubscription(updated: Subscription) {
//     this.subscriptionsSig.update(list =>
//       list.map(s => s.id === updated.id ? updated : s)
//     );
//   }

//   deleteSubscription(id: string) {
//     this.subscriptionsSig.update(list =>
//       list.filter(s => s.id !== id)
//     );
//   }
// }
