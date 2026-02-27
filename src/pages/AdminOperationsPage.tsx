import { useState } from 'react';
import './AdminOperationsPage.css';

interface Staff {
    id: string;
    name: string;
    role: string;
    status: 'available' | 'busy';
    avatar: string;
    taskDesc?: string;
    statusColor: string;
}

interface Task {
    id: string;
    unit: string;
    title: string;
    desc: string;
    status: 'todo' | 'in_progress' | 'completed';
    tags: { text: string; type: 'warning' | 'danger' | 'info' | 'success' }[];
    assignee?: Staff;
    time?: string;
}

const mockStaff: Staff[] = [
    { id: 's1', name: 'Sarah M.', role: 'Head of Housekeeping', status: 'available', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&auto=format&fit=crop', statusColor: '#10b981' },
    { id: 's2', name: 'John D.', role: 'Maintenance Tech', status: 'available', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop', statusColor: '#10b981' },
    { id: 's3', name: 'Mike R.', role: 'Plumber • Unit 402', status: 'busy', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop', taskDesc: 'Plumber • Unit 402', statusColor: '#f59e0b' },
];

const mockTasks: Task[] = [
    {
        id: 't1',
        unit: 'Unit 304',
        title: 'Standard Checkout',
        desc: 'Tenant left at 10:00 AM. Check fridge and balcony.',
        status: 'todo',
        tags: [{ text: 'Deep Clean', type: 'warning' }]
    },
    {
        id: 't2',
        unit: 'Unit 102',
        title: 'Mid-Stay Clean',
        desc: 'Focus on bathroom and linen change.',
        status: 'todo',
        tags: [{ text: 'Express', type: 'info' }],
        assignee: { id: 's4', name: 'Maria G.', role: '', status: 'busy', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=150&auto=format&fit=crop', statusColor: '#10b981' }
    },
    {
        id: 't3',
        unit: 'Unit 505',
        title: 'Leaky Faucet Repair',
        desc: 'Kitchen sink leaking profusely.',
        status: 'in_progress',
        tags: [{ text: 'Urgent', type: 'danger' }],
        assignee: mockStaff[2],
        time: '45m'
    },
    {
        id: 't4',
        unit: 'Unit 208',
        title: 'New Tenant Prep',
        desc: 'Full sanitize. Restock welcome kit.',
        status: 'in_progress',
        tags: [{ text: 'Deep Clean', type: 'warning' }],
        assignee: { id: 's5', name: 'Elena S.', role: '', status: 'busy', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=150&auto=format&fit=crop', statusColor: '#10b981' },
        time: '2h 10m'
    },
    {
        id: 't5',
        unit: 'Unit 101',
        title: 'Broken AC Controller',
        desc: 'Replaced batteries and reset unit.',
        status: 'completed',
        tags: [],
        assignee: mockStaff[1],
        time: '2 hrs ago'
    },
    {
        id: 't6',
        unit: 'Unit 405',
        title: 'Standard Checkout',
        desc: 'Routine cleaning completed.',
        status: 'completed',
        tags: [],
        assignee: mockStaff[0],
        time: '3 hrs ago'
    },
];


export default function AdminOperationsPage() {
    const [view, setView] = useState<'housekeeping' | 'maintenance'>('housekeeping');

    const availableStaff = mockStaff.filter(s => s.status === 'available');
    const busyStaff = mockStaff.filter(s => s.status === 'busy');

    const todoTasks = mockTasks.filter(t => t.status === 'todo');
    const inProgressTasks = mockTasks.filter(t => t.status === 'in_progress');
    const completedTasks = mockTasks.filter(t => t.status === 'completed');

    return (
        <div className="ops-wrapper">

            {/* Left Sidebar */}
            <aside className="ops-sidebar">
                <div className="ops-sidebar-header">
                    <h2 className="ops-sidebar-title">Staff Availability</h2>
                    <p className="ops-sidebar-subtitle">Drag to assign tasks</p>
                </div>

                <div className="ops-staff-list">
                    <div className="ops-staff-section">
                        <h3 className="ops-staff-section-title available">
                            <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>check_circle</span>
                            Available Now
                        </h3>
                        {availableStaff.map(staff => (
                            <div key={staff.id} className="ops-staff-item">
                                <div className="ops-staff-avatar-wrap">
                                    <img src={staff.avatar} alt={staff.name} className="ops-staff-avatar" />
                                    <div className="ops-staff-status-dot" style={{ backgroundColor: staff.statusColor }}></div>
                                </div>
                                <div className="ops-staff-info">
                                    <h4 className="ops-staff-name">{staff.name}</h4>
                                    <p className="ops-staff-role">{staff.role}</p>
                                </div>
                                <span className="material-symbols-outlined ops-staff-chat">chat</span>
                            </div>
                        ))}
                    </div>

                    <div className="ops-staff-section">
                        <h3 className="ops-staff-section-title busy">
                            <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>schedule</span>
                            Busy / On Task
                        </h3>
                        {busyStaff.map(staff => (
                            <div key={staff.id} className="ops-staff-item">
                                <div className="ops-staff-avatar-wrap">
                                    <img src={staff.avatar} alt={staff.name} className="ops-staff-avatar" style={{ opacity: 0.6 }} />
                                    <div className="ops-staff-status-dot" style={{ backgroundColor: staff.statusColor }}></div>
                                </div>
                                <div className="ops-staff-info">
                                    <h4 className="ops-staff-name">{staff.name}</h4>
                                    <p className="ops-staff-role">{staff.taskDesc || staff.role}</p>
                                </div>
                                <span className="material-symbols-outlined ops-staff-chat">chat</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="ops-sidebar-footer">
                    <button className="ops-btn-full-schedule">
                        <span className="material-symbols-outlined">calendar_month</span>
                        View Full Schedule
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="ops-main">
                <header className="ops-header">
                    <div className="ops-header-left">
                        <h1 className="ops-page-title">Operations Board</h1>
                        <p className="ops-page-subtitle">Manage daily housekeeping schedules and technical tickets.</p>
                    </div>
                    <div className="ops-header-right">
                        <div className="ops-segmented-control">
                            <button
                                className={`ops-segment-btn ${view === 'housekeeping' ? 'active' : ''}`}
                                onClick={() => setView('housekeeping')}
                            >
                                Housekeeping
                            </button>
                            <button
                                className={`ops-segment-btn ${view === 'maintenance' ? 'active' : ''}`}
                                onClick={() => setView('maintenance')}
                            >
                                Maintenance
                            </button>
                        </div>
                    </div>
                </header>

                <div className="ops-stats-row">
                    <div className="ops-stat-card">
                        <div className="ops-stat-info">
                            <span className="ops-stat-label">Pending Clean</span>
                            <span className="ops-stat-val">12</span>
                        </div>
                        <div className="ops-stat-icon-wrap bg-blue">
                            <span className="material-symbols-outlined">cleaning_services</span>
                        </div>
                    </div>
                    <div className="ops-stat-card">
                        <div className="ops-stat-info">
                            <span className="ops-stat-label">Open Tickets</span>
                            <span className="ops-stat-val">5</span>
                        </div>
                        <div className="ops-stat-icon-wrap bg-orange">
                            <span className="material-symbols-outlined">handyman</span>
                        </div>
                    </div>
                    <div className="ops-stat-card">
                        <div className="ops-stat-info">
                            <span className="ops-stat-label">Staff Active</span>
                            <span className="ops-stat-val">8 <span>/ 10</span></span>
                        </div>
                        <div className="ops-stat-icon-wrap bg-green">
                            <span className="material-symbols-outlined">group</span>
                        </div>
                    </div>
                    <div>
                        <button className="ops-btn-new-ticket">
                            <span className="material-symbols-outlined">add</span>
                            New Ticket
                        </button>
                    </div>
                </div>

                <div className="ops-kanban-board">
                    {/* TO DO Column */}
                    <div className="ops-kanban-column">
                        <div className="ops-kanban-col-header">
                            <div className="ops-kanban-col-title">
                                <span className="ops-col-count">5</span>
                                TO DO <span style={{ color: '#9ca3af', fontWeight: 600, fontSize: '11px', textTransform: 'none' }}>(Post-Checkout)</span>
                            </div>
                            <span className="material-symbols-outlined" style={{ color: '#9ca3af', cursor: 'pointer' }}>more_horiz</span>
                        </div>
                        <div className="ops-kanban-cards">
                            {todoTasks.map(task => (
                                <TaskCard key={task.id} task={task} />
                            ))}
                        </div>
                    </div>

                    {/* IN PROGRESS Column */}
                    <div className="ops-kanban-column">
                        <div className="ops-kanban-col-header">
                            <div className="ops-kanban-col-title">
                                <span className="ops-col-count blue">3</span>
                                IN PROGRESS
                            </div>
                            <span className="material-symbols-outlined" style={{ color: '#9ca3af', cursor: 'pointer' }}>more_horiz</span>
                        </div>
                        <div className="ops-kanban-cards">
                            {inProgressTasks.map(task => (
                                <TaskCard key={task.id} task={task} active={true} />
                            ))}
                        </div>
                    </div>

                    {/* COMPLETED Column */}
                    <div className="ops-kanban-column">
                        <div className="ops-kanban-col-header">
                            <div className="ops-kanban-col-title">
                                <span className="ops-col-count green">12</span>
                                COMPLETED
                            </div>
                        </div>
                        <div className="ops-kanban-cards">
                            {completedTasks.map(task => (
                                <TaskCard key={task.id} task={task} done={true} />
                            ))}
                        </div>
                    </div>
                </div>

            </main>
        </div>
    );
}

// Subcomponent for Kanban Cards
const TaskCard = ({ task, active = false, done = false }: { task: Task, active?: boolean, done?: boolean }) => {
    return (
        <div className={`ops-task-card ${active ? 'active' : ''}`}>
            <div className="ops-task-header">
                <span className="ops-task-unit">{task.unit}</span>
                {done ? (
                    <span className="material-symbols-outlined" style={{ color: '#10b981', fontSize: '18px' }}>check_circle</span>
                ) : (
                    <div className="ops-task-tags">
                        {task.tags.map(tag => (
                            <span key={tag.text} className={`ops-task-tag ${tag.type}`}>{tag.text}</span>
                        ))}
                    </div>
                )}
            </div>

            <h4 className="ops-task-title">{task.title}</h4>
            <p className="ops-task-desc">{task.desc}</p>

            <div className="ops-task-footer">
                {task.assignee ? (
                    <div className="ops-task-assignee">
                        <div className="ops-staff-avatar-wrap" style={{ width: '24px', height: '24px' }}>
                            <img src={task.assignee.avatar} alt={task.assignee.name} className="ops-staff-avatar" />
                            <div className="ops-staff-status-dot" style={{ backgroundColor: task.assignee.statusColor, width: '8px', height: '8px', borderWidth: '1px' }}></div>
                        </div>
                        <span style={{ fontSize: '12px', color: '#d1d5db', fontWeight: 600 }}>{task.assignee.name}</span>
                    </div>
                ) : (
                    <div className="ops-task-unassigned">
                        <span className="material-symbols-outlined ops-task-unassigned-icon">group_add</span>
                        Drag staff here
                    </div>
                )}

                {task.time ? (
                    <div className="ops-task-meta">
                        <span className="material-symbols-outlined ops-task-meta-icon">schedule</span>
                        {task.time}
                    </div>
                ) : (
                    <span className="material-symbols-outlined" style={{ color: '#6b7280', fontSize: '18px' }}>flag</span>
                )}
            </div>
        </div>
    );
};
