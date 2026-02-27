import { useSearchParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../api/client';
import { useTranslation } from 'react-i18next';

export default function SearchPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();
    const { t } = useTranslation();

    const from = searchParams.get('from') || '';
    const to = searchParams.get('to') || '';
    const type = searchParams.get('type') || '';

    const { data: availability, isLoading } = useQuery({
        queryKey: ['availability', from, to, type],
        queryFn: () => apiClient.getAvailability(from, to, type),
    });

    const handleBook = (unitId: string) => {
        navigate(`/checkout?unitId=${unitId}&from=${from}&to=${to}`);
    };

    const hasDates = from && to;

    return (
        <div className="container section">
            <div className="mb-8">
                <h1>{t('search.availableUnits')}</h1>
                <div className="flex gap-4 mt-4">
                    <input
                        type="date"
                        value={from}
                        onChange={(e) => setSearchParams({ from: e.target.value, to, type })}
                    />
                    <input
                        type="date"
                        value={to}
                        onChange={(e) => setSearchParams({ from, to: e.target.value, type })}
                    />
                    <select value={type} onChange={(e) => setSearchParams({ from, to, type: e.target.value })}>
                        <option value="">All Types</option>
                        <option value="Studio">Studio</option>
                        <option value="1 Bedroom">1 Bedroom</option>
                        <option value="2 Bedroom">2 Bedroom</option>
                    </select>
                </div>
            </div>

            {isLoading ? (
                <div className="text-secondary text-center py-10">Loading...</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {availability?.units.map(unit => (
                        <div key={unit.id} className="card">
                            <img src={unit.photos[0]} alt={unit.name} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                            <div className="p-4 flex flex-col gap-4">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-lg font-bold">{unit.name}</h3>
                                        <p className="text-sm text-secondary">{unit.subtype} &bull; {unit.areaM2} sqm &bull; Floor {unit.floor}</p>
                                    </div>
                                    <div className="text-primary font-bold text-lg">
                                        €{unit.priceMonthly}
                                    </div>
                                </div>

                                <div className="mt-auto pt-4 flex gap-2 w-full border-t border-[var(--color-border)]">
                                    {hasDates ? (
                                        <button className="btn btn-primary w-full justify-center" onClick={() => handleBook(unit.id)}>
                                            {t('search.bookNow')}
                                        </button>
                                    ) : (
                                        <button className="btn btn-primary w-full justify-center" onClick={() => navigate(`/checkout?unitId=${unit.id}`)}>
                                            Pick Dates to Book
                                        </button>
                                    )}
                                    <button className="btn btn-secondary px-3" onClick={() => navigate(`/flats/${unit.id}`)}>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                    {availability?.units.length === 0 && (
                        <div className="col-span-full text-center text-secondary py-10">
                            No units found matching your criteria. Try adjusting the filters.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
