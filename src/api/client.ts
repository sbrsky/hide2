import type { Unit, Booking, AvailabilityResult, PaymentIntent } from './models';

// Provide realistic mock data based on existing design references.
const MOCK_UNITS: Unit[] = [
    {
        id: 'u-1204',
        name: 'Unit 1204',
        floor: 12,
        areaM2: 42,
        baseType: 'Studio',
        subtype: 'Studio Deluxe',
        photos: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80'],
        features: ['South Facing', 'Fully Furnished', 'Smart Home'],
        status: 'available',
        priceMonthly: 2400,
    },
    {
        id: 'u-1208',
        name: 'Unit 1208',
        floor: 12,
        areaM2: 60,
        baseType: '1 Bedroom',
        subtype: '1 Bed Suite',
        photos: ['https://images.unsplash.com/photo-1502672260266-1c1e549fe77f?w=800&q=80'],
        features: ['East Facing', 'Balcony', 'Premium Finishes'],
        status: 'available',
        priceMonthly: 3100,
    },
    {
        id: 'u-1210',
        name: 'Unit 1210',
        floor: 12,
        areaM2: 91,
        baseType: '2 Bedroom',
        subtype: '2 Bed Corner',
        photos: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80'],
        features: ['Panoramic View', 'En-suite Bathroom', 'Walk-in Closet'],
        status: 'available',
        priceMonthly: 4250,
    },
];

let bookingsDb: Record<string, Booking> = {};

const USE_MOCK = true;
const API_BASE = '/api'; // fallback if not mock

async function mockDelay<T>(data: T, ms = 600): Promise<T> {
    return new Promise((resolve) => setTimeout(() => resolve(data), ms));
}

export const apiClient = {
    async getAvailability(from?: string, to?: string, type?: string): Promise<AvailabilityResult> {
        if (USE_MOCK) {
            let units = MOCK_UNITS.filter((u) => u.status === 'available');
            if (type) {
                units = units.filter((u) => u.baseType.toLowerCase() === type.toLowerCase());
            }
            const summaryByType: Record<string, number> = {};
            units.forEach((u) => {
                summaryByType[u.baseType] = (summaryByType[u.baseType] || 0) + 1;
            });
            return mockDelay({ units, summaryByType });
        }
        const params = new URLSearchParams();
        if (from) params.set('from', from);
        if (to) params.set('to', to);
        if (type) params.set('type', type);
        const res = await fetch(`${API_BASE}/public/availability?${params}`);
        return res.json();
    },

    async getUnits(filters?: any): Promise<Unit[]> {
        if (USE_MOCK) {
            let filtered = [...MOCK_UNITS];
            if (filters?.type) {
                filtered = filtered.filter((u) => u.baseType.toLowerCase() === filters.type.toLowerCase());
            }
            return mockDelay(filtered);
        }
        const res = await fetch(`${API_BASE}/public/units`);
        return res.json();
    },

    async getUnit(unitId: string): Promise<Unit> {
        if (USE_MOCK) {
            const unit = MOCK_UNITS.find((u) => u.id === unitId);
            if (!unit) throw new Error('Unit not found');
            return mockDelay(unit);
        }
        const res = await fetch(`${API_BASE}/public/units/${unitId}`);
        return res.json();
    },

    async createBooking(data: { unitId: string; from: string; to: string }): Promise<Booking> {
        if (USE_MOCK) {
            const unit = MOCK_UNITS.find((u) => u.id === data.unitId);
            // basic calc
            const months = 1; // dummy map dates to 1 mo
            const total = (unit?.priceMonthly || 1000) * months;
            const id = `bkg-${Date.now()}`;
            const booking: Booking = {
                id,
                reference: `REF-${Math.random().toString(36).substring(7).toUpperCase()}`,
                status: 'pending',
                unitId: data.unitId,
                from: data.from,
                to: data.to,
                depositAmount: 1000,
                priceSnapshot: { total: total + 1000, rent: total, deposit: 1000, currency: 'EUR' },
            };
            bookingsDb[id] = booking;
            return mockDelay(booking);
        }
        const res = await fetch(`${API_BASE}/public/bookings`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        return res.json();
    },

    async acceptTerms(bookingId: string, guestParams: { name: string; email: string; phone: string }): Promise<Booking> {
        if (USE_MOCK) {
            if (!bookingsDb[bookingId]) throw new Error('Not found');
            bookingsDb[bookingId] = { ...bookingsDb[bookingId], guestParams };
            return mockDelay(bookingsDb[bookingId]);
        }
        const res = await fetch(`${API_BASE}/public/bookings/${bookingId}/accept-terms`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(guestParams),
        });
        return res.json();
    },

    async getPaymentIntent(bookingId: string): Promise<PaymentIntent> {
        if (USE_MOCK) {
            return mockDelay({ clientSecret: `pi_mock_${bookingId}` });
        }
        const res = await fetch(`${API_BASE}/public/payments/intent`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ bookingId }),
        });
        return res.json();
    },

    async getBooking(bookingId: string): Promise<Booking> {
        if (USE_MOCK) {
            if (!bookingsDb[bookingId]) throw new Error('Not found');
            return mockDelay(bookingsDb[bookingId]);
        }
        const res = await fetch(`${API_BASE}/public/bookings/${bookingId}`);
        return res.json();
    },

    async confirmMockBooking(bookingId: string): Promise<Booking> {
        // Only for mock testing
        if (USE_MOCK && bookingsDb[bookingId]) {
            bookingsDb[bookingId].status = 'confirmed';
            return mockDelay(bookingsDb[bookingId]);
        }
        return bookingsDb[bookingId] as any;
    }
};
