import { Component, inject, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { SeatSelectionStateService } from '../../services/seat-selection-state.service';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-book',
  templateUrl: './book.component.html',
  styleUrls: ['./book.component.css'],
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
})
export class BookComponent implements OnInit {
  apiService = inject(ApiService);
  seatSelectionService = inject(SeatSelectionStateService);
  selectedSeats: string[] = [];
  bookingForm!: FormGroup;

  constructor(private fb: FormBuilder) {
    this.bookingForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
    });
  }

  ngOnInit() {
    this.seatSelectionService.selectedSeats$.subscribe(
      (selectedSeats: string[]) => {
        this.selectedSeats = selectedSeats;
      }
    );
  }

  book() {
    console.log(this.selectedSeats);
    console.log(this.bookingForm.value);
  }
}
