import { Injectable } from '@angular/core';
import { ApiResponse, Expense, ExpenseSummary } from '../../shared/models';
import { ApiService } from './api.service';

@Injectable({ providedIn: 'root' })
export class BudgetService {
  constructor(private api: ApiService) {}

  list(tripId: string) {
    return this.api.get<ApiResponse<Expense[]>>(`expenses/${tripId}`);
  }

  create(tripId: string, expense: Partial<Expense>) {
    return this.api.post<ApiResponse<Expense>>(`expenses/${tripId}`, expense);
  }

  update(expenseId: string, expense: Partial<Expense>) {
    return this.api.put<ApiResponse<Expense>>(`expenses/${expenseId}`, expense);
  }

  delete(expenseId: string) {
    return this.api.delete<ApiResponse<null>>(`expenses/${expenseId}`);
  }

  summary(tripId: string) {
    return this.api.get<ApiResponse<ExpenseSummary>>(`expenses/${tripId}/summary`);
  }
}
