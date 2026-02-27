// src/api/models.ts

export interface Unit {
  id: string;
  name: string;
  floor: number;
  areaM2: number;
  baseType: 'Studio' | '1 Bedroom' | '2 Bedroom' | 'Suite' | string;
  subtype: string;
  photos: string[];
  features: string[];
  status: 'available' | 'reserved' | 'occupied' | 'out_of_service';
  priceMonthly: number; // base price
}

export interface Pricing {
  total: number;
  rent: number;
  deposit: number;
  currency: string;
}

export interface AvailabilityResult {
  units: Unit[];
  summaryByType: Record<string, number>;
}

export interface Booking {
  id: string;
  reference: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  from: string;
  to: string;
  unitId: string;
  priceSnapshot: Pricing;
  depositAmount: number;
  guestParams?: {
    name: string;
    email: string;
    phone: string;
  };
}

export interface Terms {
  version: string;
  url: string;
}

export interface PaymentIntent {
  clientSecret?: string;
  checkoutUrl?: string;
}
