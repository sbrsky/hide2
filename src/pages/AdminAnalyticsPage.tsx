import './AdminAnalyticsPage.css';

export default function AdminAnalyticsPage() {
    return (
        <div className="analytics-layout flex-col">
            {/* Top Navigation */}
            <header className="analytics-header">
                <div className="analytics-header-left">
                    <div className="analytics-logo">
                        <div className="analytics-logo-icon">
                            <span className="material-symbols-outlined text-[18px]">analytics</span>
                        </div>
                        <h2>Colive AI</h2>
                    </div>
                    <div className="analytics-nav">
                        <a href="#">Dashboard</a>
                        <a href="#">Residents</a>
                        <a href="#" className="active">Reports</a>
                        <a href="#">Maintenance</a>
                    </div>
                </div>
                <div className="analytics-header-right">
                    <div className="analytics-search">
                        <span className="material-symbols-outlined">search</span>
                        <input placeholder="Search analytics..." type="text" />
                    </div>
                    <button className="analytics-icon-btn">
                        <span className="material-symbols-outlined">notifications</span>
                    </button>
                    <div className="analytics-avatar">
                        <img alt="User Profile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvIK5yfItODyfQDaEy8bLUKpm53e0fTZxG1-sBYwt3Cjz3-ziHll6FxyTsvEpLwHYWWCs5oez8uRna2PgJRUFBNm1K0Z7JOaegasTmAoKOgaSL3J0VGBrT6eyYKUCBrc19lXpmnxE_m_dRQefE_D-cdF1qtE7ON-RI8elbH2VUWDb2gEnaBq618bo4oI7UisMIx9LpEG9NtZcQX9dId2XQppN3_6zLtor7A7I4PR6QSV8FI1w4wJxDRnSD3IZjxL2vXOP4vkO2UpOu" />
                    </div>
                </div>
            </header>

            <main className="analytics-main">
                {/* Left Sidebar: Templates */}
                <aside className="analytics-sidebar-left">
                    <div className="analytics-sidebar-padding">
                        <div className="analytics-sidebar-header">
                            <h3>AI Templates</h3>
                            <button className="analytics-add-btn">
                                <span className="material-symbols-outlined text-[16px]">add</span>
                            </button>
                        </div>
                        <div className="analytics-templates-list">
                            {/* Active Template */}
                            <div className="analytics-template-item active">
                                <div className="analytics-template-title-row">
                                    <span className="material-symbols-outlined">account_balance_wallet</span>
                                    <span className="analytics-template-title">Weekly Financials</span>
                                </div>
                                <p className="analytics-template-desc">Revenue analysis, occupancy rates, and delinquency forecasts.</p>
                                <div className="analytics-template-footer">
                                    <span className="analytics-badge scheduled">Scheduled</span>
                                    <span className="analytics-time">2h ago</span>
                                </div>
                            </div>

                            {/* Inactive Template */}
                            <div className="analytics-template-item">
                                <div className="analytics-template-title-row">
                                    <span className="material-symbols-outlined">sentiment_satisfied</span>
                                    <span className="analytics-template-title">Resident Satisfaction</span>
                                </div>
                                <p className="analytics-template-desc">Sentiment analysis from app reviews and amenity usage patterns.</p>
                                <div className="analytics-template-footer">
                                    <span className="analytics-badge draft">Draft</span>
                                    <span className="analytics-time">Yesterday</span>
                                </div>
                            </div>

                            {/* Inactive Template */}
                            <div className="analytics-template-item">
                                <div className="analytics-template-title-row">
                                    <span className="material-symbols-outlined">precision_manufacturing</span>
                                    <span className="analytics-template-title">Predictive Maintenance</span>
                                </div>
                                <p className="analytics-template-desc">AI forecasting of HVAC and plumbing failures based on sensor data.</p>
                                <div className="analytics-template-footer">
                                    <span className="analytics-badge active-status">Active</span>
                                    <span className="analytics-time">3d ago</span>
                                </div>
                            </div>

                            {/* Inactive Template */}
                            <div className="analytics-template-item">
                                <div className="analytics-template-title-row">
                                    <span className="material-symbols-outlined">electric_bolt</span>
                                    <span className="analytics-template-title">Energy Efficiency</span>
                                </div>
                                <p className="analytics-template-desc">Unit-by-unit energy consumption and ESG compliance metrics.</p>
                                <div className="analytics-template-footer">
                                    <span className="analytics-badge paused">Paused</span>
                                    <span className="analytics-time">1w ago</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Center: Draft Preview */}
                <section className="analytics-center">
                    <div className="analytics-center-container">
                        <div className="analytics-center-header">
                            <div>
                                <h1>Weekly Financial Summary</h1>
                                <p>Previewing AI generated content for Oct 24 - Oct 31</p>
                            </div>
                            <button className="analytics-btn-outline">
                                <span className="material-symbols-outlined">refresh</span>
                                Regenerate
                            </button>
                        </div>

                        <div className="analytics-report-card">
                            {/* Executive Summary */}
                            <div className="analytics-exec-summary">
                                <div className="analytics-exec-title">
                                    <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
                                    <h4>AI Executive Summary</h4>
                                </div>
                                <p className="analytics-exec-text">
                                    Overall building health remains <span className="analytics-text-green">Stable (94.2%)</span>. This week saw a <span className="analytics-text-primary">4.2% increase</span> in early rent payments compared to the previous cycle. Occupancy is projected to hit 98% by mid-November based on current touring velocity.
                                </p>
                            </div>

                            <hr className="analytics-divider" />

                            {/* Key Metrics Grid */}
                            <div className="analytics-metrics-grid">
                                <div className="analytics-metric-item">
                                    <p className="analytics-metric-label">Revenue</p>
                                    <h5 className="analytics-metric-value">$142.5k</h5>
                                    <p className="analytics-metric-trend analytics-text-green">
                                        <span className="material-symbols-outlined">trending_up</span> +1.2% vs LW
                                    </p>
                                </div>
                                <div className="analytics-metric-item">
                                    <p className="analytics-metric-label">Arrears</p>
                                    <h5 className="analytics-metric-value">$4.2k</h5>
                                    <p className="analytics-metric-trend analytics-text-red">
                                        <span className="material-symbols-outlined">trending_up</span> +0.4% vs LW
                                    </p>
                                </div>
                                <div className="analytics-metric-item">
                                    <p className="analytics-metric-label">Retention</p>
                                    <h5 className="analytics-metric-value">88.4%</h5>
                                    <p className="analytics-metric-trend analytics-text-green">
                                        <span className="material-symbols-outlined">check_circle</span> Target Met
                                    </p>
                                </div>
                            </div>

                            {/* Narrative Insights */}
                            <div className="analytics-insights">
                                <h4>Behavioral Insights</h4>
                                <ul>
                                    <li>
                                        <span className="material-symbols-outlined analytics-text-primary text-[16px]">lightbulb</span>
                                        <span>Residents in units 401-412 have a higher correlation with positive amenity feedback but lower payment punctuality. Recommended automated reminders.</span>
                                    </li>
                                    <li>
                                        <span className="material-symbols-outlined analytics-text-primary text-[16px]">lightbulb</span>
                                        <span>Tour conversion has dropped by 12% on weekends. Consider staffing adjustments for Saturday viewings.</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Financial Chart Mock */}
                            <div className="analytics-chart-mock">
                                <div className="analytics-chart-bar" style={{ height: '66%', backgroundColor: 'rgba(43, 108, 238, 0.2)' }}></div>
                                <div className="analytics-chart-bar" style={{ height: '75%', backgroundColor: 'rgba(43, 108, 238, 0.4)' }}></div>
                                <div className="analytics-chart-bar" style={{ height: '50%', backgroundColor: 'rgba(43, 108, 238, 0.3)' }}></div>
                                <div className="analytics-chart-bar" style={{ height: '83%', backgroundColor: '#2b6cee' }}></div>
                                <div className="analytics-chart-bar" style={{ height: '66%', backgroundColor: 'rgba(43, 108, 238, 0.5)' }}></div>
                                <div className="analytics-chart-bar" style={{ height: '100%', backgroundColor: 'rgba(43, 108, 238, 0.7)' }}></div>
                                <div className="analytics-chart-bar" style={{ height: '75%', backgroundColor: 'rgba(43, 108, 238, 0.4)' }}></div>
                                <div className="analytics-chart-overlay">
                                    <span>Projected Revenue Growth</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Right: Configuration Panel */}
                <aside className="analytics-sidebar-right">
                    <div className="analytics-right-section">
                        <h3 className="analytics-right-title">Delivery Schedule</h3>

                        <div>
                            <label className="analytics-label">Frequency</label>
                            <div className="analytics-freq-grid mb-4">
                                <button className="analytics-freq-btn">Daily</button>
                                <button className="analytics-freq-btn active">Weekly</button>
                                <button className="analytics-freq-btn">Monthly</button>
                            </div>
                        </div>

                        <div>
                            <label className="analytics-label">Time of Day</label>
                            <select className="analytics-select">
                                <option>08:00 AM (EST)</option>
                                <option>12:00 PM (EST)</option>
                                <option>05:00 PM (EST)</option>
                            </select>
                        </div>
                    </div>

                    <hr className="analytics-divider mb-8" />

                    <div className="analytics-right-section">
                        <h3 className="analytics-right-title">Stakeholders</h3>

                        {/* Recipient 1 */}
                        <div className="analytics-stakeholder">
                            <div className="analytics-st-info">
                                <div className="analytics-st-avatar">
                                    <img alt="Avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRH1Y-Ro32S6untAtq-EguNRlXUOn50E_jqeaQyHTMw_ZT8dP-sFy3tYjkC1k8IMH3Yh7dFUNIe3kVjiC3ALlWBLTHfu2h0cHDHy72tX5xD3cyItjesHqYfwQIG-5xamhWdWEqJJLF0ucBA3hk_GaerKh5G6DPZDrJAvaGQ-Zp2jZn8SPZgioFupaf5f9P1LlIDc06hYO3BxSxl76-sEzLT9cTFkrUmCiPIktkg7CwPVP7pASZTFvi_ncx1KmfeiXM51XNtIsk5gbo" />
                                </div>
                                <div>
                                    <p className="analytics-st-name">Sarah Chen</p>
                                    <p className="analytics-st-role">Managing Director</p>
                                </div>
                            </div>
                            <div className="analytics-st-actions">
                                <span className="material-symbols-outlined">mail</span>
                                <span className="material-symbols-outlined">chat</span>
                            </div>
                        </div>

                        {/* Recipient 2 */}
                        <div className="analytics-stakeholder">
                            <div className="analytics-st-info">
                                <div className="analytics-st-avatar">
                                    <img alt="Avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoq-yFiyoSWGxC-VLHNIlrmz7trQLDynK0Oml94E5aQrOPYLhGNor7hEhYEg3TivodsUQbYZ-WFQABMuutEs6ezQ_m7Ojn6NkA6OnrpG8zFdms182J0FqS1PMs2wnBSCEExbx6ciK03Guon-3UrFFy0z3-BoLQbJCC_ZyCInLftXkOze45vdncL1FyyHZLKaulndtUD-NtyMyr6qepiDFdOBO7cucF2kYVB_0b8ISRx_P8uuOKvoFXP72CJZy6aD4RpnM73BTlKnZi" />
                                </div>
                                <div>
                                    <p className="analytics-st-name">Marcus Thorne</p>
                                    <p className="analytics-st-role">Head of Operations</p>
                                </div>
                            </div>
                            <div className="analytics-st-actions">
                                <span className="material-symbols-outlined active">mail</span>
                                <span className="material-symbols-outlined">chat</span>
                            </div>
                        </div>

                        <button className="analytics-btn-dashed">
                            <span className="material-symbols-outlined">person_add</span>
                            Add Stakeholder
                        </button>
                    </div>

                    <hr className="analytics-divider mb-8" />

                    <div className="analytics-right-section">
                        <h3 className="analytics-right-title">Integrations</h3>

                        <div className="analytics-integration">
                            <div className="analytics-int-info">
                                <div className="analytics-int-icon" style={{ backgroundColor: 'rgba(74, 21, 75, 0.1)' }}>
                                    <span className="material-symbols-outlined" style={{ color: '#4A154B' }}>chat</span>
                                </div>
                                <span className="analytics-int-name">Slack Channel</span>
                            </div>
                            <label className="analytics-toggle">
                                <input type="checkbox" defaultChecked />
                                <div className="analytics-toggle-bg">
                                    <div className="analytics-toggle-dot"></div>
                                </div>
                            </label>
                        </div>

                        <div className="analytics-integration">
                            <div className="analytics-int-info">
                                <div className="analytics-int-icon" style={{ backgroundColor: '#dbeafe' }}>
                                    <span className="material-symbols-outlined" style={{ color: '#2563eb' }}>description</span>
                                </div>
                                <span className="analytics-int-name">Google Drive</span>
                            </div>
                            <label className="analytics-toggle">
                                <input type="checkbox" />
                                <div className="analytics-toggle-bg">
                                    <div className="analytics-toggle-dot"></div>
                                </div>
                            </label>
                        </div>
                    </div>

                    <div style={{ paddingTop: '24px' }}>
                        <button className="analytics-btn-solid">
                            Save and Schedule
                        </button>
                    </div>
                </aside>
            </main>
        </div>
    );
}
