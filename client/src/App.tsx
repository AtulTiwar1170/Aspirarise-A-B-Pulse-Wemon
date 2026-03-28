import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import SkeletonLoader from './components/SkeletonLoader';
import CreateFlagForm from './components/CreateFlagForm';
import NotificationDrawer from './components/NotificationDrawer';
import ScrollToTop from './components/ScrollToTop';
import { ThemeProvider } from './context/ThemeContext';
import { ProjectProvider } from './context/ProjectContext';
import { FlagProvider } from './context/FlagContext';
import { DataService } from './services/dataService';
import { useLocation } from 'react-router-dom';


// Lazy load pages
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Flags = lazy(() => import('./pages/Flags'));
const Analytics = lazy(() => import('./pages/Analytics'));
const Settings = lazy(() => import('./pages/Settings'));
const Docs = lazy(() => import('./pages/Docs'));
const Pricing = lazy(() => import('./pages/Pricing'));
const Contact = lazy(() => import('./pages/Contact'));
const HelpCenter = lazy(() => import('./pages/HelpCenter'));
const Support = lazy(() => import('./pages/Support'));
const Home = lazy(() => import('./pages/Home'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));
const ResetPassword = lazy(() => import('./pages/ResetPassword'));
const MonitoringDashboard = lazy(() => import('./pages/MonitoringDashboard'));


// Helper to check auth
const isAuthenticated = () => {
  const token = localStorage.getItem('token');
  const user = localStorage.getItem('user');
  return !!token && !!user && user !== 'undefined';
};

const AppContent: React.FC = () => {
  const [isFlagFormOpen, setIsFlagFormOpen] = React.useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = React.useState(false);
  const [unreadCount, setUnreadCount] = React.useState(0);
  const location = useLocation();
  const isWemonPage = location.pathname.includes('/Monitoring');

  const fetchUnreadCount = async (signal?: AbortSignal) => {
    if (!isAuthenticated()) return;
    try {
      const { data } = await DataService.getNotifications(signal);
      setUnreadCount(data.filter((n: any) => !n.read).length);
    } catch (err: any) {
      if (err.name === 'CanceledError' || err.name === 'AbortError') return;
      console.error('Failed to fetch notifications:', err);
    }
  };

  React.useEffect(() => {
    const controller = new AbortController();
    if (isAuthenticated()) {
      fetchUnreadCount(controller.signal);
    }
    return () => controller.abort();
  }, [location.pathname]);

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password/:token" element={<ResetPassword />} />
      <Route path="/docs" element={<Docs />} />
      <Route path="/support" element={<HelpCenter />} />

      {/* Protected Routes Wrapper */}
      <Route path="/:userId/*" element={
        isAuthenticated() ? (
          <FlagProvider>
            <ProjectProvider>
              <div className="flex min-h-screen bg-background text-foreground transition-colors duration-300">
                {!isWemonPage && <Sidebar />}
                <div className="flex-1 flex flex-col">
                  {!isWemonPage && (
                    <Navbar 
                      onCreateFlag={() => setIsFlagFormOpen(true)} 
                      onOpenNotifications={() => setIsNotificationsOpen(true)}
                      unreadCount={unreadCount}
                      onCountRefresh={fetchUnreadCount}
                    />
                  )}
                  <main className={`flex-1 overflow-auto ${isWemonPage ? 'p-0' : 'p-6'}`}>
                    {isFlagFormOpen && <CreateFlagForm onClose={() => setIsFlagFormOpen(false)} />}
                    
                    <NotificationDrawer 
                      isOpen={isNotificationsOpen} 
                      onClose={() => setIsNotificationsOpen(false)} 
                      onRefreshUnread={fetchUnreadCount}
                    />

                    <Routes>
                      <Route path="Dashboard" element={<Dashboard />} />
                      <Route path="Flags" element={<Flags />} />
                      <Route path="Analytics/*" element={<Analytics />} />
                      <Route path="Settings" element={<Settings />} />
                      <Route path="Docs" element={<Docs />} />
                      <Route path="Pricing" element={<Pricing />} />
                      <Route path="Contact" element={<Contact />} />
                      <Route path="Help" element={<HelpCenter />} />
                      <Route path="Support" element={<Support />} />
                      <Route path="Monitoring" element={<MonitoringDashboard />} />

                      <Route path="*" element={<Navigate to="Dashboard" replace />} />
                    </Routes>
                  </main>
                </div>
              </div>
            </ProjectProvider>
          </FlagProvider>
        ) : (
          <Navigate to="/login" replace />
        )
      } />

      {/* Catch-all for authenticated root redirect */}
      <Route path="*" element={
         isAuthenticated() ? (() => {
           const user = JSON.parse(localStorage.getItem('user') || '{}');
           return <Navigate to={`/${user?._id || 'default'}/Dashboard`} replace />;
         })() : (
           <Navigate to="/" replace />
         )
      } />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <Router>
        <ScrollToTop />
        <Suspense fallback={<SkeletonLoader />}>
          <AppContent />
        </Suspense>
      </Router>
    </ThemeProvider>
  );
};


export default App;
