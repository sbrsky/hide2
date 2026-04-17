import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Outlet, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import SearchPage from './pages/SearchPage';
import ShopPage from './pages/ShopPage';
import ApartmentTypePage from './pages/ApartmentTypePage';
import FloorPlanPage from './pages/FloorPlanPage';
import FlatDetailsPage from './pages/FlatDetailsPage';
import CheckoutPage from './pages/CheckoutPage';
import ConfirmationPage from './pages/ConfirmationPage';
import YourFlatPage from './pages/YourFlatPage';
import AdminPage from './pages/AdminPage';
import FinancesServicesPage from './pages/FinancesServicesPage';
import AdminAnalyticsPage from './pages/AdminAnalyticsPage';
import AdminCommunityPage from './pages/AdminCommunityPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminOperationsPage from './pages/AdminOperationsPage';
import AdminConfigPage from './pages/AdminConfigPage';
import AdminMarketingPage from './pages/AdminMarketingPage';
import AdminLayout from './pages/AdminLayout';
import RoadmapPage from './pages/RoadmapPage';

const Layout = () => {
  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-logo">
          <div className="logo-icon">
            <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path d="M39.5563 34.1455V13.8546C39.5563 15.708 36.8773 17.3437 32.7927 18.3189C30.2914 18.916 27.263 19.2655 24 19.2655C20.737 19.2655 17.7086 18.916 15.2073 18.3189C11.1227 17.3437 8.44365 15.708 8.44365 13.8546V34.1455C8.44365 35.9988 11.1227 37.6346 15.2073 38.6098C17.7086 39.2069 20.737 39.5564 24 39.5564C27.263 39.5564 30.2914 39.2069 32.7927 38.6098C36.8773 37.6346 39.5563 35.9988 39.5563 34.1455Z" fill="currentColor"></path>
              <path clipRule="evenodd" d="M10.4485 13.8519C10.4749 13.9271 10.6203 14.246 11.379 14.7361C12.298 15.3298 13.7492 15.9145 15.6717 16.3735C18.0007 16.9296 20.8712 17.2655 24 17.2655C27.1288 17.2655 29.9993 16.9296 32.3283 16.3735C34.2508 15.9145 35.702 15.3298 36.621 14.7361C37.3796 14.246 37.5251 13.9271 37.5515 13.8519C37.5287 13.7876 37.4333 13.5973 37.0635 13.2931C36.5266 12.8516 35.6288 12.3647 34.343 11.9175C31.79 11.0295 28.1333 10.4437 24 10.4437C19.8667 10.4437 16.2099 11.0295 13.657 11.9175C12.3712 12.3647 11.4734 12.8516 10.9365 13.2931C10.5667 13.5973 10.4713 13.7876 10.4485 13.8519ZM37.5563 18.7877C36.3176 19.3925 34.8502 19.8839 33.2571 20.2642C30.5836 20.9025 27.3973 21.2655 24 21.2655C20.6027 21.2655 17.4164 20.9025 14.7429 20.2642C13.1498 19.8839 11.6824 19.3925 10.4436 18.7877V34.1275C10.4515 34.1545 10.5427 34.4867 11.379 35.027C12.298 35.6207 13.7492 36.2054 15.6717 36.6644C18.0007 37.2205 20.8712 37.5564 24 37.5564C27.1288 37.5564 29.9993 37.2205 32.3283 36.6644C34.2508 36.2054 35.702 35.6207 36.621 35.027C37.4573 34.4867 37.5485 34.1546 37.5563 34.1275V18.7877ZM41.5563 13.8546V34.1455C41.5563 36.1078 40.158 37.5042 38.7915 38.3869C37.3498 39.3182 35.4192 40.0389 33.2571 40.5551C30.5836 41.1934 27.3973 41.5564 24 41.5564C20.6027 41.5564 17.4164 41.1934 14.7429 40.5551C12.5808 40.0389 10.6502 39.3182 9.20848 38.3869C7.84205 37.5042 6.44365 36.1078 6.44365 34.1455L6.44365 13.8546C6.44365 12.2684 7.37223 11.0454 8.39581 10.2036C9.43325 9.3505 10.8137 8.67141 12.343 8.13948C15.4203 7.06909 19.5418 6.44366 24 6.44366C28.4582 6.44366 32.5797 7.06909 35.657 8.13948C37.1863 8.67141 38.5667 9.3505 39.6042 10.2036C40.6278 11.0454 41.5563 12.2684 41.5563 13.8546Z" fillRule="evenodd"></path>
            </svg>
          </div>
          <h2>HIDE</h2>
        </div>

        <div className="header-actions">
          <div className="header-socials" style={{ display: 'flex', gap: '1rem', marginRight: '1rem' }}>
            <a href="https://t.me/placeholderAI" target="_blank" rel="noreferrer" style={{ color: '#fff', opacity: 0.8, transition: 'opacity 0.2s', display: 'flex', alignItems: 'center' }} title="Ask AI Bot on Telegram" onMouseOver={e => e.currentTarget.style.opacity = '1'} onMouseOut={e => e.currentTarget.style.opacity = '0.8'}>
              <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.21-1.12-.33-1.08-.7.02-.19.27-.39.75-.59 2.95-1.28 4.91-2.12 5.89-2.53 2.79-1.16 3.37-1.37 3.75-1.37.08 0 .26.02.37.1.09.07.13.19.14.31-.01.07-.01.18-.03.28z" /></svg>
            </a>
            <a href="https://wa.me/placeholderAI" target="_blank" rel="noreferrer" style={{ color: '#fff', opacity: 0.8, transition: 'opacity 0.2s', display: 'flex', alignItems: 'center' }} title="Ask AI Bot on WhatsApp" onMouseOver={e => e.currentTarget.style.opacity = '1'} onMouseOut={e => e.currentTarget.style.opacity = '0.8'}>
              <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.8 3.08 1.22 4.79 1.22 5.46 0 9.91-4.45 9.91-9.91 0-5.46-4.45-9.91-9.91-9.91zm5.34 14.19c-.23.64-1.3 1.21-1.8 1.28-.48.06-1.13.14-3.13-.68-2.4-1-3.92-3.46-4.04-3.62-.12-.16-.96-1.28-.96-2.44 0-1.16.6-1.74.82-1.96.22-.22.48-.28.64-.28.16 0 .32.02.46.02.16 0 .38-.06.58.42.22.52.74 1.8.8 1.94.06.14.1.32 0 .54-.1.22-.16.34-.3.48-.14.16-.3.34-.42.46-.14.14-.28.3-.12.58.16.28.72 1.18 1.54 1.9.8.72 1.7 1 1.98 1.14.28.14.44.12.6-.06.16-.18.66-.78.84-1.04.18-.26.36-.22.62-.12.26.1 1.62.76 1.9 1.9.04.1.06.32-.18.96z" /></svg>
            </a>
          </div>
          <button className="btn btn-outline" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }} onClick={() => window.location.href = '/your-flat'}>
            <span className="material-symbols-outlined" style={{ fontSize: '1.25rem' }}>home</span>
            Your flat
          </button>
          <button className="btn btn-primary" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }} onClick={() => window.location.href = '/admin'}>
            <span className="material-symbols-outlined" style={{ fontSize: '1.25rem' }}>admin_panel_settings</span>
            Admin
          </button>
          <RoadmapButton />
          <NexusButton />
        </div>
      </header>

      <main className="app-main">
        <Outlet />
      </main>

      <footer className="app-footer">
        <div className="footer-content container">
          <div className="footer-logo">
            <div className="logo-icon">
              <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M39.5563 34.1455V13.8546C39.5563 15.708 36.8773 17.3437 32.7927 18.3189C30.2914 18.916 27.263 19.2655 24 19.2655C20.737 19.2655 17.7086 18.916 15.2073 18.3189C11.1227 17.3437 8.44365 15.708 8.44365 13.8546V34.1455C8.44365 35.9988 11.1227 37.6346 15.2073 38.6098C17.7086 39.2069 20.737 39.5564 24 39.5564C27.263 39.5564 30.2914 39.2069 32.7927 38.6098C36.8773 37.6346 39.5563 35.9988 39.5563 34.1455Z"></path>
              </svg>
            </div>
            <span>HIDE</span>
          </div>
          <div className="footer-copyright">
            © 2023 HIDE Inc. All rights reserved.
          </div>
          <div className="footer-socials">
            <a href="#" aria-label="Instagram">
              <svg aria-hidden="true" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path clipRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772 4.902 4.902 0 011.772-1.153c.636-.247 1.363-.416 2.427-.465C9.673 2.013 10.03 2 12.48 2h-.165zm-2.347 5.833a5.355 5.355 0 100 10.71 5.355 5.355 0 000-10.71zm0 1.932a3.422 3.422 0 110 6.844 3.422 3.422 0 010-6.844zm5.345-2.94a1.286 1.286 0 110 2.572 1.286 1.286 0 010-2.572z" fillRule="evenodd"></path>
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

