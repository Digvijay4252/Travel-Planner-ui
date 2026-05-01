import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ItineraryService } from '../../../core/services/itinerary.service';
import { TripService } from '../../../core/services/trip.service';
import { Activity, ItineraryDay, Trip } from '../../../shared/models';

@Component({
  selector: 'app-itinerary',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './itinerary.component.html',
  styleUrl: './itinerary.component.css'
})
export class ItineraryComponent implements OnInit {
  tripId = this.route.snapshot.paramMap.get('id')!;
  trip?: Trip;
  days: ItineraryDay[] = [];
  selectedDay?: ItineraryDay;
  loading = false;
  error = '';

  form = this.fb.group({
    time: [''],
    title: ['', Validators.required],
    category: ['sightseeing', Validators.required],
    location: [''],
    description: ['']
  });

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private tripService: TripService,
    private itineraryService: ItineraryService
  ) {}

  ngOnInit() {
    this.tripService.get(this.tripId).subscribe({
      next: (res) => {
        this.trip = res.data;
        this.loadDays();
      },
      error: (err) => this.error = err?.error?.message || 'Could not load trip'
    });
  }

  get displayDays() {
    if (!this.trip) return this.days;
    const total = this.tripLength(this.trip);
    return Array.from({ length: total }, (_, index) => {
      const day = this.days.find((item) => item.day === index + 1);
      return day || {
        tripId: this.tripId,
        day: index + 1,
        date: this.addDays(this.trip!.startDate, index).toISOString(),
        activities: []
      };
    });
  }

  selectDay(day: ItineraryDay) {
    this.selectedDay = day;
    this.form.reset({ time: '', title: '', category: 'sightseeing', location: '', description: '' });
  }

  saveActivity() {
    if (this.form.invalid) return;
    const day = this.selectedDay || this.displayDays[0];
    const activity = this.form.value as Activity;
    const activities = [...day.activities, activity];
    this.loading = true;
    this.error = '';
    this.itineraryService.saveDay(this.tripId, { day: day.day, activities }).subscribe({
      next: () => {
        this.form.reset({ time: '', title: '', category: 'sightseeing', location: '', description: '' });
        this.loadDays();
      },
      error: (err) => {
        this.error = err?.error?.message || 'Could not save activity';
        this.loading = false;
      }
    });
  }

  private loadDays() {
    this.itineraryService.getDays(this.tripId).subscribe({
      next: (res) => {
        this.days = res.data;
        this.selectedDay = this.displayDays[0];
        this.loading = false;
      },
      error: (err) => {
        this.error = err?.error?.message || 'Could not load itinerary';
        this.loading = false;
      }
    });
  }

  private tripLength(trip: Trip) {
    const start = new Date(trip.startDate).getTime();
    const end = new Date(trip.endDate).getTime();
    return Math.max(Math.round((end - start) / 86400000) + 1, 1);
  }

  private addDays(date: string, days: number) {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }
}
