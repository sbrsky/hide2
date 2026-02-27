import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './ApartmentTypePage.css';

// Centralised mock data representing the matrix of units
const APARTMENT_DATA: Record<string, any> = {
    'penthouse': {
        name: 'The Penthouse Loft',
        basePrice: 4500,
        area: 1200,
        bedrooms: '2 BR',
        location: 'Chelsea, NY',
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop',
        desc: 'Enjoy sweeping skyline views from this spacious 2-bedroom penthouse loft. It features an open-concept living area with floor-to-ceiling windows, a state-of-the-art smart home system, and an expansive private balcony perfect for entertaining or relaxing under the stars.',
        features: ['Private Balcony', 'City View', 'Smart Home', 'Chef Kitchen', 'Walk-in Closet'],
        floors: [4, 5],
        unitsPerFloor: 4
    },
    'skyline': {
        name: 'Skyline Suite',
        basePrice: 3800,
        area: 950,
        bedrooms: '1 BR',
        location: 'Downtown',
        image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1200&auto=format&fit=crop',
        desc: 'A premium 1-bedroom suite in the heart of Downtown. This unit offers modern finishes, abundant natural light through floor-to-ceiling windows, and access to premium building amenities including 24/7 concierge service and a rooftop lounge.',
        features: ['Floor-to-Ceiling Windows', '24/7 Concierge', 'Rooftop Access', 'Gym Included'],
        floors: [15, 16, 17, 18, 19, 20],
        unitsPerFloor: 6
    },
    'minimalist': {
        name: 'Minimalist Studio',
        basePrice: 2400,
        area: 500,
        bedrooms: 'Studio',
        location: 'The Village',
        image: 'https://images.unsplash.com/photo-1502672260266-1c1de24244e4?q=80&w=1200&auto=format&fit=crop',
        desc: 'Maximize efficiency in this smartly designed compact studio in The Village. Residents get exclusive access to our vibrant on-site co-working space, making it the perfect choice for digital nomads and remote workers.',
        features: ['Compact Design', 'Co-working Access', 'High-Speed WiFi', 'Bike Storage'],
        floors: [2, 3, 4, 5, 6, 7],
        unitsPerFloor: 8
    }
};

