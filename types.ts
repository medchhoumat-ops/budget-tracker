
export interface IncomeSource {
  id: string;
  name: string;
  amount: number;
  icon: string;
  color: string;
}

export interface Transaction {
  id: string;
  title: string;
  category: string;
  amount: number;
  date: string;
  time: string;
  type: 'expense' | 'income';
  icon: string;
  color: string;
}

export interface Bill {
  id: string;
  title: string;
  amount: number;
  dueDate: string; // Day of the month
  icon: string;
  color: string;
}

export interface SpendingDay {
  day: string;
  amount: number;
  active?: boolean;
}

export interface Wallet {
  id: string;
  name: string;
  balance: number;
  type: 'card' | 'wallet';
  provider: string;
  gradient: string;
  lastFour?: string;
}

export interface User {
  isLoggedIn: boolean;
  name: string;
  email: string;
  avatar: string;
  provider: 'guest' | 'google';
}
