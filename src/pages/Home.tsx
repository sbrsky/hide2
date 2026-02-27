import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
    const navigate = useNavigate();
    const [location, setLocation] = useState('');
    const [date, setDate] = useState('');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (date) params.set('from', date);
        if (location) params.set('type', location);
        navigate(`/shop?${params.toString()}`);
    };

    return (
        <div className="home-layout">
            <div className="home-content">

                {/* Hero Section */}
                <section
                    className="hero-section"
                    style={{ backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.6) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuBuqd3qLOyO0vF4jUhp2ZfeDq3WvHuGOj-x_tvisFpROfKuBST0qzK97FcjwEAaM0xaMhVazho1cFS3bj340_tBTw5zlm4-TTjqGl10f_ebSIsuu_fQkgDD5FM4KmLRNbTYmVJaxBEWvAfNoDOb-xiamg-FAvsGBEP240k0KX2fcD7nBcNV1aR2fw9pLGKX7k2knygJnminRKNkcUg8_rMZFvP3tgU3b9YU_IrAY7EuzL2KwglHngPfh1nNjTE2F71bSR-zP0CxtQIb")' }}
                >
                    <div className="hero-content">
                        <h1 className="hero-title">Elevate Your <span>Living</span> Experience</h1>
                        <h2 className="hero-subtitle">Discover premium coliving spaces designed for the modern professional. Curated interiors, exceptional amenities.</h2>
                    </div>

                    <div className="search-widget">
                        <form onSubmit={handleSearch} className="search-form">
                            <div className="search-input-group">
                                <div className="search-icon">
                                    <span className="material-symbols-outlined">apartment</span>
                                </div>
                                <select
                                    className="search-input"
                                    style={{ appearance: 'none', cursor: 'pointer' }}
                                    value={location}
                                    onChange={e => setLocation(e.target.value)}
                                >
                                    <option value="">All flat types</option>
                                    <option value="Studio">Studio</option>
                                    <option value="1 Bedroom">1-Bedroom</option>
                                    <option value="2 Bedroom">2-Bedroom</option>
                                </select>
                                <div className="search-icon" style={{ left: 'auto', right: 0, paddingRight: '1rem', paddingLeft: 0 }}>
                                    <span className="material-symbols-outlined">expand_more</span>
                                </div>
                            </div>

                            <div className="search-input-group">
                                <div className="search-icon">
                                    <span className="material-symbols-outlined">calendar_today</span>
                                </div>
                                <input
                                    type="text"
                                    className="search-input"
                                    placeholder="Move-in Date"
                                    onFocus={(e) => e.target.type = 'date'}
                                    onBlur={(e) => e.target.type = 'text'}
                                    value={date}
                                    onChange={e => setDate(e.target.value)}
                                />
                            </div>

                            <button type="submit" className="btn-search">
                                <span className="material-symbols-outlined">search</span> Search
                            </button>
                        </form>
                    </div>
                </section>

                {/* Browse by Flat Type */}
                <section className="browse-section">
                    <div className="browse-header">
                        <h2 className="browse-title">Browse by Flat Type</h2>
                        <a href="/shop" className="browse-link text-sm" onClick={(e) => { e.preventDefault(); navigate('/shop'); }}>
                            View all types <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>arrow_forward</span>
                        </a>
                    </div>

                    <div className="cards-grid">
                        <div className="flat-card" onClick={() => navigate('/shop/type/minimalist')}>
                            <div className="flat-card-img-wrap">
                                <div className="flat-card-img" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCl3HRHM9onAsiva-1tzN3r-XKU2u1Lcp6ZUxGfpPuVBncHiScuSTAKQLAookAMDKn3UoG-VF5qbYPcUMxlHz-FqZQU5MDgWRJXETB-WPOPN_MZ5rwuUAfRe4s6dBGQqTTy8VEJ08KvcLslVG3SLE6zPRm8rUz_OUlcuAH3X-Ufyhms608r7L0YLDz4ZrrVtsKu_6MFGcxFlY1X2B-EN9MaCfyTupLkIM3IRIlrpB4nySe-at2pPxzaPK6b9Jy10cPVZcFN6YvwRG-h")' }}></div>
                            </div>
                            <div className="flat-card-gradient"></div>
                            <div className="flat-card-content">
                                <p className="flat-card-tag">Single Occupancy</p>
                                <h3 className="flat-card-title">The Studio</h3>
                                <p className="flat-card-desc">Compact luxury with everything you need within arm's reach. Perfect for the solo urbanite.</p>
                                <div className="flat-card-footer">
                                    <span className="flat-card-price">From €1,200/mo</span>
                                    <div className="flat-card-arrow"><span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>arrow_forward</span></div>
                                </div>
                            </div>
                        </div>

                        <div className="flat-card" onClick={() => navigate('/shop/type/skyline')}>
                            <div className="flat-card-img-wrap">
                                <div className="flat-card-img" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC6rWsjoQYyIdf9oDa44Rrg4T1XYXAhOtpbigZEP82GczH-kIPI4Zbg63oHVjNes1bSXZfACSTWC3TgIkXaGFF3RoMyuYMs9o1cqFqA6s-oQEchbb5kMs_G4VSiqxDpe7N5iWB0eyohGV2iih2bbsbtuzagJx5cm6Zqfh9-u_hfldtmUT_nD_-ll0Ft8tW3CnGT1lr-OZ37YSEkoIPXyyS8UByavNfSvfRFtKxpmjSD7wtj8am7vP64g2w-bR0WwrvLMeiMAiJO63jv")' }}></div>
                            </div>
                            <div className="flat-card-gradient"></div>
                            <div className="flat-card-content">
                                <p className="flat-card-tag">Flexible Living</p>
                                <h3 className="flat-card-title">1-Bedroom</h3>
                                <p className="flat-card-desc">Separate living and sleeping areas for those who desire more space and privacy.</p>
                                <div className="flat-card-footer">
                                    <span className="flat-card-price">From €1,800/mo</span>
                                    <div className="flat-card-arrow"><span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>arrow_forward</span></div>
                                </div>
                            </div>
                        </div>

                        <div className="flat-card" onClick={() => navigate('/shop/type/penthouse')}>
                            <div className="flat-card-img-wrap">
                                <div className="flat-card-img" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAqv_ZfjHtwcNeoP4sRuuF9XOKlkDoBjAiYUnjTFFGdepSDvZuwZ9Sn9t2N97yl3RDPdtkjQf2Q2YAGq9b2chKtjXof4LBDhOr2sXKNkyEb7INWanKU03q2NoA4rne1CcT1fNEETx1GT_BnXANPgjOm32xpeZg81yMRRjwRbBgaKKSFYwGpzh66_5ryTwUEzZLDbsmvu1Q77pKDUFRDJgvph23S0KTQEIdxF-PaKWywvs_FyDBCYVcRMNe7ESL8HgABGmtJ8_RdpqXA")' }}></div>
                            </div>
                            <div className="flat-card-gradient"></div>
                            <div className="flat-card-content">
                                <p className="flat-card-tag">Premium Collection</p>
                                <h3 className="flat-card-title">The Suite</h3>
                                <p className="flat-card-desc">Expansive layouts with premium finishes, en-suite bathrooms, and panoramic views.</p>
                                <div className="flat-card-footer">
                                    <span className="flat-card-price">From €2,500/mo</span>
                                    <div className="flat-card-arrow"><span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>arrow_forward</span></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Explore Section */}
                <section className="explore-section">
                    <div className="explore-info">
                        <div>
                            <p className="explore-tag">Interactive Experience</p>
                            <h2 className="explore-title">Explore the Space<br />Before You Arrive</h2>
                        </div>

                        <p className="explore-desc">
                            Take a virtual tour of our architecturally distinct buildings. View floor plans, check availability in real-time, and find the perfect spot that matches your lifestyle.
                        </p>

                        <div className="feature-list">
                            <div className="feature-item">
                                <div className="feature-icon"><span className="material-symbols-outlined">360</span></div>
                                <div className="feature-text">
                                    <h4>360° Virtual Tours</h4>
                                    <p>Walk through every room from your device.</p>
                                </div>
                            </div>

                            <div className="feature-item">
                                <div className="feature-icon"><span className="material-symbols-outlined">straighten</span></div>
                                <div className="feature-text">
                                    <h4>Precise Measurements</h4>
                                    <p>Check dimensions for your furniture.</p>
                                </div>
                            </div>
                        </div>

                        <button className="btn-launch" onClick={() => navigate('/floor-plan')}>
                            <span>Launch Interactive Map</span> <span className="material-symbols-outlined" style={{ fontSize: '1.25rem' }}>open_in_new</span>
                        </button>
                    </div>

                    <div className="explore-visual">
                        <div className="explore-blob"></div>
                        <div className="explore-img-wrap">
                            <img
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD72I3PxwtxEbL9W2SkhJBHFaEUgUxbCnL_EeCzU4XnsITDNIH7m1_VsAvAJaF-0MADPyMim9DzokqBXZ2T3w6cUNjiNuqgqO0jxqE2c4Vu9uVG4clJd63QhtKEDm44LMs3_lzUIv5A9x7aRLa0Vpn4vWPmFxgHGca6XPTx24OfrPfU8i4lWXyAccy2VFhfb16rp7PYe-yIzrIkhuo7GMhDfvxn-Kys9H8-LSgfteEUyXjmEE4EbS6ByDeWZwMGzJ2gY58bZT8UfNd6"
                                alt="Floor Plan"
                                className="explore-img"
                            />

                            <div className="interactive-dot" style={{ top: '30%', left: '40%' }}>
                                <div className="interactive-dot-group" style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <div className="interactive-dot-ping"></div>
                                    <div className="interactive-dot-core-active"></div>

                                    <div className="interactive-tooltip">
                                        <p style={{ fontWeight: 700, color: '#fff', fontSize: '0.75rem' }}>Living Area</p>
                                        <p style={{ color: '#94a3b8', fontSize: '0.625rem' }}>Hardwood floors</p>
                                    </div>
                                </div>
                            </div>

                            <div className="interactive-dot" style={{ top: '60%', right: '30%' }}>
                                <div className="interactive-dot-group" style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <div className="interactive-dot-core-inactive"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Newsletter Section */}
                <section className="newsletter-section">
                    <h2 className="newsletter-title">Join the Community</h2>
                    <p className="newsletter-desc">Sign up for updates on new locations, community events, and exclusive offers for residents.</p>

                    <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                        <input type="email" className="newsletter-input" placeholder="Enter your email" required />
                        <button type="submit" className="btn-subscribe">Subscribe</button>
                    </form>
                </section>

            </div>
        </div>
    );
}
