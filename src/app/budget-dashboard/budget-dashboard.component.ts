import { Component } from '@angular/core';
import { BudgetSummaryComponent } from '../budget-summary/budget-summary.component';
import { TransactionListComponent } from '../transaction-list/transaction-list.component';
import { AddTransactionComponent } from '../add-transaction/add-transaction.component';

@Component({
  selector: 'app-budget-dashboard',
  standalone: true,
  imports: [BudgetSummaryComponent, TransactionListComponent, AddTransactionComponent],
  templateUrl: './budget-dashboard.component.html',
})
export class BudgetDashboardComponent {
}
