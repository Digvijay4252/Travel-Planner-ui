import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BudgetService } from '../../../core/services/budget.service';
import { TripService } from '../../../core/services/trip.service';
import { Expense, ExpenseSummary, Trip } from '../../../shared/models';

@Component({
  selector: 'app-budget',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './budget.component.html',
  styleUrl: './budget.component.css'
})
export class BudgetComponent implements OnInit {
  tripId = this.route.snapshot.paramMap.get('id')!;
  trip?: Trip;
  expenses: Expense[] = [];
  summary: ExpenseSummary = { totalAmount: 0, costPerPerson: 0, categoryBreakdown: {} };
  currency = 'USD';
  loading = false;
  error = '';

  form = this.fb.group({
    category: ['food', Validators.required],
    title: ['', Validators.required],
    amount: [0, [Validators.required, Validators.min(0)]],
    currency: ['USD', Validators.required],
    date: [new Date().toISOString().slice(0, 10), Validators.required],
    notes: ['']
  });

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private budgetService: BudgetService,
    private tripService: TripService
  ) {}

  ngOnInit() {
    this.tripService.get(this.tripId).subscribe({
      next: (res) => this.trip = res.data,
      error: (err) => this.error = err?.error?.message || 'Could not load trip'
    });
    this.loadBudget();
  }

  get largestCategory() {
    const entries = Object.entries(this.summary.categoryBreakdown || {});
    if (!entries.length) return 'None';
    return entries.sort((a, b) => b[1] - a[1])[0][0];
  }

  saveExpense() {
    if (this.form.invalid) return;
    this.loading = true;
    this.error = '';
    const value = this.form.getRawValue();
    const payload: Partial<Expense> = {
      category: (value.category || 'food') as Expense['category'],
      title: value.title || '',
      amount: value.amount || 0,
      currency: value.currency || 'USD',
      date: value.date || new Date().toISOString().slice(0, 10),
      notes: value.notes || ''
    };
    this.budgetService.create(this.tripId, payload).subscribe({
      next: () => {
        this.form.patchValue({ title: '', amount: 0, notes: '' });
        this.loadBudget();
      },
      error: (err) => {
        this.error = err?.error?.message || 'Could not save expense';
        this.loading = false;
      }
    });
  }

  deleteExpense(expense: Expense) {
    if (!expense._id || !confirm('Delete this expense?')) return;
    this.budgetService.delete(expense._id).subscribe({
      next: () => this.loadBudget(),
      error: (err) => this.error = err?.error?.message || 'Could not delete expense'
    });
  }

  private loadBudget() {
    this.budgetService.list(this.tripId).subscribe({
      next: (res) => {
        this.expenses = res.data;
        this.currency = this.expenses[0]?.currency || 'USD';
        this.loading = false;
      },
      error: (err) => {
        this.error = err?.error?.message || 'Could not load expenses';
        this.loading = false;
      }
    });

    this.budgetService.summary(this.tripId).subscribe({
      next: (res) => this.summary = res.data,
      error: (err) => this.error = err?.error?.message || 'Could not load summary'
    });
  }
}
