import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Expense } from '../models/expense.model';

@Injectable({ providedIn: 'root' })
export class ExpenseService {
  private expensesKey = 'expenses';
  private expensesSubject = new BehaviorSubject<Expense[]>(this.loadFromStorage());
  expenses$ = this.expensesSubject.asObservable();

  private loadFromStorage(): Expense[] {
    try {
      const raw = localStorage.getItem(this.expensesKey);
      return raw ? JSON.parse(raw) as Expense[] : [];
    } catch (e) {
      console.error('Failed to parse expenses from localStorage', e);
      return [];
    }
  }

  private saveToStorage(list: Expense[]) {
    try {
      localStorage.setItem(this.expensesKey, JSON.stringify(list));
    } catch (e) {
      console.error('Failed to save expenses to localStorage', e);
    }
  }

  addExpense(expense: Expense) {
    const current = [...this.expensesSubject.value];
    current.push(expense);
    this.saveToStorage(current);
    this.expensesSubject.next(current);
  }

  deleteExpense(index: number) {
    const current = [...this.expensesSubject.value];
    if (index < 0 || index >= current.length) {
      console.warn('deleteExpense: invalid index', index);
      return;
    }
    current.splice(index, 1);
    this.saveToStorage(current);
    this.expensesSubject.next(current);
  }
}
