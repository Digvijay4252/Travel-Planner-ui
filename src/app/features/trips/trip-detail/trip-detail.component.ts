import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TripService } from '../../../core/services/trip.service';
import { Trip } from '../../../shared/models';

@Component({
  selector: 'app-trip-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './trip-detail.component.html',
  styleUrl: './trip-detail.component.css'
})
export class TripDetailComponent implements OnInit {
  trip?: Trip;
  error = '';

  constructor(private route: ActivatedRoute, private tripService: TripService, private router: Router) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.tripService.get(id).subscribe({
      next: (res) => this.trip = res.data,
      error: (err) => this.error = err?.error?.message || 'Could not load trip'
    });
  }

  deleteTrip() {
    if (!this.trip || !confirm('Delete this trip? This cannot be undone.')) return;
    this.tripService.delete(this.trip._id).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: (err) => this.error = err?.error?.message || 'Delete failed'
    });
  }
}
