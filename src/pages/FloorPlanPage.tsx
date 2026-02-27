import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../api/client';

export default function FloorPlanPage() {
    const [floor, setFloor] = useState(12);
    const [selectedUnit, setSelectedUnit] = useState<string | null>(null);
    const navigate = useNavigate();

    const { data: units } = useQuery({
        queryKey: ['units', floor],
        queryFn: () => apiClient.getUnits({ floor }),
    });

    const activeUnit = units?.find(u => u.id === selectedUnit);

    const dots = [
        { id: 'u-1204', top: '35%', left: '20%' },
        { id: 'u-1208', top: '50%', left: '46%' },
        { id: 'u-1210', top: '75%', left: '35%' },
    ];

    return (
        <div className="flex" style={{ height: 'calc(100vh - 80px)' }}>
            {/* Floor Selector Sidebar */}
            <div className="w-20 border-r border-border bg-surface flex flex-col items-center py-8 gap-4" style={{ backgroundColor: 'var(--color-bg)' }}>
                <p className="text-secondary text-xs font-bold mb-4 uppercase tracking-widest" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>Floor</p>
                {[10, 11, 12, 13, 14].reverse().map(f => (
                    <button
                        key={f}
                        onClick={() => { setFloor(f); setSelectedUnit(null); }}
                        className={`w-10 h-10 rounded text-center transition ${f === floor ? 'bg-blue text-white' : 'text-secondary hover:bg-surface'}`}
                        style={f === floor ? { backgroundColor: 'var(--color-blue)', color: '#fff' } : {}}
                    >
                        {f < 10 ? `0${f}` : f}
                    </button>
                ))}
            </div>

            {/* Main Floor Plan Area */}
            <div className="flex-1 relative bg-white flex justify-center items-center overflow-hidden">
                <h2 className="absolute top-6 left-6 text-black" style={{ color: '#000' }}>North Tower &bull; Floor {floor}</h2>
                {/* Mock Floor Plan Image */}
                <div className="relative w-full max-w-4xl max-h-[80vh]">
                    <img src="https://images.unsplash.com/photo-1544376798-89aa6b82c6cd" style={{ opacity: 0.1, width: '100%' }} alt="Floor Plan Base" />
                    <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} viewBox="0 0 800 600">
                        <rect x="100" y="100" width="600" height="400" fill="none" stroke="#ddd" strokeWidth="2" />
                        <line x1="100" y1="300" x2="700" y2="300" stroke="#ddd" strokeWidth="2" />
                        <line x1="400" y1="100" x2="400" y2="500" stroke="#ddd" strokeWidth="2" />
                    </svg>

                    {floor === 12 && dots.map(dot => (
                        <button
                            key={dot.id}
                            onClick={() => setSelectedUnit(dot.id)}
                            className="absolute w-6 h-6 rounded-pill transform -translate-x-1/2 -translate-y-1/2 transition"
                            style={{
                                top: dot.top,
                                left: dot.left,
                                backgroundColor: 'var(--color-blue)',
                                boxShadow: selectedUnit === dot.id ? '0 0 0 6px rgba(47, 128, 237, 0.3)' : '0 0 0 2px rgba(255,255,255,0.8)',
                                zIndex: selectedUnit === dot.id ? 10 : 1
                            }}
                        />
                    ))}
                    {floor !== 12 && (
                        <div className="absolute inset-0 flex items-center justify-center text-black" style={{ color: '#666' }}>
                            No units available on this floor
                        </div>
                    )}
                </div>
            </div>

            {/* Right Sidebar Details */}
            {activeUnit && (
                <div className="w-80 border-l border-border bg-surface flex flex-col p-6 animate-slide-in" style={{ backgroundColor: 'var(--color-surface)', height: '100%' }}>
                    <img src={activeUnit.photos[0]} className="w-full h-40 object-cover rounded-lg mb-4" />
                    <h3 className="text-xl mb-1">{activeUnit.name}</h3>
                    <p className="text-primary font-bold mb-4 font-xl">€{activeUnit.priceMonthly}</p>
                    <ul className="text-secondary text-sm space-y-2 mb-6">
                        <li>Type: {activeUnit.subtype}</li>
                        <li>Area: {activeUnit.areaM2} sqm</li>
                        <li>Facing: {activeUnit.features[0]}</li>
                        <li>Status: <span className="text-green-500 capitalize">{activeUnit.status}</span></li>
                    </ul>

                    <div className="mt-auto">
                        <button className="btn btn-primary w-full" onClick={() => navigate(`/checkout?unitId=${activeUnit.id}`)}>
                            Select Dates & Book
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
