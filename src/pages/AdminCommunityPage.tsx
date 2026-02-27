import './AdminCommunityPage.css';

export default function AdminCommunityPage() {
    return (
        <div className="ac-layout">
            <header className="ac-header">
                <div className="ac-header-left">
                    <a href="/admin" className="ac-logo">
                        <div className="ac-logo-icon">
                            <span className="material-symbols-outlined text-[20px]">domain</span>
                        </div>
                        <h2>Colive Admin</h2>
                    </a>

                    <div className="ac-search">
                        <span className="material-symbols-outlined">search</span>
                        <input placeholder="Search residents, segments..." type="text" />
                    </div>
                </div>

                <div className="ac-header-right">
                    <div className="ac-nav">
                        <a href="/admin">Dashboard</a>
                        <a href="#">Residents</a>
                        <a href="#" className="ac-nav-active">Community</a>
                        <a href="#">Finance</a>
                    </div>

                    <button className="ac-icon-btn">
                        <span className="material-symbols-outlined">notifications</span>
                    </button>

                    <div className="ac-avatar" style={{ backgroundImage: `url(https://lh3.googleusercontent.com/aida-public/AB6AXuDQqA8g8iR6-vK8R9R-f_mSST81-r_cTIsP5v8y1_w5d9R-uDk7YgB3V7_cIuT-jQhY9a-E4lU3oXk14L8wL3D3h9_VdZgV7_xKq-9hR5K6gH-Y1h9gI2rJgM1jK8F7dD8aR2yX6kQ2nJvXj6gM3X1h7gH-Z4h8cK3_pL8kXQe) ` }}></div>
                </div>
            </header>

            <main className="ac-main">
                {/* Page Title */}
                <div className="ac-page-header">
                    <div className="ac-page-title">
                        <h1>AI Segmentation & Community</h1>
                        <p>Analyze resident demographics and manage targeted community engagement.</p>
                    </div>
                    <div className="ac-page-actions">
                        <button className="ac-btn ac-btn-outline">
                            <span className="material-symbols-outlined text-[18px]">download</span>
                            Export Report
                        </button>
                        <button className="ac-btn ac-btn-primary">
                            <span className="material-symbols-outlined text-[18px]">add</span>
                            New Campaign
                        </button>
                    </div>
                </div>

                {/* Stats Row */}
                <div className="ac-stats-row">
                    <div className="ac-stat-card">
                        <div className="ac-stat-header">
                            <div className="ac-stat-icon">
                                <span className="material-symbols-outlined text-[18px]">public</span>
                            </div>
                            <span className="ac-stat-trend pos">+2.1%</span>
                        </div>
                        <span className="ac-stat-label">Expats</span>
                        <span className="ac-stat-value">32%</span>
                    </div>

                    <div className="ac-stat-card">
                        <div className="ac-stat-header">
                            <div className="ac-stat-icon nomad">
                                <span className="material-symbols-outlined text-[18px]">laptop_mac</span>
                            </div>
                            <span className="ac-stat-trend pos">+5.4%</span>
                        </div>
                        <span className="ac-stat-label">Digital Nomads</span>
                        <span className="ac-stat-value">28%</span>
                    </div>

                    <div className="ac-stat-card">
                        <div className="ac-stat-header">
                            <div className="ac-stat-icon local">
                                <span className="material-symbols-outlined text-[18px]">home</span>
                            </div>
                            <span className="ac-stat-trend neg">-1.2%</span>
                        </div>
                        <span className="ac-stat-label">Locals</span>
                        <span className="ac-stat-value">15%</span>
                    </div>

                    <div className="ac-stat-card">
                        <div className="ac-stat-header">
                            <div className="ac-stat-icon student">
                                <span className="material-symbols-outlined text-[18px]">school</span>
                            </div>
                            <span className="ac-stat-trend neu">0%</span>
                        </div>
                        <span className="ac-stat-label">Students</span>
                        <span className="ac-stat-value">15%</span>
                    </div>

                    <div className="ac-stat-card">
                        <div className="ac-stat-header">
                            <div className="ac-stat-icon transit">
                                <span className="material-symbols-outlined text-[18px]">flight_takeoff</span>
                            </div>
                            <span className="ac-stat-trend pos">+3.5%</span>
                        </div>
                        <span className="ac-stat-label">Transit</span>
                        <span className="ac-stat-value">10%</span>
                    </div>
                </div>

                <div className="ac-content-grid">
                    {/* Left Column */}
                    <div>
                        {/* Chart Area */}
                        <div className="ac-card">
                            <div className="ac-chart-header">
                                <div>
                                    <h3 className="ac-chart-title">Segment Analysis by Stay Length</h3>
                                    <p className="ac-chart-subtitle">Correlation between segment type and average duration</p>
                                </div>
                                <span className="ac-chart-filter">Last 6 Months</span>
                            </div>

                            <div className="ac-chart-area">
                                <div className="ac-chart-grid-line"></div>
                                <div className="ac-chart-grid-line"></div>
                                <div className="ac-chart-grid-line"></div>

                                <div className="ac-chart-bar-wrap">
                                    <div className="ac-chart-bar c1"></div>
                                    <span className="ac-chart-label">&lt; 1 Mo</span>
                                </div>
                                <div className="ac-chart-bar-wrap">
                                    <div className="ac-chart-bar c2"></div>
                                    <span className="ac-chart-label">1-3 Mos</span>
                                </div>
                                <div className="ac-chart-bar-wrap">
                                    <div className="ac-chart-bar c3"></div>
                                    <span className="ac-chart-label">3-6 Mos</span>
                                </div>
                                <div className="ac-chart-bar-wrap">
                                    <div className="ac-chart-bar c4"></div>
                                    <span className="ac-chart-label">6-12 Mos</span>
                                </div>
                                <div className="ac-chart-bar-wrap">
                                    <div className="ac-chart-bar c5"></div>
                                    <span className="ac-chart-label">&gt; 1 Year</span>
                                </div>
                            </div>
                        </div>

                        {/* Resident List */}
                        <div className="ac-card ac-list-card">
                            <div className="ac-list-header">
                                <h3 className="ac-list-title">Resident List</h3>
                                <div className="ac-list-filters">
                                    <button className="ac-list-filter-btn active">All Segments</button>
                                    <button className="ac-list-filter-btn">Expats</button>
                                    <button className="ac-list-filter-btn">Nomads</button>
                                    <button className="ac-list-filter-btn">Locals</button>
                                </div>
                            </div>

                            <table className="ac-table">
                                <thead>
                                    <tr>
                                        <th>Resident</th>
                                        <th>Segment</th>
                                        <th>Status</th>
                                        <th>Move-in Date</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>
                                            <div className="ac-resident-col">
                                                <div className="ac-resident-avatar" style={{ backgroundImage: `url(https://lh3.googleusercontent.com/aida-public/AB6AXuDRH1Y-Ro32S6untAtq-EguNRlXUOn50E_jqeaQyHTMw_ZT8dP-sFy3tYjkC1k8IMH3Yh7dFUNIe3kVjiC3ALlWBLTHfu2h0cHDHy72tX5xD3cyItjesHqYfwQIG-5xamhWdWEqJJLF0ucBA3hk_GaerKh5G6DPZDrJAvaGQ-Zp2jZn8SPZgioFupaf5f9P1LlIDc06hYO3BxSxl76-sEzLT9cTFkrUmCiPIktkg7CwPVP7pASZTFvi_ncx1KmfeiXM51XNtIsk5gbo)` }}></div>
                                                <span className="ac-resident-name">Sarah Jenkins</span>
                                            </div>
                                        </td>
                                        <td><span className="ac-segment-tag nomad">Digital Nomad</span></td>
                                        <td>
                                            <div className="ac-status-badge">
                                                <span className="ac-status-dot active"></span>
                                                Active
                                            </div>
                                        </td>
                                        <td className="ac-date-col">Oct 24, 2023</td>
                                        <td><span className="material-symbols-outlined ac-action-col text-[18px]">more_vert</span></td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <div className="ac-resident-col">
                                                <div className="ac-resident-avatar" style={{ backgroundImage: `url(https://lh3.googleusercontent.com/aida-public/AB6AXuBoq-yFiyoSWGxC-VLHNIlrmz7trQLDynK0Oml94E5aQrOPYLhGNor7hEhYEg3TivodsUQbYZ-WFQABMuutEs6ezQ_m7Ojn6NkA6OnrpG8zFdms182J0FqS1PMs2wnBSCEExbx6ciK03Guon-3UrFFy0z3-BoLQbJCC_ZyCInLftXkOze45vdncL1FyyHZLKaulndtUD-NtyMyr6qepiDFdOBO7cucF2kYVB_0b8ISRx_P8uuOKvoFXP72CJZy6aD4RpnM73BTlKnZi)` }}></div>
                                                <span className="ac-resident-name">Michael Chen</span>
                                            </div>
                                        </td>
                                        <td><span className="ac-segment-tag expat">Expat</span></td>
                                        <td>
                                            <div className="ac-status-badge">
                                                <span className="ac-status-dot active"></span>
                                                Active
                                            </div>
                                        </td>
                                        <td className="ac-date-col">Nov 02, 2023</td>
                                        <td><span className="material-symbols-outlined ac-action-col text-[18px]">more_vert</span></td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <div className="ac-resident-col">
                                                <div className="ac-resident-avatar" style={{ backgroundImage: `url(https://lh3.googleusercontent.com/aida-public/AB6AXuDRH1Y-Ro32S6untAtq-EguNRlXUOn50E_jqeaQyHTMw_ZT8dP-sFy3tYjkC1k8IMH3Yh7dFUNIe3kVjiC3ALlWBLTHfu2h0cHDHy72tX5xD3cyItjesHqYfwQIG-5xamhWdWEqJJLF0ucBA3hk_GaerKh5G6DPZDrJAvaGQ-Zp2jZn8SPZgioFupaf5f9P1LlIDc06hYO3BxSxl76-sEzLT9cTFkrUmCiPIktkg7CwPVP7pASZTFvi_ncx1KmfeiXM51XNtIsk5gbo)` }}></div>
                                                <span className="ac-resident-name">Emma Wilson</span>
                                            </div>
                                        </td>
                                        <td><span className="ac-segment-tag local">Local</span></td>
                                        <td>
                                            <div className="ac-status-badge">
                                                <span className="ac-status-dot moving"></span>
                                                Moving Out
                                            </div>
                                        </td>
                                        <td className="ac-date-col">Jan 15, 2023</td>
                                        <td><span className="material-symbols-outlined ac-action-col text-[18px]">more_vert</span></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div>
                        <div className="ac-card">
                            <div className="ac-rec-header">
                                <span className="material-symbols-outlined text-[#3b82f6]">auto_awesome</span>
                                <h3 className="ac-rec-title">AI Recommendations</h3>
                            </div>
                            <p className="ac-rec-text">
                                Based on current resident interests (Tech, Yoga, Nightlife), here is a draft for this week's community newsletter.
                            </p>

                            <div className="ac-rec-items">
                                {/* Item 1 */}
                                <div className="ac-rec-item b-blue">
                                    <div className="ac-rec-item-header">
                                        <span className="ac-rec-item-type blue">IN-HOUSE</span>
                                        <span className="ac-rec-item-time">Thu, 7 PM</span>
                                    </div>
                                    <h4 className="ac-rec-item-title">Rooftop Networking & BBQ</h4>
                                    <p className="ac-rec-item-desc">Connect with fellow residents. Free drinks for the first hour sponsored by...</p>
                                </div>

                                {/* Item 2 */}
                                <div className="ac-rec-item b-purple">
                                    <div className="ac-rec-item-header">
                                        <span className="ac-rec-item-type purple">CITY EVENT</span>
                                        <span className="ac-rec-item-time">Sat, 10 AM</span>
                                    </div>
                                    <h4 className="ac-rec-item-title">Tech Week: AI Future Summit</h4>
                                    <p className="ac-rec-item-desc">Downtown Convention Center. Group discount available for residents.</p>
                                </div>

                                {/* Item 3 */}
                                <div className="ac-rec-item b-orange">
                                    <div className="ac-rec-item-header">
                                        <span className="ac-rec-item-type orange">CITY EVENT</span>
                                        <span className="ac-rec-item-time">Sun, 9 AM</span>
                                    </div>
                                    <h4 className="ac-rec-item-title">Sunrise Yoga by the Bay</h4>
                                    <p className="ac-rec-item-desc">Join the local community for a refreshing start to the week.</p>
                                </div>
                            </div>

                            <div className="ac-audience-section">
                                <div className="ac-audience-label">Suggested Audience:</div>
                                <div className="ac-audience-tags">
                                    <span className="ac-audience-tag active">Nomads</span>
                                    <span className="ac-audience-tag">Expats</span>
                                    <span className="ac-audience-tag">Students</span>
                                </div>
                            </div>

                            <button className="ac-btn-send">
                                <span className="material-symbols-outlined text-[18px]">send</span>
                                Send via WhatsApp
                            </button>
                        </div>

                        <div className="ac-card ac-health-card">
                            <div className="ac-health-header">
                                <span className="material-symbols-outlined text-[#22c55e]">trending_up</span>
                                <h3 className="ac-health-title">Community Health</h3>
                            </div>
                            <div className="ac-health-value">
                                8.4 <span>/ 10</span>
                            </div>
                            <div className="ac-health-bar-bg">
                                <div className="ac-health-bar-fill"></div>
                            </div>
                            <p className="ac-health-desc">
                                Engagement is up 12% from last month due to the new "Sunday Brunch" initiative.
                            </p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
