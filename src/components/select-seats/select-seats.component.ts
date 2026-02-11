import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Seat, SeatLayoutResponse } from '../../models/bus.models';
import { CommonModule } from '@angular/common';
import { SeatSelectionStateService } from '../../services/seat-selection-state.service';

@Component({
  selector: 'app-select-seats',
  templateUrl: './select-seats.component.html',
  styleUrls: ['./select-seats.component.css'],
  imports: [CommonModule],
  standalone: true,
})
export class SelectSeatsComponent implements OnInit {
  apiService = inject(ApiService);
  seatSelectionService = inject(SeatSelectionStateService);
  router = inject(Router);

  constructor(private activatedRoute: ActivatedRoute) {}
  rows: number[] = [];
  columns: number[] = [];
  seatLayoutResponse!: SeatLayoutResponse;
  selectedSeats: string[] = [];

  ngOnInit() {
    const busId = this.activatedRoute.snapshot.paramMap.get('id');
    if (busId) {
      this.apiService.getSeatLayout(busId).subscribe({
        next: (response: SeatLayoutResponse) => {
          this.seatLayoutResponse = response;
          this.rows = new Array(response.layout.rows);
          this.columns = new Array(response.layout.columns);
        },
        error: (error) => {},
      });
    }
  }

  getSeatDetails(row: number, col: number): Seat | undefined {
    return this.seatLayoutResponse.seats.find(
      (seat) => seat.column === col && seat.row === row
    );
  }

  setSeatSelection(row: number, col: number) {
    this.seatLayoutResponse.seats.forEach((seat) => {
      if (seat.row === row && seat.column === col) {
        seat.selected = !seat.selected;
        if (seat.selected) {
          this.selectedSeats.push(seat.seatNo);
        } else {
          this.selectedSeats = this.selectedSeats.filter(
            (seatNo) => seatNo !== seat.seatNo
          );
        }
      }
    });
  }

  proceedToBook() {
    this.seatSelectionService.setSelectedSeats(this.selectedSeats);
    this.router.navigate([
      'booking',
      this.activatedRoute.snapshot.paramMap.get('id'),
    ]);
  }
}
