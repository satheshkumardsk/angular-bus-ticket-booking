import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SeatSelectionStateService {
  private selectedSeats = new BehaviorSubject<string[]>([]);
  selectedSeats$ = this.selectedSeats.asObservable();
  constructor() {}

  setSelectedSeats(selectedSeats: string[]) {
    this.selectedSeats.next(selectedSeats);
  }
}
