import { useState } from 'react';
import './AdminConfigPage.css';

export default function AdminConfigPage() {
    const [activeType, setActiveType] = useState('penthouse');
    const [pricingMode, setPricingMode] = useState('Monthly');

    return (
        <div className="ac-wrapper">
            {/* Header section */}
            <div className="ac-header">
                <div className="ac-header-text">
                    <h1 className="ac-title">Property &amp; Pricing Configuration</h1>
                    <p className="ac-subtitle">Manage unit specifications and global dynamic pricing algorithms for all active portfolios.</p>
                </div>
                <div className="ac-header-actions">
                    <button className="ac-btn ac-btn-secondary">Save Draft</button>
                    <button className="ac-btn ac-btn-primary">Publish Changes</button>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="ac-grid">

                {/* Left Column */}
                <div className="ac-left-col">

                    {/* Flat Types Management Card */}
                    <div className="ac-card">
                        <div className="ac-card-header">
                            <h2 className="ac-card-title">
                                <span className="material-symbols-outlined">apartment</span>
                                Flat Types Management
                            </h2>
                            <a href="#" className="ac-link-action" onClick={(e) => e.preventDefault()}>
                                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>add_circle</span> Add New Type
                            </a>
                        </div>

                        {/* Flat Type: Penthouse */}
                        <div
                            className={`ac-type-card ${activeType === 'penthouse' ? 'active' : ''}`}
                            onClick={() => setActiveType('penthouse')}
                        >
                            <div className="ac-type-header">
                                <h3 className="ac-type-name">Penthouse Suite</h3>
                                <span className="ac-badge premium">PREMIUM</span>
                            </div>
                            <div className="ac-type-specs">
                                <span className="ac-type-spec">
                                    <span className="material-symbols-outlined">square_foot</span>
                                    1,250 sqft
                                </span>
                                <span className="ac-type-spec">
                                    <span className="material-symbols-outlined">bed</span>
                                    3 Bedrooms
                                </span>
                            </div>
                            <div className="ac-type-tags">
                                <span className="ac-type-tag">Private Balcony</span>
                                <span className="ac-type-tag">Smart Home Kit</span>
                            </div>
                        </div>

                        {/* Flat Type: Studio */}
                        <div
                            className={`ac-type-card ${activeType === 'studio' ? 'active' : ''}`}
                            onClick={() => setActiveType('studio')}
                        >
                            <div className="ac-type-header">
                                <h3 className="ac-type-name">Compact Studio</h3>
                                <span className="ac-badge standard">STANDARD</span>
                            </div>
                            <div className="ac-type-specs">
                                <span className="ac-type-spec">
                                    <span className="material-symbols-outlined">square_foot</span>
                                    450 sqft
                                </span>
                                <span className="ac-type-spec">
                                    <span className="material-symbols-outlined">bed</span>
                                    Studio
                                </span>
                            </div>
                            <div className="ac-type-tags">
                                <span className="ac-type-tag">Kitchenette</span>
                                <span className="ac-type-tag">Workspace</span>
                            </div>
                        </div>

                        {/* Dashed Add Action */}
                        <div className="ac-dashed-card">
                            <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>note_add</span>
                            Create custom inventory class
                        </div>
                    </div>

                    {/* Configuration Details Card */}
                    <div className="ac-card">
                        <div className="ac-card-header">
                            <h2 className="ac-card-title">
                                <span className="material-symbols-outlined">tune</span>
                                Configuration Details
                            </h2>
                        </div>

                        <div className="ac-form-group">
                            <label className="ac-label">FLAT NAME</label>
                            <input type="text" className="ac-input" defaultValue="Penthouse Suite" />
                        </div>

                        <div className="ac-input-row">
                            <div className="ac-form-group">
                                <label className="ac-label">SQUARE FOOTAGE</label>
                                <input type="text" className="ac-input" defaultValue="1250" />
                            </div>
                            <div className="ac-form-group">
                                <label className="ac-label">MAX OCCUPANCY</label>
                                <select className="ac-select" defaultValue="4">
                                    <option value="2">2 Adults</option>
                                    <option value="4">4 Adults</option>
                                    <option value="6">6 Adults</option>
                                </select>
                            </div>
                        </div>

                        <div className="ac-form-group">
                            <label className="ac-label">DEFAULT DESCRIPTION</label>
                            <textarea className="ac-textarea" defaultValue="Experience luxury living at its finest with our top-floor penthouse suites, featuring panoramic city views and premium finishes." />
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div className="ac-left-col">

                    {/* Dynamic Pricing Engine */}
                    <div className="ac-card" style={{ flex: 1 }}>
                        <div className="ac-card-header">
                            <h2 className="ac-card-title">
                                <span className="material-symbols-outlined">show_chart</span>
                                Dynamic Pricing Engine
                            </h2>
                            <div className="ac-toggle-btn">
                                <div
                                    className={`ac-toggle-option ${pricingMode === 'Monthly' ? 'active' : ''}`}
                                    onClick={() => setPricingMode('Monthly')}
                                >Monthly</div>
                                <div
                                    className={`ac-toggle-option ${pricingMode === 'Daily' ? 'active' : ''}`}
                                    onClick={() => setPricingMode('Daily')}
                                >Daily</div>
                            </div>
                        </div>
                        <p className="ac-card-desc">Configure base rates and automated floor-level multipliers.</p>

                        <div className="ac-pricing-table">
                            <div className="ac-pricing-header">
                                <div>INVENTORY TYPE</div>
                                <div>BASE RATE (USD)</div>
                                <div>FLOOR MULTIPLIER</div>
                                <div style={{ textAlign: 'right' }}>ACTIVE RATE</div>
                            </div>

                            {/* Row 1 */}
                            <div className="ac-pricing-row">
                                <div className="ac-pricing-cell ac-pricing-name">Penthouse Suite</div>
                                <div className="ac-pricing-cell ac-pricing-base">
                                    <span>$</span> 4,500
                                </div>
                                <div className="ac-pricing-cell ac-floor-multi">
                                    <span className="ac-multi-val">+8%</span>
                                    <span className="ac-multi-tag">Floors 15-20</span>
                                </div>
                                <div className="ac-pricing-cell ac-pricing-total">$4,860</div>
                            </div>

                            {/* Row 2 */}
                            <div className="ac-pricing-row">
                                <div className="ac-pricing-cell ac-pricing-name">Executive Studio</div>
                                <div className="ac-pricing-cell ac-pricing-base">
                                    <span>$</span> 3,200
                                </div>
                                <div className="ac-pricing-cell ac-floor-multi">
                                    <span className="ac-multi-val">+5%</span>
                                    <span className="ac-multi-tag">Floors 10-14</span>
                                </div>
                                <div className="ac-pricing-cell ac-pricing-total">$3,360</div>
                            </div>

                            {/* Row 3 */}
                            <div className="ac-pricing-row">
                                <div className="ac-pricing-cell ac-pricing-name">Compact Studio</div>
                                <div className="ac-pricing-cell ac-pricing-base">
                                    <span>$</span> 2,100
                                </div>
                                <div className="ac-pricing-cell ac-floor-multi">
                                    <span className="ac-multi-val zero">0%</span>
                                    <span className="ac-multi-tag">Floors 1-9</span>
                                </div>
                                <div className="ac-pricing-cell ac-pricing-total">$2,100</div>
                            </div>
                        </div>

                        {/* Floor Multiplier Rules */}
                        <div style={{ marginTop: '32px' }}>
                            <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#fff', margin: '0 0 16px 0' }}>Floor Multiplier Rules</h3>
                            <div className="ac-rules-grid">
                                <div className="ac-rule-card">
                                    <div className="ac-rule-info">
                                        <span className="ac-rule-name">STANDARD ELEVATION</span>
                                        <span className="ac-rule-floors">Floors 10-14</span>
                                    </div>
                                    <span className="ac-rule-value">+5.0%</span>
                                </div>
                                <div className="ac-rule-card">
                                    <div className="ac-rule-info">
                                        <span className="ac-rule-name">PREMIUM ELEVATION</span>
                                        <span className="ac-rule-floors">Floors 15-20</span>
                                    </div>
                                    <span className="ac-rule-value">+8.0%</span>
                                </div>
                                <button className="ac-add-rule-btn">
                                    <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>add</span>
                                    Add Floor Tier Rule
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}