const GALLERY_IMAGES = [
    { cat: 'Main Room', url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=800' },
    { cat: 'Hallway', url: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?q=80&w=800' },
    { cat: 'Kitchen', url: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=800' },
    { cat: 'Bedroom', url: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=800' },
    { cat: 'Bathroom', url: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=800' }
];

export default function ApartmentTypePage() {
    const { typeId } = useParams<{ typeId: string }>();
    const navigate = useNavigate();
    const data = APARTMENT_DATA[typeId || ''] || APARTMENT_DATA['skyline'];

    const [mediaType, setMediaType] = useState<'photo' | 'video' | '360'>('photo');
    const [selectedUnit, setSelectedUnit] = useState<any>(null);
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

    const nextPhoto = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (lightboxIndex !== null) {
            setLightboxIndex((lightboxIndex + 1) % GALLERY_IMAGES.length);
        }
    };
    const prevPhoto = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (lightboxIndex !== null) {
            setLightboxIndex((lightboxIndex - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
        }
    };

    // Generate deterministic matrix based on name length
    const generateMatrix = () => {
        const matrix = [];
        const hash = data.name.length;

        for (const floor of [...data.floors].reverse()) {
            const units = [];
            for (let i = 1; i <= data.unitsPerFloor; i++) {
                const id = `${floor}0${i}`;
                // deterministically figure out if it's available
                const isAvailable = (floor * i + hash) % 3 !== 0;
                units.push({
                    id,
                    floor,
                    unitNumber: i,
                    available: isAvailable,
                    price: data.basePrice + (floor * 50) + (i * 10),
                    area: data.area + (i % 2 === 0 ? 15 : 0)
                });
            }
            matrix.push({ floor, units });
        }
        return matrix;
    };

    const matrix = generateMatrix();

    const handleUnitClick = (unit: any) => {
        if (!unit.available) return;
        setSelectedUnit(unit);
    };

    return (
        <div className="atp-wrapper">
            <div className="atp-hero">
                <div className="atp-hero-media">
                    {mediaType === 'photo' && <img src={data.image} alt={data.name} className="atp-hero-img" />}
                    {mediaType === 'video' && (
                        <div className="atp-hero-360" style={{ backgroundImage: `url(${data.image})`, backgroundSize: 'cover', backgroundBlendMode: 'multiply' }}>
                            <span className="material-symbols-outlined" style={{ fontSize: '64px', color: '#fff' }}>play_circle</span>
                        </div>
                    )}
                    {mediaType === '360' && (
                        <div className="atp-hero-360">
                            <span className="material-symbols-outlined" style={{ fontSize: '48px', marginBottom: '16px' }}>360</span>
                            <div>Interactive 360° Tour Loading...</div>
                        </div>
                    )}
                </div>
                <div className="atp-hero-overlay">
                    <div className="atp-container">
                        <h1 className="atp-hero-title">{data.name}</h1>
                        <p className="atp-hero-subtitle">
                            <span className="material-symbols-outlined text-[18px]">location_on</span>
                            Noliktavas 5, Riga • {data.bedrooms}
                        </p>
                    </div>
                </div>
            </div>

            <div className="atp-container">
                <div className="atp-media-tabs">
                    <button className={`atp-media-tab ${mediaType === 'photo' ? 'active' : ''}`} onClick={() => setMediaType('photo')}>
                        <span className="material-symbols-outlined">photo_library</span>
                        Photos
                    </button>
                    <button className={`atp-media-tab ${mediaType === 'video' ? 'active' : ''}`} onClick={() => setMediaType('video')}>
                        <span className="material-symbols-outlined">play_circle</span>
                        Video Tour
                    </button>
                    <button className={`atp-media-tab ${mediaType === '360' ? 'active' : ''}`} onClick={() => setMediaType('360')}>
                        <span className="material-symbols-outlined">360</span>
                        360° View
                    </button>
                </div>

                <div className="atp-content-grid">
                    <div className="atp-main-col">
                        {mediaType === 'photo' && (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '16px', marginBottom: '32px' }}>
                                {GALLERY_IMAGES.map((img, i) => (
                                    <div key={img.cat} style={{ display: 'flex', flexDirection: 'column', gap: '8px', cursor: 'pointer' }} onClick={() => setLightboxIndex(i)}>
                                        <div style={{ position: 'relative', width: '100%', paddingTop: '75%', borderRadius: '12px', overflow: 'hidden' }}>
                                            <img src={img.url} alt={img.cat} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }} onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'} onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'} />
                                        </div>
                                        <span style={{ fontSize: '14px', fontWeight: 600, color: '#fff' }}>{img.cat}</span>
                                    </div>
                                ))}
                            </div>
                        )}

                        <h2 className="atp-section-title">About this apartment type</h2>
                        <p className="atp-desc">{data.desc}</p>

                        <div className="atp-features">
                            {data.features.map((f: string) => (
                                <div key={f} className="atp-feature">
                                    <span className="material-symbols-outlined">check_circle</span>
                                    {f}
                                </div>
                            ))}
                        </div>

                        <h2 className="atp-section-title">Select your unit</h2>
                        <div className="atp-matrix-wrapper">
                            <div className="atp-matrix-legend">
                                <div className="atp-legend-item">
                                    <div className="atp-legend-color available"></div>
                                    Available
                                </div>
                                <div className="atp-legend-item">
                                    <div className="atp-legend-color unavailable"></div>
                                    Unavailable
                                </div>
                            </div>

                            <div className="atp-matrix-floors">
                                {matrix.map((row) => (
                                    <div key={row.floor} className="atp-matrix-row">
                                        <div className="atp-matrix-floor-label">Floor {row.floor}</div>
                                        <div className="atp-matrix-units">
                                            {row.units.map(unit => (
                                                <div
                                                    key={unit.id}
                                                    className={`atp-unit-square ${unit.available ? 'available' : 'unavailable'}`}
                                                    onClick={() => handleUnitClick(unit)}
                                                    title={`Unit ${unit.id} - €${unit.price}`}
                                                >
                                                    {unit.id}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="atp-side-col">
                        <div className="atp-sidebar-card">
                            <h3 style={{ color: '#fff', fontSize: '20px', margin: '0 0 16px 0' }}>Pricing</h3>
                            <div className="atp-sidebar-price">
                                From <span>€{data.basePrice.toLocaleString()}</span> /mo
                            </div>
                            <p style={{ color: '#9ca3af', fontSize: '13px', lineHeight: '1.5', marginBottom: '24px' }}>
                                Prices vary based on floor level, move-in date, and specific unit features. Select an available unit from the matrix to see exact pricing.
                            </p>
                            <button className="atp-sidebar-btn" onClick={() => navigate('/checkout')}>
                                Book Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {selectedUnit && (
                <div className="atp-popup-overlay" onClick={() => setSelectedUnit(null)}>
                    <div className="atp-popup-content" onClick={e => e.stopPropagation()}>
                        <button className="atp-popup-close" onClick={() => setSelectedUnit(null)}>
                            <span className="material-symbols-outlined">close</span>
                        </button>

                        <div className="atp-popup-header">
                            <h3 className="atp-popup-title">Unit {selectedUnit.id}</h3>
                            <div className="atp-popup-subtitle">
                                <span>Floor {selectedUnit.floor}</span>
                                <span>•</span>
                                <span>{selectedUnit.area} sqft</span>
                                <span>•</span>
                                <span>{data.bedrooms}</span>
                            </div>
                        </div>

                        <div className="atp-popup-price">
                            €{selectedUnit.price.toLocaleString()} <span>/mo</span>
                        </div>

                        <button className="atp-popup-btn" onClick={() => navigate('/checkout')}>
                            <span className="material-symbols-outlined">shopping_cart_checkout</span>
                            Book Now
                        </button>
                    </div>
                </div>
            )}

            {lightboxIndex !== null && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(0,0,0,0.95)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => setLightboxIndex(null)}>
                    <button style={{ position: 'absolute', top: '24px', right: '32px', background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer', zIndex: 10000 }} onClick={() => setLightboxIndex(null)}>
                        <span className="material-symbols-outlined" style={{ fontSize: '48px' }}>close</span>
                    </button>

                    <button style={{ position: 'absolute', left: '32px', background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', cursor: 'pointer', padding: '16px', borderRadius: '50%', zIndex: 10000, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={prevPhoto}>
                        <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>arrow_back_ios_new</span>
                    </button>

                    <img src={GALLERY_IMAGES[lightboxIndex].url} alt="Lightbox" style={{ maxWidth: '90%', maxHeight: '90vh', objectFit: 'contain' }} onClick={e => e.stopPropagation()} />

                    <button style={{ position: 'absolute', right: '32px', background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', cursor: 'pointer', padding: '16px', borderRadius: '50%', zIndex: 10000, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={nextPhoto}>
                        <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>arrow_forward_ios</span>
                    </button>
                </div>
            )}
        </div>
    );
}
