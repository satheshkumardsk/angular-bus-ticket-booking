import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Bus, SeatLayoutResponse } from '../models/bus.models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor() {}

  searchBuses(): Observable<Bus[]> {
    return of([
      {
        busId: 'BUS101',
        operator: 'KPN Travels',
        busType: 'AC Sleeper',
        departureTime: '22:30',
        arrivalTime: '06:30',
        price: 850,
        totalSeats: 30,
        availableSeats: 12,
      },
    ]);
  }

  getSeatLayout(busId: string): Observable<SeatLayoutResponse> {
    const mockResponse: SeatLayoutResponse = {
      busId,
      date: '2025-03-10',
      layout: {
        rows: 6,
        columns: 5,
      },
      seats: [],
    };

    // generate 30 seats dynamically
    let seatNo = 1;

    for (let r = 1; r <= 6; r++) {
      for (let c = 1; c <= 5; c++) {
        mockResponse.seats.push({
          seatNo: seatNo.toString(),
          row: r,
          column: c,
          status: seatNo % 7 === 0 ? 'BOOKED' : 'AVAILABLE',
          type: seatNo % 5 === 0 ? 'LADIES' : 'NORMAL',
        });
        seatNo++;
      }
    }

    return of(mockResponse);
  }
}
