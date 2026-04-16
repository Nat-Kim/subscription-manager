import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { PanelModule } from 'primeng/panel';
import { InputTextModule } from 'primeng/inputtext';
import { CalendarModule } from 'primeng/calendar';
import { TooltipModule } from 'primeng/tooltip';
import { TransactionFirestoreService } from '../transaction-firestore.service';
import { Transaction } from '../interface';

@Component({
  selector: 'app-transaction-list',
  standalone: true,
  imports: [CommonModule, FormsModule, TableModule, ButtonModule, DialogModule, PanelModule, InputTextModule, CalendarModule, TooltipModule],
  templateUrl: './transaction-list.component.html'
})
export class TransactionListComponent {
  transactionService = inject(TransactionFirestoreService);
  transactions = this.transactionService.transactions;

  showEditDialog = false;
  selectedTransaction: Transaction | null = null;

  onDelete(id?: string) {
    if (id) {
      this.transactionService.deleteTransaction(id);
    }
  }

  openEditDialog(txn: Transaction) {
    let d = txn.date;
    // Handle Firestore Timestamp if needed
    if (d && (d as any).toDate) {
      d = (d as any).toDate();
    }
    this.selectedTransaction = { ...txn, date: d ? new Date(d) : new Date() };
    this.showEditDialog = true;
  }

  saveEdit() {
    if (this.selectedTransaction) {
      this.transactionService.updateTransaction(this.selectedTransaction);
      this.showEditDialog = false;
      this.selectedTransaction = null;
    }
  }

  cancelEdit() {
    this.showEditDialog = false;
    this.selectedTransaction = null;
  }
}
