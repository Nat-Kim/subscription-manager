export interface Subscription {
  id?: string;
  name: string;
  cost: number;
  billingCycle: 'Weekly' | 'Monthly' | 'Yearly';
  startDate: Date;
  createdAt?: Date;
}

export interface Budget {
  id?: string;
  name: string;
  amount: number;
  period: 'Weekly' | 'Monthly' | 'Yearly';
  createdAt?: Date;
}

export interface Transaction {
  id?: string;
  name: string;
  amount: number;
  date: Date;
  budgetId?: string;
  createdAt?: Date;
}