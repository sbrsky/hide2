import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useQuery, useMutation } from '@tanstack/react-query';
import { apiClient } from '../api/client';
import { useTranslation } from 'react-i18next';

const guestSchema = z.object({
    name: z.string().min(2, 'Name is required'),
    email: z.string().email('Invalid email'),
    phone: z.string().min(8, 'Valid phone required'),
});

type GuestForm = z.infer<typeof guestSchema>;

export default function CheckoutPage() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { t } = useTranslation();

    const unitId = searchParams.get('unitId') || 'PH-401';
    const [from, setFrom] = useState(searchParams.get('from') || '');
    const [months, setMonths] = useState<number>(1);
    const [paymentMethod, setPaymentMethod] = useState('swedbank');
    const [promoCode, setPromoCode] = useState('');

    const [step, setStep] = useState(1);
    const [bookingId, setBookingId] = useState<string | null>(null);
    const [timer, setTimer] = useState(1800);

    useEffect(() => {
        let interval: any;
        if (step === 3 && timer > 0) {
            interval = setInterval(() => setTimer(prev => prev - 1), 1000);
        }
        return () => clearInterval(interval);
    }, [step, timer]);

    const formatTime = (secs: number) => {
        const m = Math.floor(secs / 60);
        const s = secs % 60;
        return `${m}:${s.toString().padStart(2, '0')}`;
    };

    const { data: unit, isLoading: unitLoading } = useQuery({
        queryKey: ['unit', unitId],
        queryFn: () => apiClient.getUnit(unitId),
    });

    const createBooking = useMutation({
        mutationFn: () => apiClient.createBooking({ unitId, from, to: from }),
        onSuccess: (data) => setBookingId(data.id)
    });

    const { register, handleSubmit, formState: { errors } } = useForm<GuestForm>({
        resolver: zodResolver(guestSchema)
    });

    const acceptTermsFn = useMutation({
        mutationFn: (data: GuestForm) => apiClient.acceptTerms(bookingId || 'mock', data),
    });

    const confirmPaymentFn = useMutation({
        mutationFn: () => apiClient.confirmMockBooking(bookingId || 'mock'),
        onSuccess: (data) => navigate(`/confirmation?bookingId=${data.id}`),
    });

    const onSubmitGuest = (data: GuestForm) => {
        acceptTermsFn.mutate(data, {
            onSuccess: () => setStep(3)
        });
    };

    if (unitLoading) return <div className="section container">Loading...</div>;

    return (
        <div className="section container max-w-5xl">
            <h1 className="mb-8">{t('checkout.title')}</h1>

            <div className="flex flex-col md:flex-row gap-10">
                <div className="flex-1">
                    {/* Step 1 */}
                    <div className={`card p-6 mb-6 ${step !== 1 ? 'opacity-50 pointer-events-none' : ''}`}>
                        <h2 className="text-xl mb-4">1. Booking Details & Payment Method</h2>
                        <div className="space-y-4">
                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <label className="block text-sm mb-1">Move-in Date</label>
                                    <input type="date" value={from} onChange={e => setFrom(e.target.value)} className="w-full bg-surface-hover border border-border rounded p-3 text-white" />
                                </div>
                                <div className="flex-1">
                                    <label className="block text-sm mb-1">Duration (Months)</label>
                                    <input type="number" min="1" max="24" value={months} onChange={e => setMonths(Number(e.target.value))} className="w-full bg-surface-hover border border-border rounded p-3 text-white" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm mb-1">Promo Code</label>
                                <input type="text" value={promoCode} onChange={e => setPromoCode(e.target.value)} placeholder="e.g. WELCOME20" className="w-full bg-surface-hover border border-border rounded p-3 text-white" />
                            </div>

                            <div>
                                <label className="block text-sm mb-2 mt-4">Select Payment Method</label>
                                <div className="flex flex-col gap-3">
                                    <label className="flex items-center gap-3 p-3 border border-border rounded cursor-pointer hover:bg-surface-hover">
                                        <input type="radio" name="paymentMethod" value="swedbank" className="accent-primary w-4 h-4" checked={paymentMethod === 'swedbank'} onChange={() => setPaymentMethod('swedbank')} />
                                        <span className="font-semibold">Swedbank</span>
                                    </label>
                                    <label className="flex items-center gap-3 p-3 border border-border rounded cursor-pointer hover:bg-surface-hover">
                                        <input type="radio" name="paymentMethod" value="seb" className="accent-primary w-4 h-4" checked={paymentMethod === 'seb'} onChange={() => setPaymentMethod('seb')} />
                                        <span className="font-semibold">SEB Bank</span>
                                    </label>
                                    <label className="flex items-center gap-3 p-3 border border-border rounded cursor-pointer hover:bg-surface-hover">
                                        <input type="radio" name="paymentMethod" value="revolut" className="accent-primary w-4 h-4" checked={paymentMethod === 'revolut'} onChange={() => setPaymentMethod('revolut')} />
                                        <span className="font-semibold">Revolut</span>
                                    </label>
                                    <label className="flex items-center gap-3 p-3 border border-border rounded cursor-pointer hover:bg-surface-hover">
                                        <input type="radio" name="paymentMethod" value="apple" className="accent-primary w-4 h-4" checked={paymentMethod === 'apple'} onChange={() => setPaymentMethod('apple')} />
                                        <span className="font-semibold">Apple Pay</span>
                                    </label>
                                    <label className="flex items-center gap-3 p-3 border border-border rounded cursor-pointer hover:bg-surface-hover">
                                        <input type="radio" name="paymentMethod" value="card" className="accent-primary w-4 h-4" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} />
                                        <span className="font-semibold">Credit Card</span>
                                    </label>
                                </div>
                            </div>

                            {step === 1 && (
                                <button className="btn btn-primary mt-4" disabled={!from} onClick={() => { createBooking.mutate(); setStep(2); }}>
                                    Make Payment
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Step 2 */}
                    <div className={`card p-6 mb-6 ${step !== 2 ? 'opacity-50 pointer-events-none' : ''}`}>
                        <h2 className="text-xl mb-4">2. Guest Details (Lead Registration)</h2>
                        <form onSubmit={handleSubmit(onSubmitGuest)} className="space-y-4">
                            <div>
                                <label className="block text-sm mb-1">Full Name</label>
                                <input {...register('name')} placeholder="John Doe" className="w-full bg-surface-hover border border-border rounded p-3 text-white" />
                                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
                            </div>
                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <label className="block text-sm mb-1">Email</label>
                                    <input {...register('email')} placeholder="john@example.com" className="w-full bg-surface-hover border border-border rounded p-3 text-white" />
                                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
                                </div>
                                <div className="flex-1">
                                    <label className="block text-sm mb-1">Phone</label>
                                    <input {...register('phone')} placeholder="+371..." className="w-full bg-surface-hover border border-border rounded p-3 text-white" />
                                    {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
                                </div>
                            </div>
                            {step === 2 && (
                                <button type="submit" className="btn btn-primary mt-4" disabled={acceptTermsFn.isPending}>
                                    {acceptTermsFn.isPending ? 'Processing...' : 'Continue'}
                                </button>
                            )}
                        </form>
                    </div>

                    {/* Step 3 */}
                    <div className={`card p-6 ${step !== 3 ? 'opacity-50 pointer-events-none' : ''}`}>
                        <h2 className="text-xl mb-4">3. Finalize Reservation</h2>

                        <div className="bg-surface-hover p-6 rounded mb-6 text-center border border-border flex flex-col items-center gap-2">
                            <span className="material-symbols-outlined text-green-500" style={{ fontSize: '42px' }}>lock_clock</span>
                            <div className="font-bold text-xl text-white">Spot Reserved</div>
                            <div className="text-secondary text-sm">Your apartment is reserved temporarily. Complete your payment to secure it.</div>
                            <div className="text-4xl font-mono text-primary mt-3 font-bold">{formatTime(timer)}</div>
                        </div>

                        {step === 3 && (
                            <button
                                className="btn btn-primary w-full text-lg py-4"
                                onClick={() => confirmPaymentFn.mutate()}
                                disabled={confirmPaymentFn.isPending || timer === 0}
                            >
                                {confirmPaymentFn.isPending ? 'Processing...' : 'Pay Now - Reserve your spot'}
                            </button>
                        )}
                    </div>
                </div>

                {/* Sidebar Summary */}
                <div className="w-full md:w-80">
                    <div className="card p-6 sticky top-24">
                        <h3 className="mb-4">{t('checkout.summary')}</h3>
                        {unit && (
                            <>
                                <div className="flex gap-4 mb-4">
                                    <img src={unit.photos[0]} alt="" className="w-20 h-20 object-cover rounded" />
                                    <div>
                                        <h4 className="font-bold text-sm">{unit.name}</h4>
                                        <span className="text-xs text-secondary">{unit.subtype}</span>
                                    </div>
                                </div>

                                <div className="border-t border-border pt-4 mb-4 font-mono text-sm space-y-2">
                                    <div className="flex justify-between">
                                        <span>Move-in</span>
                                        <span>{from || 'TBD'}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Duration</span>
                                        <span>{months} month(s)</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Rent / mo</span>
                                        <span>€{unit.priceMonthly}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Deposit</span>
                                        <span>€1000</span>
                                    </div>
                                </div>

                                <div className="border-t border-border pt-4 flex justify-between font-bold text-lg text-primary">
                                    <span>Total Due Today</span>
                                    <span>€{unit.priceMonthly + 1000}</span>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
