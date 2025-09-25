// API types derived from API.md

export interface EventResponse {
  eventId: string;
  namePub: string;
  description: string;
  currencyIso: string;
  dateFrom: string;
  dateTo: string;
  headerImageUrl: string;
  place: string;
}

export interface TicketType {
  id: string;
  name: string;
  price: number;
}

export interface SeatItem {
  seatId: string;
  place: number;
  ticketTypeId: string;
}

export interface SeatRow {
  seatRow: number;
  seats: SeatItem[];
}

export interface EventTicketsResponse {
  ticketTypes: TicketType[];
  seatRows: SeatRow[];
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  user: {
    firstName: string;
    lastName: string;
    email: string;
  };
}

export interface CreateOrderRequest {
  eventId: string;
  tickets: Array<{
    ticketTypeId: string;
    seatId: string;
  }>;
  user: {
    email: string;
    firstName: string;
    lastName: string;
  };
}

export interface CreateOrderResponse {
  message: string;
  orderId: string;
  tickets: Array<unknown>;
  user: {
    email: string;
    firstName: string;
    lastName: string;
  };
  totalAmount: number;
}
