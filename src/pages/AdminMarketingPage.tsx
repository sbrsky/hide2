import { useState } from 'react';
import './AdminMarketingPage.css';

interface PromoCode {
    id: string;
    code: string;
    discount: string;
    uses: number;
    maxUses: number | null;
    status: 'active' | 'expired';
}

interface LeadSource {
    name: string;
    value: number;
    color: string;
    icon: string;
}

const INITIAL_PROMOS: PromoCode[] = [
    { id: '1', code: 'WELCOME20', discount: '-20%', uses: 45, maxUses: 100, status: 'active' },
    { id: '2', code: 'SUMMER2026', discount: '-15%', uses: 120, maxUses: null, status: 'active' },
    { id: '3', code: 'VIPGUEST', discount: '-$50', uses: 12, maxUses: 50, status: 'active' },
    { id: '4', code: 'WINTER25', discount: '-10%', uses: 89, maxUses: 100, status: 'expired' },
];

const LEAD_SOURCES: LeadSource[] = [
    { name: 'Google Search Ads', value: 45, color: '#4285F4', icon: 'search' },
    { name: 'Facebook / Instagram Ads', value: 25, color: '#1877F2', icon: 'thumb_up' },
    { name: 'WhatsApp Bot', value: 15, color: '#25D366', icon: 'chat' },
    { name: 'YouTube Content', value: 10, color: '#FF0000', icon: 'smart_display' },
    { name: 'QR Code (Offline)', value: 5, color: '#ffffff', icon: 'qr_code_2' },
];

export default function AdminMarketingPage() {
    const [promos] = useState<PromoCode[]>(INITIAL_PROMOS);

    return (
        <div className="am-wrapper">
            <div className="am-header">
                <div className="am-header-text">
                    <h1 className="am-title">
                        <span className="material-symbols-outlined">campaign</span>
                        Marketing &amp; Growth
                    </h1>
                    <p className="am-subtitle">Manage promotional campaigns, track lead sources, and monitor channel performance.</p>
                </div>
            </div>

            <div className="am-grid">
                {/* Promo Codes Card */}
                <div className="am-card">
                    <div className="am-card-header">
                        <h2 className="am-card-title">Active Promo Codes</h2>
                        <button className="am-btn am-btn-primary">
                            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>add</span>
                            Create Code
                        </button>
                    </div>

                    <div className="am-table-container">
                        <table className="am-table">
                            <thead>
                                <tr>
                                    <th>Code</th>
                                    <th>Discount</th>
                                    <th>Redemptions</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {promos.map(promo => (
                                    <tr key={promo.id}>
                                        <td><span className="am-code">{promo.code}</span></td>
                                        <td>{promo.discount}</td>
                                        <td>{promo.uses} {promo.maxUses ? `/ ${promo.maxUses}` : ''}</td>
                                        <td>
                                            <span className={`am-status ${promo.status}`}>
                                                {promo.status}
                                            </span>
                                        </td>
                                        <td>
                                            <button className="am-action-btn" title="Edit">
                                                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>edit</span>
                                            </button>
                                            <button className="am-action-btn" title="Delete">
                                                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>delete</span>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Lead Sources Card */}
                <div className="am-card">
                    <div className="am-card-header">
                        <h2 className="am-card-title">Registration Sources (Last 30 Days)</h2>
                    </div>

                    <div className="am-sources-list">
                        {LEAD_SOURCES.map(source => (
                            <div key={source.name} className="am-source-item">
                                <div className="am-source-header">
                                    <div className="am-source-name">
                                        <div className="am-source-icon" style={{ backgroundColor: `${source.color}20`, color: source.color }}>
                                            <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>{source.icon}</span>
                                        </div>
                                        {source.name}
                                    </div>
                                    <div className="am-source-value">
                                        <strong>{source.value}%</strong> of total
                                    </div>
                                </div>
                                <div className="am-progress-bg">
                                    <div
                                        className="am-progress-bar"
                                        style={{ width: `${source.value}%`, backgroundColor: source.color }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div style={{ marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid #1f2937', color: '#9ca3af', fontSize: '13px', display: 'flex', justifyContent: 'space-between' }}>
                        <span>Total New Leads: <strong style={{ color: '#fff' }}>1,248</strong></span>
                        <a href="#" style={{ color: '#ec4899', textDecoration: 'none', fontWeight: 600 }}>View Detailed Report &rarr;</a>
                    </div>
                </div>
            </div>
        </div>
    );
}
