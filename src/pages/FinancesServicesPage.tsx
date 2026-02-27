import './FinancesServicesPage.css';

export default function FinancesServicesPage() {
    return (
        <div className="container max-w-6xl fs-wrapper">
            {/* Header Area */}
            <div className="mb-12">
                <h1 className="text-4xl font-bold mb-3">Resident Finances & Services</h1>
                <p className="text-secondary text-lg">Detailed breakdown of your monthly utilities and exclusive community services.</p>
            </div>

            <div className="fs-grid">
                {/* Left Column: Utility Insights */}
                <div className="flex flex-col gap-6">
                    <div className="fs-card">
                        <div className="fs-card-top-section">
                            <div className="fs-card-header">
                                <h2 className="fs-card-title">Utility Insights</h2>
                                <span className="fs-badge">Current Month</span>
                            </div>

                            <p className="fs-total-cost-label">Total Estimated Cost</p>
                            <div className="fs-total-cost-row">
                                <h3 className="fs-total-cost-value">€145.00</h3>
                                <span className="fs-total-cost-trend">
                                    <span className="material-symbols-outlined">south_east</span>
                                    ~5% from May
                                </span>
                            </div>

                            <div className="fs-utility-list">
                                {/* Water */}
                                <div>
                                    <div className="fs-utility-row">
                                        <div className="fs-utility-label">
                                            <span className="material-symbols-outlined" style={{ color: '#3b82f6', fontSize: '18px' }}>water_drop</span>
                                            <span>Water</span>
                                        </div>
                                        <span className="fs-utility-value">€32.50 / 8.2 m³</span>
                                    </div>
                                    <div className="fs-progress-bg">
                                        <div className="fs-progress-fill water" style={{ width: '45%' }}></div>
                                    </div>
                                </div>

                                {/* Electricity */}
                                <div>
                                    <div className="fs-utility-row">
                                        <div className="fs-utility-label">
                                            <span className="material-symbols-outlined" style={{ color: '#f59e0b', fontSize: '18px' }}>bolt</span>
                                            <span>Electricity</span>
                                        </div>
                                        <span className="fs-utility-value">€82.50 / 240 kWh</span>
                                    </div>
                                    <div className="fs-progress-bg">
                                        <div className="fs-progress-fill power" style={{ width: '75%' }}></div>
                                    </div>
                                </div>

                                {/* Fiber */}
                                <div>
                                    <div className="fs-utility-row">
                                        <div className="fs-utility-label">
                                            <span className="material-symbols-outlined" style={{ color: '#8b5cf6', fontSize: '18px' }}>wifi</span>
                                            <span>Fiber Internet</span>
                                        </div>
                                        <span className="fs-utility-value">€30.00 / Fixed</span>
                                    </div>
                                    <div className="fs-progress-bg">
                                        <div className="fs-progress-fill internet" style={{ width: '100%' }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="fs-card-bottom-section">
                            <h4 className="fs-historical-title">Historical Usage (6 Months)</h4>
                            <div className="fs-chart border-b border-border pb-2">
                                <div className="fs-bar-container">
                                    <div className="fs-bar" style={{ height: '60%' }}></div>
                                </div>
                                <div className="fs-bar-container">
                                    <div className="fs-bar" style={{ height: '70%' }}></div>
                                </div>
                                <div className="fs-bar-container">
                                    <div className="fs-bar" style={{ height: '55%' }}></div>
                                </div>
                                <div className="fs-bar-container">
                                    <div className="fs-bar" style={{ height: '80%' }}></div>
                                </div>
                                <div className="fs-bar-container">
                                    <div className="fs-bar" style={{ height: '90%' }}></div>
                                </div>
                                <div className="fs-bar-container">
                                    <div className="fs-bar active" style={{ height: '65%' }}></div>
                                </div>
                            </div>
                            <div className="fs-chart-labels">
                                <span className="fs-chart-label">Jan</span>
                                <span className="fs-chart-label">Feb</span>
                                <span className="fs-chart-label">Mar</span>
                                <span className="fs-chart-label">Apr</span>
                                <span className="fs-chart-label">May</span>
                                <span className="fs-chart-label active">Jun</span>
                            </div>
                        </div>
                    </div>

                    {/* Tip */}
                    <div className="fs-tip-card">
                        <div className="fs-tip-content">
                            <span className="material-symbols-outlined fs-tip-icon">lightbulb</span>
                            <div>
                                <h4 className="fs-tip-title">Energy Saving Tip</h4>
                                <p className="fs-tip-text">
                                    Your electricity usage peaked during 6 PM - 9 PM last week. Consider shifting laundry loads to morning hours to benefit from lower rates.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: In-House Services */}
                <div>
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-2xl font-bold text-white">In-House Services</h2>
                        <div className="fs-filters">
                            <button className="fs-filter-btn active">All</button>
                            <button className="fs-filter-btn">Cleaning</button>
                            <button className="fs-filter-btn">Wellness</button>
                            <button className="fs-filter-btn">Leisure</button>
                        </div>
                    </div>

                    <div className="fs-services-grid">
                        {/* Service 1 */}
                        <div className="fs-service-item">
                            <div className="fs-service-img" style={{ backgroundImage: `url(https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop)` }}></div>
                            <div className="fs-service-content">
                                <div className="fs-service-title-row">
                                    <h3 className="fs-service-title">Professional Cleaning</h3>
                                    <span className="fs-service-price">€25.00</span>
                                </div>
                                <p className="text-sm text-secondary mb-6 line-clamp-2">Deep cleaning service for your unit. Includes dusting, vacuuming, and bathroom sanitization.</p>
                                <div className="mt-auto fs-btn-container">
                                    <button className="fs-btn fs-btn-primary">Add to Bill</button>
                                    <button className="fs-btn fs-btn-secondary">Details</button>
                                </div>
                            </div>
                        </div>

                        {/* Service 2 */}
                        <div className="fs-service-item">
                            <div className="fs-service-img" style={{ backgroundImage: `url(https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800&auto=format&fit=crop)` }}></div>
                            <div className="fs-service-content">
                                <div className="fs-service-title-row">
                                    <h3 className="fs-service-title">In-Room Massage</h3>
                                    <span className="fs-service-price">€60.00</span>
                                </div>
                                <p className="text-sm text-secondary mb-6 line-clamp-2">60-minute therapeutic massage. Choose between Deep Tissue or Swedish styles.</p>
                                <div className="mt-auto fs-btn-container">
                                    <button className="fs-btn fs-btn-primary">Pay Now</button>
                                    <button className="fs-btn fs-btn-secondary">Schedule</button>
                                </div>
                            </div>
                        </div>

                        {/* Service 3 */}
                        <div className="fs-service-item">
                            <div className="fs-service-img" style={{ backgroundImage: `url(https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=800&auto=format&fit=crop)` }}></div>
                            <div className="fs-service-content">
                                <div className="fs-service-title-row">
                                    <h3 className="fs-service-title">Morning Brew Delivery</h3>
                                    <span className="fs-service-price">€4.50</span>
                                </div>
                                <p className="text-sm text-secondary mb-6 line-clamp-2">Fresh barista coffee delivered to your door. Subscription options available.</p>
                                <div className="mt-auto fs-btn-container">
                                    <button className="fs-btn fs-btn-primary">Add to Bill</button>
                                    <button className="fs-btn fs-btn-secondary">Customize</button>
                                </div>
                            </div>
                        </div>

                        {/* Service 4 */}
                        <div className="fs-service-item">
                            <div className="fs-service-img" style={{ backgroundImage: `url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop)` }}></div>
                            <div className="fs-service-content">
                                <div className="fs-service-title-row">
                                    <h3 className="fs-service-title">Personal Training</h3>
                                    <span className="fs-service-price">€45.00</span>
                                </div>
                                <p className="text-sm text-secondary mb-6 line-clamp-2">1-on-1 fitness session at the community gym with a certified specialist.</p>
                                <div className="mt-auto fs-btn-container">
                                    <button className="fs-btn fs-btn-primary">Pay Now</button>
                                    <button className="fs-btn fs-btn-secondary">Book</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Unlimited Laundry Banner */}
                    <div className="fs-sub-banner">
                        <span className="material-symbols-outlined fs-sub-icon">local_laundry_service</span>
                        <div className="z-10 w-2/3">
                            <h3 className="text-2xl font-bold text-white mb-2">Unlimited Laundry Subscription</h3>
                            <p className="text-[#94a3b8] mb-8 leading-relaxed">
                                Get all your washing and drying done without worrying about single-use tokens. Starting from €40/month.
                            </p>
                            <button className="bg-white text-black font-bold py-3 px-8 rounded-lg hover:bg-gray-200 transition-colors inline-block w-auto">
                                Learn More
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div >
    );
}
