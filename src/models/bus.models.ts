export interface Bus {
  busId: string;
  operator: string;
  busType: string;
  departureTime: string;
  arrivalTime: string;
  price: number;
  totalSeats: number;
  availableSeats: number;
}

export interface Seat {
  seatNo: string;
  row: number;
  column: number;
  status: 'AVAILABLE' | 'BOOKED';
  type: 'NORMAL' | 'LADIES';
  selected?: boolean;
}

export interface SeatLayoutResponse {
  busId: string;
  date: string;
  layout: {
    rows: number;
    columns: number;
  };
  seats: Seat[];
}
