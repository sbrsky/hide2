

export default function AdminTimeline() {
    return (
        <main className="admin-main">
            <header className="admin-header">
                <div>
                    <h2>Reservation Timeline</h2>
                    <p>Overview of unit occupancy and bookings for Jan 2024</p>
                </div>
                <div className="admin-actions">
                    <button className="btn-icon">
                        <span className="material-symbols-outlined">notifications</span>
                        <span className="badge"></span>
                    </button>
                    <button className="btn-new">
                        <span className="material-symbols-outlined">add</span>
                        New Booking
                    </button>
                </div>
            </header>

            <div className="admin-toolbar border-b border-border">
                <div className="toolbar-filters">
                    <button className="filter-btn">
                        Floor: All <span className="material-symbols-outlined">expand_more</span>
                    </button>
                    <button className="filter-btn">
                        Status: Active <span className="material-symbols-outlined">expand_more</span>
                    </button>
                    <div style={{ width: '1px', backgroundColor: 'var(--color-border)', margin: '0 4px' }}></div>
                    <div className="view-toggle">
                        <button className="view-btn active">Month</button>
                        <button className="view-btn">Week</button>
                        <button className="view-btn">Day</button>
                    </div>
                    <button className="filter-btn" style={{ marginLeft: 'auto' }}>
                        <span className="material-symbols-outlined">calendar_today</span>
                        Jan 2024
                        <span className="material-symbols-outlined">expand_more</span>
                    </button>
                </div>

                <div className="legend">
                    <div className="legend-item"><div className="dot paid"></div> Paid</div>
                    <div className="legend-item"><div className="dot pending"></div> Pending</div>
                    <div className="legend-item"><div className="dot maintenance"></div> Maintenance</div>
                </div>
            </div>

            <div className="gantt-container">
                <div className="gantt-header">
                    <div className="gantt-y-axis">Unit</div>
                    <div className="gantt-x-axis">
                        {[...Array(15)].map((_, i) => {
                            const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
                            const dayName = days[i % 7];
                            const date = (i + 1).toString().padStart(2, '0');
                            const isWeekend = dayName === 'Sat' || dayName === 'Sun';
                            const isToday = date === '02';
                            return (
                                <div key={i} className={`gantt-day ${isWeekend ? 'weekend' : ''} ${isToday ? 'today' : ''}`}>
                                    <span className="day-name">{dayName}</span>
                                    <span className="day-num">{date}</span>
                                </div>
                            )
                        })}
                    </div>
                </div>

                <div className="gantt-body">
                    {/* Floor 1 */}
                    <div className="floor-label">
                        <span>Floor 1</span>
                        <span>4 Units</span>
                    </div>

                    {/* Unit 101 */}
                    <div className="gantt-row">
                        <div className="row-label">
                            <div className="dot paid"></div>
                            <div className="row-label-info">
                                <p>Unit 101</p>
                                <p>Standard Single</p>
                            </div>
                        </div>
                        <div className="row-timeline">
                            <div className="grid-lines">
                                {[...Array(15)].map((_, i) => {
                                    const isWeekend = (i % 7) === 5 || (i % 7) === 6;
                                    return <div key={i} className={`grid-line ${isWeekend ? 'weekend' : ''} ${i === 1 ? 'today' : ''}`}></div>
                                })}
                            </div>
                            <div className="timeline-bar bar-paid" style={{ left: '5%', right: '70%' }}>
                                <div className="content">
                                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzG92OjuSnV75x1NZXTIcjPZibV0XdKAduy0nK2eKeMvozpwU50VCLF0MOMPHdqcnPOrxQuX7AD8vFzA1iOZ5k_yhjl5kbxFkQzMO6vTazQNCMgUnlYjheCbRIADfr-QkFLDAGHw9w2w2lB1TOWYumo-BR5ZA1YNULE1JV0vSpSQ1NKM1MoP1OmaKIcXwX-vVDQT8JjcTrXyZfVECIrH9K3UpjBcUhDRQO2uBLdESMAQcXpdlRGVWXszsbvVR-lu3otfM4TinQPLg2" className="timeline-avatar" alt="Avatar" />
                                    <span className="timeline-name" style={{ color: '#000' }}>John Doe</span>
                                </div>
                                <div className="tooltip">
                                    <div className="tooltip-row">
                                        <span className="tooltip-label">Resident</span>
                                        <span className="tooltip-value">John Doe</span>
                                    </div>
                                    <div className="tooltip-row">
                                        <span className="tooltip-label">Check-in</span>
                                        <span className="tooltip-value">Jan 01</span>
                                    </div>
                                    <div className="tooltip-row">
                                        <span className="tooltip-label">Check-out</span>
                                        <span className="tooltip-value">Jan 05</span>
                                    </div>
                                    <div className="tooltip-row border-top">
                                        <span className="tooltip-label">Status</span>
                                        <span className="tooltip-tag">Paid</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Unit 102 */}
                    <div className="gantt-row">
                        <div className="row-label">
                            <div className="dot pending"></div>
                            <div className="row-label-info">
                                <p>Unit 102</p>
                                <p>Standard Double</p>
                            </div>
                        </div>
                        <div className="row-timeline">
                            <div className="grid-lines">
                                {[...Array(15)].map((_, i) => {
                                    const isWeekend = (i % 7) === 5 || (i % 7) === 6;
                                    return <div key={i} className={`grid-line ${isWeekend ? 'weekend' : ''} ${i === 1 ? 'today' : ''}`}></div>
                                })}
                            </div>
                            <div className="timeline-bar bar-pending" style={{ left: '20%', right: '30%' }}>
                                <div className="content">
                                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6CYoiA2T2f8VYO8pxWcc-jiPdiP6y8eQzy_62T0CykOyvtDuMR1LeJCkKnYTU4AWd2wpszaVDWp9Ro03qbdxmwb6qIR4mB0T5S441PIz6gsLcwQd8uNdEdHHuLoeajIrICUYdy9RGEv7edGWnm1FKYlur_tLSzcJrfzqC5T7Zrk-5EQE5WbFjeVc_wBUD425AYJNJbmFIBa7M0ULf9ADsD7lsQvutQZeH4MmkfcUsXlnT3owNYXrupE-mWmeZEh70rDEiOlME5g4D" className="timeline-avatar" alt="Avatar" />
                                    <span className="timeline-name">Sarah Smith</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Unit 103 */}
                    <div className="gantt-row">
                        <div className="row-label">
                            <div className="dot maintenance" style={{ backgroundColor: '#f59e0b' }}></div>
                            <div className="row-label-info">
                                <p>Unit 103</p>
                                <p>Premium Suite</p>
                            </div>
                        </div>
                        <div className="row-timeline">
                            <div className="grid-lines">
                                {[...Array(15)].map((_, i) => {
                                    const isWeekend = (i % 7) === 5 || (i % 7) === 6;
                                    return <div key={i} className={`grid-line ${isWeekend ? 'weekend' : ''} ${i === 1 ? 'today' : ''}`}></div>
                                })}
                            </div>
                            <div className="timeline-bar bar-maintenance" style={{ left: '10%', right: '75%' }}>
                                <span className="material-symbols-outlined" style={{ color: '#fff', fontSize: '18px' }}>build</span>
                            </div>
                        </div>
                    </div>

                    {/* Unit 104 */}
                    <div className="gantt-row">
                        <div className="row-label">
                            <div className="dot" style={{ backgroundColor: '#4b5563' }}></div>
                            <div className="row-label-info">
                                <p>Unit 104</p>
                                <p>Standard Single</p>
                            </div>
                        </div>
                        <div className="row-timeline">
                            <div className="grid-lines">
                                {[...Array(15)].map((_, i) => {
                                    const isWeekend = (i % 7) === 5 || (i % 7) === 6;
                                    return <div key={i} className={`grid-line ${isWeekend ? 'weekend' : ''} ${i === 1 ? 'today' : ''}`}></div>
                                })}
                            </div>
                            <div className="timeline-bar bar-paid" style={{ left: '50%', right: '10%' }}>
                                <div className="content">
                                    <div className="timeline-avatar-text" style={{ backgroundColor: '#a855f7' }}>AL</div>
                                    <span className="timeline-name" style={{ color: '#000' }}>Ana Lee</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Floor 2 */}
                    <div className="floor-label" style={{ marginTop: '16px', borderTop: '1px solid var(--color-border)' }}>
                        <span>Floor 2</span>
                        <span>3 Units</span>
                    </div>

                    {/* Unit 201 */}
                    <div className="gantt-row">
                        <div className="row-label">
                            <div className="dot paid"></div>
                            <div className="row-label-info">
                                <p>Unit 201</p>
                                <p>Deluxe Suite</p>
                            </div>
                        </div>
                        <div className="row-timeline">
                            <div className="grid-lines">
                                {[...Array(15)].map((_, i) => {
                                    const isWeekend = (i % 7) === 5 || (i % 7) === 6;
                                    return <div key={i} className={`grid-line ${isWeekend ? 'weekend' : ''} ${i === 1 ? 'today' : ''}`}></div>
                                })}
                            </div>
                            <div className="timeline-bar bar-paid" style={{ left: '0%', right: '0%' }}>
                                <div className="content">
                                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDg7GwbvTcVDg2r2MEQeRaQScEqSd131RCmzDV5O1F7HnEXBHavEcAEVVgHz8NsdV69YLYl_rrfwPS5dDM9ERprsoNWAYvGa_IODYaTtDhvhKXbZApdHGZ4xuOO6ISD8pyabr5FOwJQlFC31hrRVsXy9GKo5OdYltghGX135vfiG4IryMCo_G2AOR1qQyVxnN0enCNBixTzGrXNi6_bhA73GYrGGAMPp7ChD_6ZB5Ao2q_nMsMxlkMj7QI5EX6r4aBRAfXOJCdBBJ1I" className="timeline-avatar" alt="Avatar" />
                                    <span className="timeline-name" style={{ color: '#000' }}>Mike Ross</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Unit 202 */}
                    <div className="gantt-row">
                        <div className="row-label">
                            <div className="dot" style={{ backgroundColor: '#4b5563' }}></div>
                            <div className="row-label-info">
                                <p>Unit 202</p>
                                <p>Deluxe Suite</p>
                            </div>
                        </div>
                        <div className="row-timeline">
                            <div className="grid-lines">
                                {[...Array(15)].map((_, i) => {
                                    const isWeekend = (i % 7) === 5 || (i % 7) === 6;
                                    return <div key={i} className={`grid-line ${isWeekend ? 'weekend' : ''} ${i === 1 ? 'today' : ''}`}></div>
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Unit 203 */}
                    <div className="gantt-row">
                        <div className="row-label">
                            <div className="dot paid"></div>
                            <div className="row-label-info">
                                <p>Unit 203</p>
                                <p>Deluxe Suite</p>
                            </div>
                        </div>
                        <div className="row-timeline">
                            <div className="grid-lines">
                                {[...Array(15)].map((_, i) => {
                                    const isWeekend = (i % 7) === 5 || (i % 7) === 6;
                                    return <div key={i} className={`grid-line ${isWeekend ? 'weekend' : ''} ${i === 1 ? 'today' : ''}`}></div>
                                })}
                            </div>
                            <div className="timeline-bar bar-paid" style={{ left: '30%', right: '30%' }}>
                                <div className="content">
                                    <div className="timeline-avatar-text" style={{ backgroundColor: '#0f766e' }}>JD</div>
                                    <span className="timeline-name" style={{ color: '#000' }}>Jane Doe</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="gantt-footer">
                    <div className="footer-stats">
                        <span>Total Units: <span>50</span></span>
                        <span>Occupied: <span>35</span></span>
                        <span>Available: <span>10</span></span>
                        <span>Maintenance: <span>5</span></span>
                    </div>
                    <div>Last updated: Just now</div>
                </div>
            </div>
        </main>
    );
}
