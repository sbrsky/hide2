import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import './ShopPage.css';

interface Unit {
    unitId: string;
    floor: number;
    area: number;
    price: number;
}

interface ApartmentType {
    id: string;
    name: string;
    price: number;
    area: number;
    bedrooms: string;
    location: string;
    badge?: string;
    badgeClass?: string;
    image: string;
    tags: string[];
    description: string;
    units: Unit[];
}

const APARTMENT_TYPES: ApartmentType[] = [
    {
        id: 'penthouse',
        name: 'The Penthouse Loft',
        price: 4500,
        area: 1200,
        bedrooms: '2 BR',
        location: 'Chelsea, NY',
        badge: 'NEW LISTING',
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop',
        tags: ['Private Balcony', 'City View', 'Smart Home'],
        description: 'Enjoy sweeping skyline views from this spacious 2-bedroom penthouse loft. It features an open-concept living area with floor-to-ceiling windows, a state-of-the-art smart home system, and an expansive private balcony perfect for entertaining or relaxing under the stars.',
        units: [
            { unitId: 'PH-401', floor: 4, area: 1200, price: 4500 },
            { unitId: 'PH-402', floor: 4, area: 1250, price: 4600 },
        ]
    },
    {
        id: 'skyline',
        name: 'Skyline Suite',
        price: 3800,
        area: 950,
        bedrooms: '1 BR',
        location: 'Downtown',
        badge: 'PREMIUM PICK',
        badgeClass: 'premium',
        image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=800&auto=format&fit=crop',
        tags: ['Floor-to-Ceiling Windows', '24/7 Concierge'],
        description: 'A premium 1-bedroom suite in the heart of Downtown. This unit offers modern finishes, abundant natural light through floor-to-ceiling windows, and access to premium building amenities including 24/7 concierge service and a rooftop lounge.',
        units: [
            { unitId: 'SKY-201', floor: 20, area: 950, price: 3800 },
        ]
    },
    {
        id: 'garden',
        name: 'Garden Terrace',
        price: 3200,
        area: 800,
        bedrooms: '1 BR',
        location: 'Brooklyn Heights',
        image: 'https://images.unsplash.com/photo-1599809275671-b5942cabc7a2?q=80&w=800&auto=format&fit=crop',
        tags: ['Private Garden', 'Pet Friendly'],
        description: 'Escape the hustle with this beautiful ground-floor 1-bedroom apartment featuring its own private garden oasis. Highly pet-friendly with hardwood floors throughout and easy access to neighborhood parks in Brooklyn Heights.',
        units: [
            { unitId: 'GT-101', floor: 1, area: 800, price: 3200 },
            { unitId: 'GT-102', floor: 1, area: 820, price: 3250 },
            { unitId: 'GT-103', floor: 1, area: 800, price: 3200 },
        ]
    },
    {
        id: 'urban',
        name: 'Urban Sanctuary',
        price: 2900,
        area: 750,
        bedrooms: 'Studio',
        location: 'West End',
        image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=800&auto=format&fit=crop',
        tags: ['Quiet Zone', 'Modern Kitchen'],
        description: 'A serene and stylish studio located in the quiet West End. Features a newly renovated modern kitchen with stainless steel appliances and custom cabinetry. Ideal for focused professionals seeking tranquility without leaving the city.',
        units: [
            { unitId: 'US-301', floor: 3, area: 750, price: 2900 },
            { unitId: 'US-302', floor: 3, area: 760, price: 2950 },
        ]
    },
    {
        id: 'minimalist',
        name: 'Minimalist Studio',
        price: 2400,
        area: 500,
        bedrooms: 'Studio',
        location: 'The Village',
        image: 'https://images.unsplash.com/photo-1502672260266-1c1de24244e4?q=80&w=800&auto=format&fit=crop',
        tags: ['Compact Design', 'Co-working Access'],
        description: 'Maximize efficiency in this smartly designed compact studio in The Village. Residents get exclusive access to our vibrant on-site co-working space, making it the perfect choice for digital nomads and remote workers.',
        units: [
            { unitId: 'MS-201', floor: 2, area: 500, price: 2400 },
            { unitId: 'MS-202', floor: 2, area: 510, price: 2420 },
            { unitId: 'MS-205', floor: 2, area: 500, price: 2400 },
            { unitId: 'MS-501', floor: 5, area: 500, price: 2450 },
        ]
    },
    {
        id: 'classic',
        name: 'Classic Heights',
        price: 4100,
        area: 1100,
        bedrooms: '2 BR',
        location: 'Upper West Side',
        badge: 'HISTORIC',
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop',
        tags: ['High Ceilings', 'Historic District'],
        description: 'Experience pre-war charm combined with modern luxury in this Upper West Side 2-bedroom. Features original architectural details, soaring ceilings, and large windows that flood the space with natural light.',
        units: [
            { unitId: 'CH-405', floor: 4, area: 1100, price: 4100 },
        ]
    }
];

