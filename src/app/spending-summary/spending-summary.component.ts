import { Component } from '@angular/core';
import { PanelModule } from 'primeng/panel';
import { CardModule } from 'primeng/card';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-spending-summary',
  imports: [PanelModule, CardModule, CommonModule ],
  templateUrl: './spending-summary.component.html',
  styleUrl: './spending-summary.component.scss'
})
export class SpendingSummaryComponent {
  weeklyTotal = 42.99;
  monthlyTotal = 165.45;
  yearlyTotal = 1985.40;
}
