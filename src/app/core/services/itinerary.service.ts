import { Injectable } from '@angular/core';
import { ApiResponse, ItineraryDay } from '../../shared/models';
import { ApiService } from './api.service';

@Injectable({ providedIn: 'root' })
export class ItineraryService {
  constructor(private api: ApiService) {}

  getDays(tripId: string) {
    return this.api.get<ApiResponse<ItineraryDay[]>>(`itinerary/${tripId}`);
  }

  saveDay(tripId: string, dayData: Partial<ItineraryDay>) {
    return this.api.post<ApiResponse<ItineraryDay>>(`itinerary/${tripId}`, dayData);
  }

  updateDay(tripId: string, dayId: string, dayData: Partial<ItineraryDay>) {
    return this.api.put<ApiResponse<ItineraryDay>>(`itinerary/${tripId}/${dayId}`, dayData);
  }

  deleteDay(tripId: string, dayId: string) {
    return this.api.delete<ApiResponse<null>>(`itinerary/${tripId}/${dayId}`);
  }
}
