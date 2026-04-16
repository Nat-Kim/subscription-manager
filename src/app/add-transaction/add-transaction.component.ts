import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { CalendarModule } from 'primeng/calendar';
import { TransactionFirestoreService } from '../transaction-firestore.service';
import { Transaction } from '../interface';

@Component({
  selector: 'app-add-transaction',
  standalone: true,
  imports: [FormsModule, InputTextModule, ButtonModule, CalendarModule],
  templateUrl: './add-transaction.component.html'
})
export class AddTransactionComponent {
  transactionService = inject(TransactionFirestoreService);
  
  transaction: Transaction = {
    name: '',
    amount: null as any,
    date: new Date()
  };

  addTransaction() {
    if (this.transaction.name && this.transaction.amount > 0) {
      this.transactionService.addTransaction(this.transaction).then(() => {
        this.transaction = { name: '', amount: null as any, date: new Date() };
      });
    }
  }
}
