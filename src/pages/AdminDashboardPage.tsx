import React, { useState } from 'react';
import { useQuery, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import './AdminDashboardPage.css';

// ========================
// 1. i18n Simulation
// ========================
type Lang = 'en' | 'ru';
const translations: Record<Lang, Record<string, string>> = {
    en: {
        'dashboard': 'Dashboard',
        'create_booking': 'Create booking',
        'manual_payment': 'Manual payment confirmation',
        'assign_cleaning': 'Assign cleaning',
        'send_message': 'Send message',
        'arrivals_today': 'Arrivals today',
        'departures_today': 'Departures today',
        'units_clean_today': 'Units to clean today',
        'overdue_cleanings': 'Overdue cleanings',
        'occupancy_today': 'Occupancy today',
        'available_units': 'Available units today',
        'overdue_payments': 'Overdue payments',
        'access_issues': 'Access issues (last 24h)',
        'todays_ops': 'Today\'s Operations',
        'housekeeping': 'Housekeeping Board',
        'finance_snap': 'Finance Snapshot',
        'ai_insights': 'AI Insights',
        'open': 'Open',
        'last_updated': 'Last updated:'
    },
    ru: {
        'dashboard': 'Дашборд',
        'create_booking': 'Создать бронирование',
        'manual_payment': 'Подтвердить платеж',
        'assign_cleaning': 'Назначить уборку',
        'send_message': 'Отправить сообщение',
        'arrivals_today': 'Заезды сегодня',
        'departures_today': 'Выезды сегодня',
        'units_clean_today': 'Уборок на сегодня',
        'overdue_cleanings': 'Просроченные уборки',
        'occupancy_today': 'Заполняемость',
        'available_units': 'Свободные юниты',
        'overdue_payments': 'Просроченные платежи',
        'access_issues': 'Сбои доступа (24ч)',
        'todays_ops': 'Операции сегодня',
        'housekeeping': 'Задачи по уборке',
        'finance_snap': 'Финансы',
        'ai_insights': 'ИИ Инсайты',
        'open': 'Открыть',
        'last_updated': 'Обновлено:'
    }
};

const useTranslation = () => {
    const [lang] = useState<Lang>('en'); // In real app, comes from context/localStorage
    const t = (key: string) => translations[lang][key] || key;
    return { t, lang };
};

// ========================
// 2. Types & Data Mock
// ========================
interface DashboardKpis {
    arrivalsToday: number; checkedInToday: number;
    departuresToday: number; checkedOutToday: number;
    cleaningsToday: number; cleaningsDone: number; cleaningsInProgress: number;
    overdueCleanings: number; oldestCleaningDays: number;
    occupancyPct: number; occupiedUnits: number;
    availableUnitsToday: number; availableNext7Avg: number;
    overduePaymentsAmount: number; overduePaymentsCount: number; dueSoonAmount: number;
    accessIssues24h: number; accessSuccessRate24h: number;
    lockHealth: 'Operational' | 'Degraded' | 'Down';
}
interface DashboardAlert { id: string; type: string; severity: 'high' | 'medium' | 'low'; title: string; desc: string; url: string; }

const MOCK_API = {
    fetchSummary: async (): Promise<DashboardKpis> => {
        await new Promise(r => setTimeout(r, 600)); // simulate delay
        return {
            arrivalsToday: 12, checkedInToday: 5,
            departuresToday: 8, checkedOutToday: 8,
            cleaningsToday: 14, cleaningsDone: 6, cleaningsInProgress: 3,
            overdueCleanings: 2, oldestCleaningDays: 3,
            occupancyPct: 88, occupiedUnits: 176,
            availableUnitsToday: 4, availableNext7Avg: 92,
            overduePaymentsAmount: 3200, overduePaymentsCount: 5, dueSoonAmount: 1800,
            accessIssues24h: 3, accessSuccessRate24h: 99.4,
            lockHealth: 'Degraded'
        };
    },
    fetchAlerts: async (): Promise<DashboardAlert[]> => {
        await new Promise(r => setTimeout(r, 400));
        return [
            { id: 'a1', type: 'access', severity: 'high', title: 'Access failed for today\'s arrivals', desc: 'Unit 402 - John Doe failed to open door 3 times.', url: '/admin/access/logs?status=failed&date=today' },
            { id: 'a2', type: 'lock', severity: 'medium', title: 'Lock provider degraded', desc: 'API response times are higher than normal.', url: '/admin/integrations/locks' },
        ];
    },
    fetchBookings: async () => {
        await new Promise(r => setTimeout(r, 500));
        return [
            { id: 'B-101', ref: 'B-101', unitLabel: 'Unit 402', guestName: 'Alice Green', paymentStatus: 'Paid', accessStatus: 'Sent', status: 'Pending', timeWindow: '14:00 - 16:00' },
            { id: 'B-102', ref: 'B-102', unitLabel: 'Unit 305', guestName: 'Bob Smith', paymentStatus: 'Due', accessStatus: 'Pending', status: 'Pending', timeWindow: '15:00 - 18:00' }
        ];
    },
    fetchHousekeeping: async () => {
        await new Promise(r => setTimeout(r, 700));
        return [
            { id: 'T-1', unitLabel: 'Unit 402', floor: 4, status: 'to_do', cleanerName: 'Unassigned', timeWindow: 'Before 14:00' },
            { id: 'T-2', unitLabel: 'Unit 201', floor: 2, status: 'in_progress', cleanerName: 'Maria S.', timeWindow: 'Now' },
            { id: 'T-3', unitLabel: 'Unit 305', floor: 3, status: 'done', cleanerName: 'Elena V.', timeWindow: 'Done 11:30' }
        ];
    },
    fetchFinance: async () => {
        await new Promise(r => setTimeout(r, 300));
        return {
            revenueMtd: 45000, revenueNext30: 52000,
            depositsHeld: 120000, depositsPendingRefund: 4000,
            utilitiesPaid: 15, utilitiesDueSoon: 5, utilitiesOverdue: 2,
            revenueSparkline: [2, 4, 3, 5, 8, 6, 9, 10, 15, 12, 18, 14, 20]
        };
    },
    fetchAi: async () => {
        await new Promise(r => setTimeout(r, 600));
        return {
            topQuestionCategories: [
                { cat: 'WiFi Password', count: 42 },
                { cat: 'Garbage Disposal', count: 15 },
                { cat: 'Heating Control', count: 8 },
            ],
            kbGapsCount: 5,
            churnRiskList: [
                { label: 'Resident #1042', score: 85, reason: '4 open maintenance tickets' },
                { label: 'Resident #883', score: 72, reason: 'Repeated noise complaints' },
            ]
        };
    }
};

// ========================
// Analytics Stub
// ========================
const trackPageView = (page: string) => console.log(`[Analytics] PageView: ${page}`);
const trackEvent = (event: string, meta: any) => console.log(`[Analytics] Event: ${event}`, meta);


// ========================
// Sub-components
// ========================

// 1) AlertBannerStack
const AlertBannerStack = ({ alerts }: { alerts: DashboardAlert[] }) => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [hidden, setHidden] = useState<Set<string>>(new Set());

    const visibleAlerts = alerts.filter(a => !hidden.has(a.id)).slice(0, 5);
    if (!visibleAlerts.length) return null;

    return (
        <div className="ad-alerts-stack">
            {visibleAlerts.map(alert => (
                <div key={alert.id} className={`ad-alert ${alert.severity}`}>
                    <div className="ad-alert-content">
                        <span className="material-symbols-outlined ad-alert-icon">
                            {alert.severity === 'high' ? 'warning' : 'info'}
                        </span>
                        <div className="ad-alert-text">
                            <h4 className="ad-alert-title">{alert.title}</h4>
                            <p className="ad-alert-desc">{alert.desc}</p>
                        </div>
                    </div>
                    <div className="ad-alert-actions">
                        <button className="ad-alert-btn" onClick={() => {
                            trackEvent('alert_open_click', { alertId: alert.id });
                            navigate(alert.url);
                        }}>{t('open')}</button>
                        <button className="material-symbols-outlined" style={{ background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer' }} onClick={() => setHidden(prev => new Set(prev).add(alert.id))}>close</button>
                    </div>
                </div>
            ))}
        </div>
    );
};

// 2) KpiCardGrid
const KpiCardGrid = ({ data, isLoading }: { data?: DashboardKpis, isLoading: boolean }) => {
    const { t } = useTranslation();
    const navigate = useNavigate();

    const handleCardClick = (widget: string, url: string) => {
        trackEvent('dashboard_widget_click', { widget });
        navigate(url);
    };

    if (isLoading || !data) {
        return <div className="ad-kpi-grid">
            {Array.from({ length: 8 }).map((_, i) => <div key={i} className="ad-kpi-card"><div className="ad-skeleton" style={{ height: '40px' }}></div></div>)}
        </div>;
    }

    return (
        <div className="ad-kpi-grid">
            <div className="ad-kpi-card" onClick={() => handleCardClick('arrivals', '/admin/bookings?filter=arrivals_today')}>
                <h4 className="ad-kpi-title">{t('arrivals_today')}</h4>
                <div className="ad-kpi-value">{data.arrivalsToday}</div>
                <p className="ad-kpi-sub">Checked-in: {data.checkedInToday}</p>
            </div>
            <div className="ad-kpi-card" onClick={() => handleCardClick('departures', '/admin/bookings?filter=departures_today')}>
                <h4 className="ad-kpi-title">{t('departures_today')}</h4>
                <div className="ad-kpi-value">{data.departuresToday}</div>
                <p className="ad-kpi-sub">Checked-out: {data.checkedOutToday}</p>
            </div>
            <div className="ad-kpi-card" onClick={() => handleCardClick('cleaning', '/admin/housekeeping/tasks?date=today')}>
                <h4 className="ad-kpi-title">{t('units_clean_today')}</h4>
                <div className="ad-kpi-value">{data.cleaningsToday}</div>
                <p className="ad-kpi-sub">Done: {data.cleaningsDone} / WIP: {data.cleaningsInProgress}</p>
            </div>
            <div className="ad-kpi-card" onClick={() => handleCardClick('overdue_cleaning', '/admin/housekeeping/tasks?status=overdue')}>
                <h4 className="ad-kpi-title">{t('overdue_cleanings')}</h4>
                <div className="ad-kpi-value" style={data.overdueCleanings > 0 ? { color: '#ef4444' } : {}}>{data.overdueCleanings}</div>
                <p className="ad-kpi-sub">Oldest: {data.oldestCleaningDays} days</p>
            </div>

            <div className="ad-kpi-card" onClick={() => handleCardClick('occupancy', '/admin/reports/occupancy?date=today')}>
                <h4 className="ad-kpi-title">{t('occupancy_today')}</h4>
                <div className="ad-kpi-value">{data.occupancyPct}%</div>
                <p className="ad-kpi-sub">Occupied units: {data.occupiedUnits}</p>
            </div>
            <div className="ad-kpi-card" onClick={() => handleCardClick('available', '/admin/inventory/units?filter=available_today')}>
                <h4 className="ad-kpi-title">{t('available_units')}</h4>
                <div className="ad-kpi-value">{data.availableUnitsToday}</div>
                <p className="ad-kpi-sub">Next 7 days avg: {data.availableNext7Avg}%</p>
            </div>
            <div className="ad-kpi-card" onClick={() => handleCardClick('overdue_payments', '/admin/finance/overdue')}>
                <h4 className="ad-kpi-title">{t('overdue_payments')}</h4>
                <div className="ad-kpi-value" style={data.overduePaymentsAmount > 0 ? { color: '#f59e0b' } : {}}>
                    €{data.overduePaymentsAmount}
                    <span style={{ fontSize: '14px', color: '#9ca3af', fontWeight: 600 }}>({data.overduePaymentsCount})</span>
                </div>
                <p className="ad-kpi-sub">Due in 7 days: €{data.dueSoonAmount}</p>
            </div>
            <div className="ad-kpi-card" onClick={() => handleCardClick('access_issues', '/admin/access/logs?range=24h')}>
                {data.lockHealth !== 'Operational' && <div className="ad-kpi-badge">{data.lockHealth.toUpperCase()}</div>}
                <h4 className="ad-kpi-title">{t('access_issues')}</h4>
                <div className="ad-kpi-value" style={data.accessIssues24h > 0 ? { color: '#ef4444' } : {}}>{data.accessIssues24h}</div>
                <p className="ad-kpi-sub">Success rate: {data.accessSuccessRate24h}%</p>
            </div>
        </div>
    );
};

// 3) Left Column A: Today's Operations
const TodayOperationsTabs = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [tab, setTab] = useState('arrivals');
    const { data, isLoading } = useQuery({ queryKey: ['ops', tab], queryFn: MOCK_API.fetchBookings });

    return (
        <div className="ad-card">
            <div className="ad-card-header">
                <h3 className="ad-card-title">
                    <span className="material-symbols-outlined">schedule</span>
                    {t('todays_ops')}
                </h3>
            </div>
            <div className="ad-tabs">
                <button className={`ad-tab ${tab === 'arrivals' ? 'active' : ''}`} onClick={() => setTab('arrivals')}>Arrivals</button>
                <button className={`ad-tab ${tab === 'departures' ? 'active' : ''}`} onClick={() => setTab('departures')}>Departures</button>
                <button className={`ad-tab ${tab === 'access' ? 'active' : ''}`} onClick={() => setTab('access')}>Access Issues</button>
            </div>
            <div className="ad-card-body">
                {isLoading ? <div className="ad-skeleton" style={{ height: '150px' }}></div> : (
                    <table className="ad-table">
                        <thead>
                            <tr>
                                <th>Ref</th>
                                <th>Unit</th>
                                <th>Guest</th>
                                <th>Time</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data?.map(b => (
                                <tr key={b.id} onClick={() => navigate(`/admin/bookings/${b.id}`)}>
                                    <td style={{ fontWeight: 800 }}>{b.ref}</td>
                                    <td>{b.unitLabel}</td>
                                    <td>{b.guestName}</td>
                                    <td>{b.timeWindow}</td>
                                    <td>
                                        <button className="ad-table-action" onClick={e => { e.stopPropagation(); navigate(`/admin/bookings/${b.id}`); }}>Open</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}

// 4) Left Column B: Housekeeping
const HousekeepingMiniBoard = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { data, isLoading } = useQuery({ queryKey: ['housekeeping'], queryFn: MOCK_API.fetchHousekeeping });

    const cols = {
        to_do: data?.filter(t => t.status === 'to_do') || [],
        in_progress: data?.filter(t => t.status === 'in_progress') || [],
        done: data?.filter(t => t.status === 'done') || []
    };

    return (
        <div className="ad-card">
            <div className="ad-card-header">
                <h3 className="ad-card-title">
                    <span className="material-symbols-outlined">cleaning_services</span>
                    {t('housekeeping')}
                </h3>
                <select className="ad-date-select" style={{ padding: '4px 8px' }}>
                    <option>Today</option>
                    <option>Tomorrow</option>
                </select>
            </div>
            <div className="ad-card-body" style={{ overflowX: 'auto' }}>
                {isLoading ? <div className="ad-skeleton" style={{ height: '150px' }}></div> : (
                    <div className="ad-kanban">
                        <div className="ad-kanban-col">
                            <h4 className="ad-kanban-title">To Do <span>{cols.to_do.length}</span></h4>
                            {cols.to_do.map(task => (
                                <div key={task.id} className="ad-kanban-card" onClick={() => navigate(`/admin/housekeeping/tasks/${task.id}`)}>
                                    <h5 className="ad-kcard-title">{task.unitLabel} <span style={{ color: '#6b7280' }}>(Fl {task.floor})</span></h5>
                                    <p className="ad-kcard-sub">{task.timeWindow}</p>
                                    <div className="ad-kcard-assigned">
                                        <div className="ad-kcard-avatar"></div>
                                        {task.cleanerName}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="ad-kanban-col">
                            <h4 className="ad-kanban-title">In Progress <span>{cols.in_progress.length}</span></h4>
                            {cols.in_progress.map(task => (
                                <div key={task.id} className="ad-kanban-card" onClick={() => navigate(`/admin/housekeeping/tasks/${task.id}`)}>
                                    <h5 className="ad-kcard-title">{task.unitLabel}</h5>
                                    <p className="ad-kcard-sub">{task.timeWindow}</p>
                                    <div className="ad-kcard-assigned">
                                        <div className="ad-kcard-avatar" style={{ backgroundColor: '#f59e0b' }}></div>
                                        {task.cleanerName}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="ad-kanban-col">
                            <h4 className="ad-kanban-title">Done <span>{cols.done.length}</span></h4>
                            {cols.done.map(task => (
                                <div key={task.id} className="ad-kanban-card" onClick={() => navigate(`/admin/housekeeping/tasks/${task.id}`)}>
                                    <h5 className="ad-kcard-title">{task.unitLabel}</h5>
                                    <p className="ad-kcard-sub">{task.timeWindow}</p>
                                    <div className="ad-kcard-assigned">
                                        <div className="ad-kcard-avatar" style={{ backgroundColor: '#10b981' }}></div>
                                        {task.cleanerName}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

// 5) Right Column C: Finance Snap
const FinanceSnapshotCard = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { data, isLoading } = useQuery({ queryKey: ['finance'], queryFn: MOCK_API.fetchFinance });

    return (
        <div className="ad-card">
            <div className="ad-card-header">
                <h3 className="ad-card-title">
                    <span className="material-symbols-outlined">payments</span>
                    {t('finance_snap')}
                </h3>
            </div>
            <div className="ad-card-body">
                {isLoading ? <div className="ad-skeleton" style={{ height: '200px' }}></div> : (
                    <>
                        <div className="ad-finance-list">
                            <div className="ad-finance-row">
                                <span className="ad-finance-label">Revenue Collected (MTD)</span>
                                <span className="ad-finance-val">€{data?.revenueMtd.toLocaleString()}</span>
                            </div>
                            <div className="ad-finance-row">
                                <span className="ad-finance-label">Expected (Next 30d)</span>
                                <span className="ad-finance-val">€{data?.revenueNext30.toLocaleString()}</span>
                            </div>
                            <div className="ad-finance-chart">
                                {data?.revenueSparkline.map((val, idx) => (
                                    <div key={idx} className="ad-spark-bar" style={{ height: `${val * 3}px` }}></div>
                                ))}
                            </div>
                            <div className="ad-finance-row">
                                <span className="ad-finance-label">Deposits Held</span>
                                <span className="ad-finance-val">€{data?.depositsHeld.toLocaleString()}</span>
                            </div>
                            <div className="ad-finance-row">
                                <span className="ad-finance-label">Utilities Summary</span>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    <span className="ad-badge success">{data?.utilitiesPaid} Paid</span>
                                    {data?.utilitiesOverdue && data.utilitiesOverdue > 0 &&
                                        <span className="ad-badge danger">{data.utilitiesOverdue} Overdue</span>}
                                </div>
                            </div>
                        </div>
                        <div className="ad-actions-row">
                            <button className="ad-btn-sm" onClick={() => navigate('/admin/finance/overdue')}>Overdue Payments</button>
                            <button className="ad-btn-sm" onClick={() => navigate('/admin/finance/statements')}>Statements</button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

// 6) Right Column D: AI Insights
const AiInsightsCard = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { data, isLoading } = useQuery({ queryKey: ['ai'], queryFn: MOCK_API.fetchAi });

    return (
        <div className="ad-card">
            <div className="ad-card-header">
                <h3 className="ad-card-title">
                    <span className="material-symbols-outlined">auto_awesome</span>
                    {t('ai_insights')}
                </h3>
            </div>
            <div className="ad-card-body">
                {isLoading ? <div className="ad-skeleton" style={{ height: '200px' }}></div> : (
                    <>
                        <div className="ad-ai-block">
                            <h4 className="ad-ai-title">Top Resident Questions (7d)</h4>
                            <ul className="ad-ai-list">
                                {data?.topQuestionCategories.map(cat => (
                                    <li key={cat.cat} className="ad-ai-li">
                                        <span>{cat.cat}</span>
                                        <span>{cat.count}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="ad-ai-block">
                            <h4 className="ad-ai-title">Knowledge Base</h4>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '13px', color: '#ef4444', fontWeight: 600 }}>{data?.kbGapsCount} Low Confidence Answers</span>
                                <button className="ad-btn-sm" onClick={() => navigate('/admin/ai/kb')}>Review KB</button>
                            </div>
                        </div>
                        <div className="ad-ai-block">
                            <h4 className="ad-ai-title">Churn Risk Warnings</h4>
                            <ul className="ad-ai-list">
                                {data?.churnRiskList.map(churn => (
                                    <li key={churn.label} className="ad-ai-li">
                                        <div>
                                            <div style={{ color: '#fff', fontWeight: 700 }}>{churn.label}</div>
                                            <div style={{ fontSize: '11px', color: '#9ca3af' }}>{churn.reason}</div>
                                        </div>
                                        <span style={{ color: '#ef4444' }}>{churn.score}% Risk</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

// ========================
// Error Boundary / Toast
// ========================
const Toast = ({ error, onRetry }: { error: string; onRetry: () => void }) => {
    return (
        <div className="ad-toast">
            <span className="material-symbols-outlined">error</span>
            {error}
            <button className="ad-toast-retry" onClick={onRetry}>Retry</button>
        </div>
    );
};


// ========================
// Main Page Component
// ========================
const AdminDashboardInner = () => {
    const { t } = useTranslation();
    const [now, setNow] = useState(new Date().toLocaleTimeString());

    // Core summary query
    const { data: summary, isLoading: loadingSummary, error: summaryError, refetch: refetchSummary } = useQuery({
        queryKey: ['dashboard-summary'],
        queryFn: MOCK_API.fetchSummary
    });

    const { data: alerts } = useQuery({
        queryKey: ['dashboard-alerts'],
        queryFn: MOCK_API.fetchAlerts
    });

    const handleRefresh = () => {
        refetchSummary();
        setNow(new Date().toLocaleTimeString());
    };

    React.useEffect(() => {
        trackPageView('admin_dashboard');
    }, []);

    return (
        <div className="ad-wrapper">
            {summaryError && <Toast error="Failed to load dashboard summary." onRetry={handleRefresh} />}
            <header className="ad-header">
                <div className="ad-header-left">
                    <a href="/admin" className="ad-logo-link">
                        <span className="material-symbols-outlined text-[24px]">domain</span>
                    </a>
                    <h1 className="ad-title">{t('dashboard')}</h1>
                </div>
                <div className="ad-header-right">
                    <select className="ad-date-select">
                        <option value="today">Today</option>
                        <option value="yesterday">Yesterday</option>
                        <option value="7d">Last 7 Days</option>
                        <option value="30d">Last 30 Days</option>
                    </select>
                    <select className="ad-quick-actions">
                        <option value="">Quick Actions...</option>
                        <option value="booking">{t('create_booking')}</option>
                        <option value="payment">{t('manual_payment')}</option>
                        <option value="cleaning">{t('assign_cleaning')}</option>
                        <option value="message">{t('send_message')}</option>
                    </select>
                </div>
            </header>

            <main className="ad-main">
                <AlertBannerStack alerts={alerts || []} />
                <KpiCardGrid data={summary} isLoading={loadingSummary} />

                <div className="ad-main-grid">
                    <div className="ad-section">
                        <TodayOperationsTabs />
                        <HousekeepingMiniBoard />
                    </div>
                    <div className="ad-section">
                        <FinanceSnapshotCard />
                        <AiInsightsCard />
                    </div>
                </div>

                <div className="ad-footer">
                    <span>{t('last_updated')} {now}</span>
                    <button className="ad-btn-sm" onClick={handleRefresh}>
                        <span className="material-symbols-outlined" style={{ fontSize: '14px', marginRight: '4px', verticalAlign: 'middle' }}>refresh</span>
                        Refresh Data
                    </button>
                </div>
            </main>
        </div>
    );
};

// Root Export wrapped with Provider
const queryClient = new QueryClient();
export default function AdminDashboardPage() {
    return (
        <QueryClientProvider client={queryClient}>
            <AdminDashboardInner />
        </QueryClientProvider>
    );
}
