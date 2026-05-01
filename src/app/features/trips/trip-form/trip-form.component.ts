import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TripService } from '../../../core/services/trip.service';
import { TripPayload } from '../../../shared/models';

function dateRangeValidator(control: AbstractControl): ValidationErrors | null {
  const startDate = control.get('startDate')?.value;
  const endDate = control.get('endDate')?.value;
  if (!startDate || !endDate) return null;
  return new Date(startDate) > new Date(endDate) ? { invalidDateRange: true } : null;
}

@Component({
  selector: 'app-trip-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './trip-form.component.html',
  styleUrl: './trip-form.component.css'
})
export class TripFormComponent implements OnInit {
  tripId = this.route.snapshot.paramMap.get('id');
  loading = false;
  error = '';

  form = this.fb.group({
    destination: ['', Validators.required],
    startDate: ['', Validators.required],
    endDate: ['', Validators.required],
    numberOfTravelers: [1, [Validators.required, Validators.min(1)]],
    status: ['upcoming', Validators.required],
    coverImage: ['']
  }, { validators: dateRangeValidator });

  constructor(
    private fb: FormBuilder,
    private tripService: TripService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    if (!this.tripId) return;
    this.tripService.get(this.tripId).subscribe({
      next: (res) => {
        const trip = res.data;
        this.form.patchValue({
          destination: trip.destination,
          startDate: trip.startDate?.slice(0, 10),
          endDate: trip.endDate?.slice(0, 10),
          numberOfTravelers: trip.numberOfTravelers,
          status: trip.status,
          coverImage: trip.coverImage || ''
        });
      },
      error: (err) => this.error = err?.error?.message || 'Could not load trip'
    });
  }

  submit() {
    if (this.form.invalid) return;
    this.loading = true;
    this.error = '';
    const value = this.form.getRawValue();
    const payload: Partial<TripPayload> = {
      destination: value.destination || '',
      startDate: value.startDate || '',
      endDate: value.endDate || '',
      numberOfTravelers: value.numberOfTravelers || 1,
      status: (value.status || 'upcoming') as TripPayload['status'],
      coverImage: value.coverImage || ''
    };
    const request = this.tripId
      ? this.tripService.update(this.tripId, payload)
      : this.tripService.create(payload);

    request.subscribe({
      next: (res) => this.router.navigate(['/trips', res.data._id]),
      error: (err) => {
        this.error = err?.error?.message || 'Failed to save trip';
        this.loading = false;
      }
    });
  }
}
