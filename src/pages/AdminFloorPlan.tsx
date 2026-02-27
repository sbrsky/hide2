import { useState } from 'react';
import './AdminFloorPlan.css';

const FLOOR_PLAN_IMG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuD72I3PxwtxEbL9W2SkhJBHFaEUgUxbCnL_EeCzU4XnsITDNIH7m1_VsAvAJaF-0MADPyMim9DzokqBXZ2T3w6cUNjiNuqgqO0jxqE2c4Vu9uVG4clJd63QhtKEDm44LMs3_lzUIv5A9x7aRLa0Vpn4vWPmFxgHGca6XPTx24OfrPfU8i4lWXyAccy2VFhfb16rp7PYe-yIzrIkhuo7GMhDfvxn-Kys9H8-LSgfteEUyXjmEE4EbS6ByDeWZwMGzJ2gY58bZT8UfNd6';

export default function AdminFloorPlan() {
    const [hoveredUnit, setHoveredUnit] = useState<string | null>(null);
    const [activeFloor, setActiveFloor] = useState(12);

    // Mock units
    const units = [
        { id: '1204', name: 'Unit 1204', price: 2400, type: 'Studio Deluxe', sqft: 450, facing: 'South Facing', img: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=600&auto=format&fit=crop' },
        { id: '1208', name: 'Unit 1208', price: 3100, type: '1 Bed Suite', sqft: 650, facing: 'East Facing', img: 'https://images.unsplash.com/photo-1502672260266-1c1de2d96674?q=80&w=600&auto=format&fit=crop' },
        { id: '1210', name: 'Unit 1210', price: 4250, type: '2 Bed Corner', sqft: 980, facing: 'Panoramic', img: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=600&auto=format&fit=crop' }
    ];

    const highlights = {
        '1204': { top: '35%', left: '20%', width: '15%', height: '20%' },
        '1208': { top: '50%', left: '45%', width: '20%', height: '25%' },
        '1210': { top: '65%', left: '30%', width: '15%', height: '20%' }
    };

    const floors = Array.from({ length: 20 }, (_, i) => 20 - i);

    return (
        <main className="admin-main">
            <header className="admin-header">
                <div>
                    <h2>Floor Plan Management</h2>
                    <p>Interactive overview of all units and current availability.</p>
                </div>
                <div className="admin-actions">
                    <div className="view-toggle" style={{ padding: '4px', backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span className="material-symbols-outlined" style={{ color: 'var(--color-text-secondary)', paddingLeft: '8px' }}>calendar_today</span>
                        <input type="date" style={{ background: 'transparent', border: 'none', color: '#fff', fontSize: '14px', outline: 'none' }} defaultValue="2024-01-01" />
                        <span style={{ color: 'var(--color-text-secondary)' }}>-</span>
                        <input type="date" style={{ background: 'transparent', border: 'none', color: '#fff', fontSize: '14px', outline: 'none' }} defaultValue="2024-01-31" />
                    </div>
                </div>
            </header>

            <div className="fp-wrapper">
                {/* Left Floor Column */}
                <div className="fp-floor-list">
                    <div className="fp-col-title">FLOOR</div>
                    {floors.map(f => (
                        <button
                            key={f}
                            onClick={() => setActiveFloor(f)}
                            className={`fp-floor-btn ${activeFloor === f ? 'active' : ''}`}
                        >
                            {f.toString().padStart(2, '0')}
                        </button>
                    ))}
                </div>

                {/* Center Map Area */}
                <div className="fp-map-area">
                    <div className="fp-map-overlay">
                        <div className="fp-map-info">
                            <div className="fp-map-info-title">The Metropolitan &gt; Floor {activeFloor}</div>
                            <h2>North Tower • Floor {activeFloor}</h2>
                            <div className="fp-map-stats">
                                <span><div className="dot" style={{ backgroundColor: '#197fe6' }}></div> 12 Available</span>
                                <span><div className="dot" style={{ backgroundColor: 'var(--color-text-secondary)' }}></div> 42 Total Units</span>
                            </div>
                        </div>

                        <div className="fp-map-controls">
                            <div className="fp-map-zoom">
                                <button><span className="material-symbols-outlined">zoom_in</span></button>
                                <button><span className="material-symbols-outlined">zoom_out</span></button>
                                <div className="fp-divider"></div>
                                <button><span className="material-symbols-outlined">360</span></button>
                            </div>
                            <button className="btn-new">
                                <span className="material-symbols-outlined">filter_list</span> Filters
                            </button>
                        </div>
                    </div>

                    <div className="fp-image-container">
                        <img src={FLOOR_PLAN_IMG} alt="Floor Plan" className="fp-image" />

                        {units.map(unit => {
                            const pos = highlights[unit.id as keyof typeof highlights];
                            if (!pos) return null;
                            const isHovered = hoveredUnit === unit.id;

                            return (
                                <div
                                    key={unit.id}
                                    className={`fp-highlight ${isHovered ? 'hovered' : ''}`}
                                    style={pos}
                                    onMouseEnter={() => setHoveredUnit(unit.id)}
                                    onMouseLeave={() => setHoveredUnit(null)}
                                >
                                    <div className="fp-dot-container">
                                        <div className="fp-dot-core"></div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Right Sidebar: Available Units */}
                <div className="fp-sidebar">
                    <div className="fp-sidebar-header">
                        <h3>Available Units</h3>
                        <button className="btn-icon"><span className="material-symbols-outlined">filter_list</span></button>
                    </div>

                    <div className="fp-unit-list">
                        {units.map(unit => (
                            <div
                                key={unit.id}
                                className={`fp-unit-card ${hoveredUnit === unit.id ? 'hovered' : ''}`}
                                onMouseEnter={() => setHoveredUnit(unit.id)}
                                onMouseLeave={() => setHoveredUnit(null)}
                            >
                                <div className="fp-unit-info" style={{ padding: '16px 16px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <div style={{ fontSize: '10px', color: 'var(--color-text-secondary)', textTransform: 'uppercase', fontWeight: 700, marginBottom: '2px' }}>{unit.type} • {unit.sqft} sq ft</div>
                                        <h4 style={{ fontSize: '16px', fontWeight: 700, margin: 0 }}>{unit.name}</h4>
                                    </div>
                                    <div className="fp-unit-price" style={{ fontSize: '18px', fontWeight: 700, color: '#197fe6' }}>
                                        €{unit.price.toLocaleString()}
                                    </div>
                                </div>
                                <div className="fp-unit-img" style={{ backgroundImage: `url(${unit.img})` }}>
                                    {unit.id === '1204' && <div className="fp-unit-badge">BEST VALUE</div>}
                                </div>
                                <div className="fp-unit-content">
                                    <p className="fp-unit-desc" style={{ marginBottom: '16px' }}>{unit.facing}</p>
                                    <div className="fp-unit-actions">
                                        <button className="fp-btn-book">BOOK NOW</button>
                                        <button className="fp-btn-view"><span className="material-symbols-outlined" style={{ fontSize: '18px' }}>visibility</span></button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="fp-sidebar-footer">
                        <button className="fp-btn-compare">
                            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>compare_arrows</span>
                            COMPARE UNITS (0)
                        </button>
                    </div>
                </div>
            </div>
        </main>
    );
}
