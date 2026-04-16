import { Injectable, inject } from '@angular/core';
import { Firestore, collection, collectionData, addDoc, doc, updateDoc, deleteDoc, query, orderBy } from '@angular/fire/firestore';
import { Transaction } from './interface';
import { Observable } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';

@Injectable({ providedIn: 'root' })
export class TransactionFirestoreService {
  private firestore = inject(Firestore);
  private collectionRef = collection(this.firestore, 'transactions');

  private q = query(this.collectionRef, orderBy('createdAt', 'desc'));
  private transactions$ = collectionData(this.q, { idField: 'id' }) as Observable<Transaction[]>;

  transactions = toSignal(this.transactions$, { initialValue: [] });

  addTransaction(transaction: Transaction) {
    return addDoc(this.collectionRef, {
      ...transaction,
      createdAt: new Date()
    });
  }

  updateTransaction(transaction: Transaction) {
    const ref = doc(this.firestore, `transactions/${transaction.id}`);
    return updateDoc(ref, {
      name: transaction.name,
      amount: transaction.amount,
      date: transaction.date,
      budgetId: transaction.budgetId
    });
  }

  deleteTransaction(id: string) {
    const ref = doc(this.firestore, `transactions/${id}`);
    return deleteDoc(ref);
  }
}