export default function ShopPage() {
    const [searchParams] = useSearchParams();
    const [checkIn, setCheckIn] = useState(searchParams.get('from') || '');
    const [checkOut, setCheckOut] = useState('');
    const [expandedType, setExpandedType] = useState<string | null>(null);

    // Simulate availability based on dates
    const availableTypes = useMemo(() => {
        if (!checkIn || !checkOut) return APARTMENT_TYPES;

        // Simple mock logic: if date is selected, arbitrarily hide one apartment type 
        // string based hash to make it somewhat deterministic
        const hash = checkIn.length + checkOut.length;

        return APARTMENT_TYPES.map(type => {
            // Keep units depending on the hash
            const availableUnits = type.units.filter((_, idx) => (hash + idx) % 3 !== 0);
            return {
                ...type,
                units: availableUnits
            };
        }).filter(type => type.units.length > 0);
    }, [checkIn, checkOut]);

    const handleViewDetails = (id: string) => {
        setExpandedType(prev => prev === id ? null : id);
    };

    return (
        <div className="shop-wrapper">
            <div className="shop-container">
                <div className="shop-header">
                    <div className="shop-title-area">
                        <h1>Exclusive Residences</h1>
                        <p>Experience curated living with our signature portfolio of premium urban retreats.</p>
                    </div>

                    <div className="shop-filters-area">
                        <div className="shop-date-wrap">
                            <div className="shop-date-input">
                                <label>Check-in</label>
                                <input
                                    type="date"
                                    value={checkIn}
                                    onChange={(e) => setCheckIn(e.target.value)}
                                />
                            </div>
                            <div className="shop-date-input">
                                <label>Check-out</label>
                                <input
                                    type="date"
                                    value={checkOut}
                                    onChange={(e) => setCheckOut(e.target.value)}
                                />
                            </div>
                        </div>
                        <button className="shop-btn-filter">
                            <span className="material-symbols-outlined">filter_list</span>
                            Filter
                        </button>
                    </div>
                </div>

                <div className="shop-grid">
                    {availableTypes.map((apt) => {
                        const isExpanded = expandedType === apt.id;
                        return (
                            <div key={apt.id} className={`shop-card ${isExpanded ? 'expanded' : ''}`}>
                                <div className="shop-card-img-wrap">
                                    <img src={apt.image} alt={apt.name} className="shop-card-img" />
                                    {apt.badge && (
                                        <span className={`shop-card-badge ${apt.badgeClass || ''}`}>
                                            {apt.badge}
                                        </span>
                                    )}
                                    <div className="shop-card-like">
                                        <span className="material-symbols-outlined text-[18px]">favorite</span>
                                    </div>
                                </div>

                                <div className="shop-card-content">
                                    <div className="shop-card-header">
                                        <h3 className="shop-card-title">{apt.name}</h3>
                                        <div className="shop-card-price">
                                            €{apt.price.toLocaleString()}<span>/mo</span>
                                        </div>
                                    </div>

                                    <div className="shop-card-specs">
                                        <div className="shop-card-spec">
                                            <span className="material-symbols-outlined">square_foot</span>
                                            {apt.area} sqft
                                        </div>
                                        <div className="shop-card-spec">
                                            <span className="material-symbols-outlined">bed</span>
                                            {apt.bedrooms}
                                        </div>
                                        <div className="shop-card-spec">
                                            <span className="material-symbols-outlined">location_on</span>
                                            {apt.location}
                                        </div>
                                    </div>

                                    <div className="shop-card-tags">
                                        {apt.tags.map(tag => (
                                            <span key={tag} className="shop-card-tag">{tag}</span>
                                        ))}
                                    </div>

                                    {checkIn && checkOut && !isExpanded && (
                                        <div style={{ marginBottom: '16px', fontSize: '13px', color: '#10b981', fontWeight: 600 }}>
                                            ✓ {apt.units.length} unit{apt.units.length > 1 ? 's' : ''} available for chosen dates
                                        </div>
                                    )}

                                    {isExpanded && (
                                        <>
                                            <p className="shop-card-desc">{apt.description}</p>

                                            <div className="shop-units-dropdown">
                                                <h4 style={{ color: '#fff', fontSize: '14px', marginBottom: '12px', marginTop: 0 }}>Available Units</h4>
                                                {apt.units.map((unit) => (
                                                    <div key={unit.unitId} className="shop-unit-item">
                                                        <div className="shop-unit-info">
                                                            <span className="shop-unit-name">Unit {unit.unitId}</span>
                                                            <div className="shop-unit-details">
                                                                <span>{unit.area} sqft</span>
                                                                <span className="shop-unit-dot"></span>
                                                                <span>Floor {unit.floor}</span>
                                                            </div>
                                                        </div>
                                                        <div className="shop-unit-right">
                                                            <span className="shop-unit-price">€{unit.price.toLocaleString()}</span>
                                                            <button className="shop-unit-book-btn" onClick={() => window.location.href = '/checkout'}>Book Now</button>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="shop-card-actions-wrap">
                                                <button
                                                    className="shop-card-btn"
                                                    style={{ backgroundColor: 'transparent', border: '1px solid #4b5563', color: '#d1d5db' }}
                                                    onClick={() => handleViewDetails(apt.id)}
                                                >
                                                    Collapse
                                                </button>

                                                <button
                                                    className="shop-card-btn"
                                                    style={{ backgroundColor: '#2b6cee', color: '#fff' }}
                                                    onClick={() => window.location.href = `/shop/type/${apt.id}`}
                                                >
                                                    View All Info
                                                </button>
                                            </div>
                                        </>
                                    )}

                                    {!isExpanded && (
                                        <button
                                            className={`shop-card-btn ${apt.units.length === 0 ? 'shop-card-btn-disabled' : ''}`}
                                            onClick={() => handleViewDetails(apt.id)}
                                            disabled={apt.units.length === 0}
                                        >
                                            View Details
                                        </button>
                                    )}
                                </div>
                            </div>
                        )
                    })}
                </div>

                <div className="shop-pagination">
                    <button className="shop-page-btn">
                        <span className="material-symbols-outlined">chevron_left</span>
                    </button>
                    <button className="shop-page-btn active">1</button>
                    <button className="shop-page-btn">2</button>
                    <button className="shop-page-btn">3</button>
                    <span className="shop-page-dots">...</span>
                    <button className="shop-page-btn">12</button>
                    <button className="shop-page-btn">
                        <span className="material-symbols-outlined">chevron_right</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