function RoadmapButton() {
  const navigate = useNavigate();
  return (
    <button
      className="btn rm-nav-btn"
      title="Project Roadmap"
      onClick={() => navigate('/roadmap')}
      aria-label="Open Roadmap"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 17l4-8 5 5 3-4 4 8"/>
        <circle cx="3" cy="17" r="1" fill="currentColor" stroke="none"/>
        <circle cx="7" cy="9" r="1" fill="currentColor" stroke="none"/>
        <circle cx="12" cy="14" r="1" fill="currentColor" stroke="none"/>
        <circle cx="15" cy="10" r="1" fill="currentColor" stroke="none"/>
        <circle cx="19" cy="17" r="1" fill="currentColor" stroke="none"/>
      </svg>
    </button>
  );
}

function NexusButton() {
  return (
    <button
      className="btn btn-outline"
      title="Nexus AI Capital"
      onClick={() => window.open('/nexus-ai.html', '_blank')}
      aria-label="Nexus AI Capital"
      style={{ display: 'flex', gap: '0.4rem', border: '1px solid #00f0ff', color: '#00f0ff', marginLeft: '0.5rem', background: 'rgba(0, 240, 255, 0.05)', padding: '0 12px' }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
        <polyline points="2 17 12 22 22 17"></polyline>
        <polyline points="2 12 12 17 22 12"></polyline>
      </svg>
      NEXUS
    </button>
  );
}

export default function App() {
  useEffect(() => {
    console.log(`[Analytics] page view: ${window.location.pathname}`);
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="search" element={<SearchPage />} />
          <Route path="shop" element={<ShopPage />} />
          <Route path="shop/type/:typeId" element={<ApartmentTypePage />} />
          <Route path="floor-plan" element={<FloorPlanPage />} />
          <Route path="flats/:unitId" element={<FlatDetailsPage />} />
          <Route path="checkout" element={<CheckoutPage />} />
          <Route path="confirmation" element={<ConfirmationPage />} />
          <Route path="your-flat" element={<YourFlatPage />} />
          <Route path="services" element={<FinancesServicesPage />} />
        </Route>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminPage />} />
          <Route path="dashboard" element={<AdminDashboardPage />} />
          <Route path="reservations" element={<AdminPage />} />
          <Route path="maintenance" element={<AdminOperationsPage />} />
          <Route path="config" element={<AdminConfigPage />} />
          <Route path="marketing" element={<AdminMarketingPage />} />
          <Route path="analytics" element={<AdminAnalyticsPage />} />
          <Route path="community" element={<AdminCommunityPage />} />
        </Route>
        <Route path="/roadmap" element={<RoadmapPage />} />
      </Routes>
    </BrowserRouter>
  );
}
