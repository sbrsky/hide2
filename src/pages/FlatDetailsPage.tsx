import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../api/client';


export default function FlatDetailsPage() {
    const { unitId } = useParams<{ unitId: string }>();
    const navigate = useNavigate();

    const { data: unit, isLoading, error } = useQuery({
        queryKey: ['unit', unitId],
        queryFn: () => apiClient.getUnit(unitId!),
        enabled: !!unitId
    });

    if (isLoading) return <div className="section container">Loading...</div>;
    if (error || !unit) return <div className="section container">Unit not found</div>;

    return (
        <div className="section container">
            <button className="btn btn-outline mb-8" onClick={() => navigate(-1)}>
                &larr; Back to Results
            </button>

            <div className="grid md:grid-cols-2 gap-10">
                <div>
                    <img src={unit.photos[0]} alt={unit.name} className="w-full h-auto rounded-lg" style={{ maxHeight: '500px', objectFit: 'cover' }} />
                </div>
                <div>
                    <h1 className="text-4xl font-bold mb-2">{unit.name}</h1>
                    <p className="text-xl text-primary mb-6">€{unit.priceMonthly} / month</p>

                    <div className="flex gap-4 mb-6 border-y border-border py-4" style={{ borderColor: 'var(--color-border)' }}>
                        <div><strong className="text-secondary block text-sm">Type</strong>{unit.subtype}</div>
                        <div><strong className="text-secondary block text-sm">Area</strong>{unit.areaM2} sqm</div>
                        <div><strong className="text-secondary block text-sm">Floor</strong>{unit.floor}</div>
                    </div>

                    <h3 className="mb-4">Features</h3>
                    <ul className="mb-8 space-y-2 list-disc pl-5 text-secondary">
                        {unit.features.map(f => <li key={f}>{f}</li>)}
                    </ul>

                    <button className="btn btn-primary w-full text-lg py-4" onClick={() => navigate(`/checkout?unitId=${unit.id}`)}>
                        Book this flat
                    </button>
                </div>
            </div>
        </div>
    );
}
