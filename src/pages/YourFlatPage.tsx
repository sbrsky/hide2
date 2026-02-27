import './YourFlatPage.css';

export default function YourFlatPage() {
    return (
        <div className="section container max-w-6xl yf-wrapper" style={{ paddingTop: '40px' }}>
            {/* Header Area */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                <div>
                    <h1 className="text-3xl font-bold mb-2">Resident Dashboard</h1>
                    <p className="text-secondary text-sm">Welcome back, Alex. Your membership is active and up to date.</p>
                </div>
                <div className="flex bg-surface border border-border rounded-xl p-2 items-center gap-4 cursor-pointer hover:border-primary transition-colors">
                    <div className="flex items-center gap-2 px-2">
                        <span className="material-symbols-outlined text-primary">local_cafe</span>
                        <div>
                            <p className="text-[10px] text-primary uppercase font-bold leading-none mb-1">Coffee Credits</p>
                            <p className="font-bold leading-none">12.50 <span className="text-xs font-normal text-secondary">Credits</span></p>
                        </div>
                    </div>
                    <button className="w-10 h-10 bg-primary text-white rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                        <span className="material-symbols-outlined">add</span>
                    </button>
                </div>
            </div>

            <div className="yf-grid">

                {/* Left Column */}
                <div className="flex flex-col">
                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary" style={{ fontSize: '20px' }}>account_balance_wallet</span>
                        Payment Status
                    </h2>

                    <div className="yf-payment-grid">
                        {/* Current Rent Box */}
                        <div className="yf-blue-box" style={{ minHeight: '220px' }}>
                            <div className="flex justify-between items-center mb-6">
                                <span className="text-xs font-bold opacity-90 uppercase tracking-wider text-white">Current Rent</span>
                                <span className="yf-badge yf-badge-blue">Due in 5 days</span>
                            </div>
                            <div>
                                <h3 className="text-4xl font-bold text-white mb-2">€2,450.00</h3>
                                <p className="text-xs opacity-80 text-white mb-6">October 1st, 2023 Payment</p>
                                <button className="w-full bg-white text-primary font-bold py-3 rounded-xl hover:bg-gray-100 transition-colors">
                                    Pay Now
                                </button>
                            </div>
                        </div>

                        {/* Unpaid Utilities Box */}
                        <div className="yf-dark-box hover:border-primary hover:shadow-lg transition-all cursor-pointer" onClick={() => window.location.href = '/services'}>
                            <h3 className="text-[11px] font-bold text-secondary uppercase tracking-wider mb-4">Unpaid Utilities</h3>
                            <div className="flex flex-col">
                                <div className="yf-utility-item">
                                    <div className="flex gap-3 items-center">
                                        <div className="w-10 h-10 rounded-full bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0">
                                            <span className="material-symbols-outlined text-[20px]">bolt</span>
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm mb-0.5 text-white">Electricity</p>
                                            <p className="text-[11px] text-secondary">Usage: 340 kWh</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-sm mb-1 text-white">€45.20</p>
                                        <span className="yf-badge yf-badge-orange">Pending</span>
                                    </div>
                                </div>
                                <div className="yf-utility-item">
                                    <div className="flex gap-3 items-center">
                                        <div className="w-10 h-10 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0">
                                            <span className="material-symbols-outlined text-[20px]">water_drop</span>
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm mb-0.5 text-white">Water</p>
                                            <p className="text-[11px] text-secondary">Fixed rate</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-sm mb-1 text-white">€15.00</p>
                                        <span className="yf-badge yf-badge-green">Auto-Pay</span>
                                    </div>
                                </div>
                                <div className="yf-utility-item">
                                    <div className="flex gap-3 items-center">
                                        <div className="w-10 h-10 rounded-full bg-purple-500/10 text-purple-500 flex items-center justify-center shrink-0">
                                            <span className="material-symbols-outlined text-[20px]">wifi</span>
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm mb-0.5 text-white">High-Speed Fiber</p>
                                            <p className="text-[11px] text-secondary">1Gbps Premium</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-sm mb-1 text-white">€25.00</p>
                                        <span className="yf-badge yf-badge-gray">Included</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Services & Amenities */}
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-lg font-bold flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary" style={{ fontSize: '20px' }}>eco</span>
                            Services & Amenities
                        </h2>
                        <a href="#" className="text-primary text-sm font-semibold hover:underline">View All</a>
                    </div>

                    <div className="yf-service-grid">
                        <div className="yf-service-card" onClick={() => window.location.href = '/services'}>
                            <div className="w-12 h-12 rounded-full bg-surface-hover flex items-center justify-center border border-border">
                                <span className="material-symbols-outlined text-white">cleaning_services</span>
                            </div>
                            <span className="text-xs font-bold text-white">Housekeeping</span>
                        </div>
                        <div className="yf-service-card" onClick={() => window.location.href = '/services'}>
                            <div className="w-12 h-12 rounded-full bg-surface-hover flex items-center justify-center border border-border">
                                <span className="material-symbols-outlined text-white">movie</span>
                            </div>
                            <span className="text-xs font-bold text-white">Cinema Room</span>
                        </div>
                        <div className="yf-service-card" onClick={() => window.location.href = '/services'}>
                            <div className="w-12 h-12 rounded-full bg-surface-hover flex items-center justify-center border border-border">
                                <span className="material-symbols-outlined text-white">laptop_mac</span>
                            </div>
                            <span className="text-xs font-bold text-white">Coworking</span>
                        </div>
                        <div className="yf-service-card" onClick={() => window.location.href = '/services'}>
                            <div className="w-12 h-12 rounded-full bg-surface-hover flex items-center justify-center border border-border">
                                <span className="material-symbols-outlined text-white">fitness_center</span>
                            </div>
                            <span className="text-xs font-bold text-white">Gym Access</span>
                        </div>
                        <div className="yf-service-card" onClick={() => window.location.href = '/services'}>
                            <div className="w-12 h-12 rounded-full bg-surface-hover flex items-center justify-center border border-border">
                                <span className="material-symbols-outlined text-white">spa</span>
                            </div>
                            <span className="text-xs font-bold text-white">Massage</span>
                        </div>
                    </div>

                    {/* Neighborhood Highlights */}
                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2 mt-2">
                        <span className="material-symbols-outlined text-primary" style={{ fontSize: '20px' }}>explore</span>
                        Neighborhood Highlights
                    </h2>
                    <div className="yf-dark-box p-0 overflow-hidden relative" style={{ height: '240px' }}>
                        <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1200&auto=format&fit=crop" alt="Neighborhood Map" className="w-full h-full object-cover opacity-30 grayscale" />

                        <div className="absolute inset-0 bg-gradient-to-t from-bg to-transparent pointer-events-none"></div>

                        {/* Map Pins */}
                        <div className="absolute top-[40%] left-[30%]">
                            <div className="w-8 h-8 rounded-[8px] rounded-br-[2px] bg-primary flex items-center justify-center text-white shadow-[0_0_15px_rgba(25,127,230,0.5)] cursor-pointer hover:scale-110 transition-transform rotate-45 origin-bottom-right translate-x-[-50%] translate-y-[-50%]">
                                <span className="material-symbols-outlined text-[14px] -rotate-45">home</span>
                            </div>
                        </div>
                        <div className="absolute top-[60%] left-[55%]">
                            <div className="flex items-center gap-2 bg-[#111921] border border-border rounded-full p-1 pr-3 shadow-lg cursor-pointer hover:border-primary transition-colors">
                                <div className="w-6 h-6 rounded-full bg-red-500 flex items-center justify-center text-white">
                                    <span className="material-symbols-outlined text-[12px]">restaurant</span>
                                </div>
                                <span className="text-[10px] font-bold text-white">Joe's Bistro</span>
                            </div>
                        </div>

                        {/* Overlay Card */}
                        <div className="absolute bottom-4 left-4 right-4 bg-surface/60 backdrop-blur-md border border-border rounded-2xl p-4 flex justify-between items-center">
                            <div>
                                <h4 className="font-bold text-xs text-white">5 New Hotspots Discovered</h4>
                                <p className="text-[10px] text-secondary mt-1">Curated by your Community Manager</p>
                            </div>
                            <button className="bg-white text-black font-bold text-xs px-4 py-2 rounded-xl hover:bg-gray-200 transition-colors">
                                Explore
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div className="flex flex-col gap-6">
                    {/* Community Manager */}
                    <div className="yf-dark-box">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-[52px] h-[52px] rounded-full border-2 border-primary bg-primary/20 p-[2px]">
                                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDg7GwbvTcVDg2r2MEQeRaQScEqSd131RCmzDV5O1F7HnEXBHavEcAEVVgHz8NsdV69YLYl_rrfwPS5dDM9ERprsoNWAYvGa_IODYaTtDhvhKXbZApdHGZ4xuOO6ISD8pyabr5FOwJQlFC31hrRVsXy9GKo5OdYltghGX135vfiG4IryMCo_G2AOR1qQyVxnN0enCNBixTzGrXNi6_bhA73GYrGGAMPp7ChD_6ZB5Ao2q_nMsMxlkMj7QI5EX6r4aBRAfXOJCdBBJ1I" alt="Manager" className="w-full h-full rounded-full object-cover" />
                            </div>
                            <div>
                                <p className="text-[9px] text-primary uppercase font-bold tracking-wider mb-1">Community Manager</p>
                                <h3 className="font-bold text-[17px] text-white leading-tight">Sarah Jenkins</h3>
                            </div>
                        </div>
                        <p className="text-[13px] leading-relaxed text-secondary italic mb-6">
                            "Hey Alex! Don't miss tonight's rooftop yoga session at 6 PM. See you there!"
                        </p>
                        <button className="w-full border border-border bg-[#18212a] text-primary font-bold text-sm py-2.5 rounded-xl flex items-center justify-center gap-2 hover:bg-surface transition-colors">
                            <span className="material-symbols-outlined text-[16px]">chat</span>
                            Message Sarah
                        </button>
                    </div>

                    {/* This Week Events */}
                    <div className="yf-dark-box flex-1 flex flex-col">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold flex items-center gap-2 text-white">
                                <span className="material-symbols-outlined text-primary" style={{ fontSize: '20px' }}>calendar_today</span>
                                This Week
                            </h3>
                            <span className="bg-[#18212a] text-secondary text-[9px] font-bold px-2 py-1 rounded border border-border uppercase tracking-wide">3 Events</span>
                        </div>

                        <div className="yf-timeline">
                            {/* Event 1 */}
                            <div className="yf-timeline-item">
                                <div className="yf-timeline-dot active"></div>
                                <p className="text-[9px] text-primary font-bold uppercase tracking-wider mb-1.5">Today • 6:30 PM</p>
                                <h4 className="font-bold text-[15px] text-white mb-1">Rooftop Sunset Yoga</h4>
                                <p className="text-[11px] text-secondary flex items-center gap-1 mb-2">
                                    <span className="material-symbols-outlined text-[13px]">location_on</span>
                                    Sky Lounge
                                </p>
                                <div className="flex items-center gap-2 mt-3">
                                    <div className="flex -space-x-2">
                                        <div className="w-5 h-5 rounded-full bg-blue-500 border-2 border-surface"></div>
                                        <div className="w-5 h-5 rounded-full bg-green-500 border-2 border-surface"></div>
                                        <div className="w-5 h-5 rounded-full bg-orange-500 border-2 border-surface"></div>
                                    </div>
                                    <span className="text-[10px] font-bold text-white">+12</span>
                                </div>
                            </div>

                            {/* Event 2 */}
                            <div className="yf-timeline-item">
                                <div className="yf-timeline-dot"></div>
                                <p className="text-[9px] text-secondary font-bold uppercase tracking-wider mb-1.5">Wed, Oct 4 • 8:00 PM</p>
                                <h4 className="font-bold text-[15px] text-white mb-1">Classic Movie Night</h4>
                                <p className="text-[11px] text-secondary flex items-center gap-1">
                                    <span className="material-symbols-outlined text-[13px]">location_on</span>
                                    Private Cinema
                                </p>
                            </div>

                            {/* Event 3 */}
                            <div className="yf-timeline-item mb-0">
                                <div className="yf-timeline-dot"></div>
                                <p className="text-[9px] text-secondary font-bold uppercase tracking-wider mb-1.5">Fri, Oct 6 • 7:00 PM</p>
                                <h4 className="font-bold text-[15px] text-white mb-1">Mixology Workshop</h4>
                                <p className="text-[11px] text-secondary flex items-center gap-1 mb-2.5">
                                    <span className="material-symbols-outlined text-[13px]">location_on</span>
                                    Community Bar
                                </p>
                                <span className="text-[9px] bg-primary/10 text-primary font-bold px-2 py-0.5 rounded uppercase tracking-wider">Limited Spots</span>
                            </div>
                        </div>

                        <div className="mt-auto pt-6">
                            <button className="w-full bg-[#18212a] hover:bg-surface border border-border text-[#cbd5e1] text-[13px] font-semibold py-3 rounded-xl transition-colors">
                                View Community Calendar
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
