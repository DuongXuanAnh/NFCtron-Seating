import {
  CreateOrderRequest,
  CreateOrderResponse,
  EventResponse,
  EventTicketsResponse,
  LoginRequest,
  LoginResponse,
} from "@/lib/types.ts";

const BASE_URL = "https://nfctron-frontend-seating-case-study-2024.vercel.app";

async function http<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
  const res = await fetch(input, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`HTTP ${res.status}: ${text}`);
  }
  return (await res.json()) as T;
}

export const api = {
  getEvent: () => http<EventResponse>(`${BASE_URL}/event`),
  getEventTickets: (eventId: string) =>
    http<EventTicketsResponse>(
      `${BASE_URL}/event-tickets?eventId=${encodeURIComponent(eventId)}`
    ),
  login: (payload: LoginRequest) =>
    http<LoginResponse>(`${BASE_URL}/login`, {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  createOrder: (payload: CreateOrderRequest) =>
    http<CreateOrderResponse>(`${BASE_URL}/order`, {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};

export type { EventResponse, EventTicketsResponse };
