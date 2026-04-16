import { Injectable, inject } from '@angular/core';
import { Firestore, collection, collectionData, addDoc, doc, updateDoc, deleteDoc, query, orderBy } from '@angular/fire/firestore';
import { Budget } from './interface';
import { Observable } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';

@Injectable({ providedIn: 'root' })
export class BudgetFirestoreService {
  private firestore = inject(Firestore);
  private collectionRef = collection(this.firestore, 'budgets');

  private q = query(this.collectionRef, orderBy('createdAt', 'desc'));
  private budgets$ = collectionData(this.q, { idField: 'id' }) as Observable<Budget[]>;

  budgets = toSignal(this.budgets$, { initialValue: [] });

  addBudget(budget: Budget) {
    return addDoc(this.collectionRef, {
      ...budget,
      createdAt: new Date()
    });
  }

  updateBudget(budget: Budget) {
    const ref = doc(this.firestore, `budgets/${budget.id}`);
    return updateDoc(ref, {
      name: budget.name,
      amount: budget.amount,
      period: budget.period
    });
  }

  deleteBudget(id: string) {
    const ref = doc(this.firestore, `budgets/${id}`);
    return deleteDoc(ref);
  }
}
