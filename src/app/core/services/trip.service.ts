import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiResponse, Trip, TripPayload } from '../../shared/models';
import { ApiService } from './api.service';

interface TripList {
  total: number;
  page: number;
  limit: number;
  pages: number;
  trips: Trip[];
}

@Injectable({ providedIn: 'root' })
export class TripService {
  constructor(private api: ApiService) {}

  create(trip: Partial<TripPayload>): Observable<ApiResponse<Trip>> {
    return this.api.post<ApiResponse<Trip>>('trips', trip);
  }

  list(page = 1, limit = 10, status?: string) {
    const statusParam = status && status !== 'all' ? `&status=${status}` : '';
    return this.api.get<ApiResponse<TripList>>(`trips?page=${page}&limit=${limit}${statusParam}`);
  }

  get(id: string) {
    return this.api.get<ApiResponse<Trip>>(`trips/${id}`);
  }

  update(id: string, data: Partial<TripPayload>) {
    return this.api.put<ApiResponse<Trip>>(`trips/${id}`, data);
  }

  delete(id: string) {
    return this.api.delete<ApiResponse<null>>(`trips/${id}`);
  }
}
