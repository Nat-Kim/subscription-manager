import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PanelModule } from 'primeng/panel';
import { CardModule } from 'primeng/card';
import { BudgetFirestoreService } from '../budget-firestore.service';
import { TransactionFirestoreService } from '../transaction-firestore.service';

@Component({
  selector: 'app-budget-summary',
  standalone: true,
  imports: [CommonModule, PanelModule, CardModule],
  templateUrl: './budget-summary.component.html',
  styleUrl: './budget-summary.component.scss'
})
export class BudgetSummaryComponent {
  private budgetService = inject(BudgetFirestoreService);
  private transactionService = inject(TransactionFirestoreService);

  totalBudget = computed(() => {
    return this.budgetService.budgets().reduce((acc, curr) => acc + curr.amount, 0);
  });

  totalSpent = computed(() => {
    return this.transactionService.transactions().reduce((acc, curr) => acc + curr.amount, 0);
  });

  remaining = computed(() => {
    return this.totalBudget() - this.totalSpent();
  });
}
