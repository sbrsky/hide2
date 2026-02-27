import { useLocation } from 'react-router-dom';
import './AdminPage.css';
import AdminTimeline from './AdminTimeline';
import AdminFloorPlan from './AdminFloorPlan';

export default function AdminPage() {
    const location = useLocation();
    const isReservations = location.pathname.includes('reservations');

    return (
        <div style={{ padding: '24px', flex: 1, height: '100%', display: 'flex', flexDirection: 'column' }}>
            {isReservations ? <AdminTimeline /> : <AdminFloorPlan />}
        </div>
    );
}
