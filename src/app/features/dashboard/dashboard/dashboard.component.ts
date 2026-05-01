import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TripService } from '../../../core/services/trip.service';
import { Trip } from '../../../shared/models';

type TripFilter = 'all' | 'upcoming' | 'ongoing' | 'completed';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  filters: TripFilter[] = ['all', 'upcoming', 'ongoing', 'completed'];
  filter: TripFilter = 'all';
  trips: Trip[] = [];
  allTrips: Trip[] = [];
  loading = true;
  error = '';

  constructor(private tripService: TripService) {}

  ngOnInit() {
    this.loadTrips();
  }

  get totalTrips() {
    return this.allTrips.length;
  }

  setFilter(filter: TripFilter) {
    this.filter = filter;
    this.trips = filter === 'all' ? this.allTrips : this.allTrips.filter((trip) => trip.status === filter);
  }

  countByStatus(status: Trip['status']) {
    return this.allTrips.filter((trip) => trip.status === status).length;
  }

  private loadTrips() {
    this.loading = true;
    this.tripService.list(1, 50).subscribe({
      next: (res) => {
        this.allTrips = res.data.trips;
        this.setFilter(this.filter);
        this.loading = false;
      },
      error: (err) => {
        this.error = err?.error?.message || 'Could not load trips';
        this.loading = false;
      }
    });
  }
}
