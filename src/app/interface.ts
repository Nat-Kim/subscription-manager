export interface Subscription {
  id?: string;
  name: string;
  cost: number;
  billingCycle: 'Weekly' | 'Monthly' | 'Yearly';
  createdAt?: Date;
}