import { Component } from '@angular/core';
import { ExpenseService } from '../services/expense.service';
import { Expense } from '../models/expense.model';
import { Observable } from 'rxjs';
@Component({
  selector: 'app-expense-list',
  templateUrl: './expense-list.component.html',
  styleUrls: ['./expense-list.component.css']
})
export class ExpenseListComponent {
  expenses$: Observable<Expense[]>;
  newExpense: Expense = { name: '', amount: 0, category: '', account: '' };
  isFormVisible = false;
  categories = ['Food', 'Transport', 'Bills', 'Entertainment'];
  accounts = ['Cash', 'Card', 'Bank'];

  constructor(private expenseService: ExpenseService) {
    this.expenses$ = this.expenseService.expenses$;
  }
   openExpenseForm() { this.isFormVisible = true; }
  closeExpenseForm() { this.isFormVisible = false; this.resetForm(); }

  addExpense(form?: any) {
    if (form && form.invalid) return;
    if (!this.newExpense.name || this.newExpense.amount <= 0) return;
    this.expenseService.addExpense({ ...this.newExpense });
    this.resetForm();
    this.isFormVisible = false;
  }
  deleteExpense(index: number) {
    this.expenseService.deleteExpense(index);
  }

  private resetForm() {
    this.newExpense = { name: '', amount: 0, category: '', account: '' };
  }
}




