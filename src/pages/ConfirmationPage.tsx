import { useSearchParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../api/client';
import { useTranslation } from 'react-i18next';

export default function ConfirmationPage() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { t } = useTranslation();

    const bookingId = searchParams.get('bookingId');

    const { data: booking, isLoading } = useQuery({
        queryKey: ['booking', bookingId],
        queryFn: () => apiClient.getBooking(bookingId!),
        enabled: !!bookingId
    });

    if (isLoading) return <div className="section container text-center">Loading booking details...</div>;
    if (!booking) return <div className="section container text-center">Booking not found.</div>;

    return (
        <div className="section container max-w-2xl text-center">
            <div className="card p-10 bg-surface">
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12" />
                    </svg>
                </div>
                <h1 className="text-3xl font-bold mb-4">Booking Confirmed!</h1>
                <p className="text-secondary text-lg mb-8">
                    Thank you for choosing HIDE. Your reference is <span className="text-primary font-mono">{booking.reference}</span>
                </p>

                <div className="bg-surface-hover rounded-lg p-6 mb-8 text-left border border-border">
                    <h3 className="mb-4 text-xl">Booking Summary</h3>
                    <div className="grid grid-cols-2 gap-4 text-secondary">
                        <div><strong>From:</strong> {booking.from}</div>
                        <div><strong>To:</strong> {booking.to}</div>
                        <div><strong>Amount Paid:</strong> {booking.priceSnapshot.total} {booking.priceSnapshot.currency}</div>
                        <div><strong>Status:</strong> <span className="text-green-500 uppercase">{booking.status}</span></div>
                    </div>
                </div>

                <p className="mb-8 text-secondary">{t('checkout.terms')} are accepted. Access code will be sent to your email before check-in.</p>

                <div className="flex gap-4 justify-center">
                    <button className="btn btn-outline" onClick={() => navigate('/')}>Return to Home</button>
                    <button className="btn btn-primary">View Guest Portal</button>
                </div>
            </div>
        </div>
    );
}
