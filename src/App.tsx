import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, createContext, useContext } from 'react';
import { Sidebar } from './components/sidebar';
import { Header } from './components/header';
import { Home } from './components/pages/home';
import { Dashboard } from './components/pages/dashboard';
import { AccountDetails } from './components/pages/account-details';
import { Spending } from './components/pages/spending';
import { Insurance } from './components/pages/insurance';
import { Loans } from './components/pages/loans';
import { LoanDetails } from './components/pages/loan-details';
import { Invest } from './components/pages/invest';
import { Settings } from './components/pages/settings';
import { Login } from './components/pages/login';
import { SignUp } from './components/pages/signup';
import { Profile } from './components/pages/profile';
import { Notifications } from './components/pages/notifications';
import { AboutUs } from './components/pages/about-us';
import { ContactUs } from './components/pages/contact-us';
import { FAQ } from './components/pages/faq';
import { Legal } from './components/pages/legal';
import { Support } from './components/pages/support';
import { OpenAccount } from './components/pages/open-account';
import { NotificationProvider } from './components/ui/notification-system';
import { ErrorBoundary } from './components/error-boundary';

// App Context for global state
interface AppContextType {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedTimeframe: string;
  setSelectedTimeframe: (timeframe: string) => void;
  language: string;
  setLanguage: (language: string) => void;
  currency: string;
  setCurrency: (currency: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  
  // Global app state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTimeframe, setSelectedTimeframe] = useState('7d');
  const [language, setLanguage] = useState('en');
  const [currency, setCurrency] = useState('USD');

  const handleLogin = (userData: any) => {
    setIsAuthenticated(true);
    setUser(userData);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    // Reset app state on logout
    setSearchQuery('');
    setSelectedTimeframe('7d');
  };

  const handleUpdateUser = (updatedUserData: any) => {
    setUser(updatedUserData);
  };

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const appContextValue: AppContextType = {
    searchQuery,
    setSearchQuery,
    selectedTimeframe,
    setSelectedTimeframe,
    language,
    setLanguage,
    currency,
    setCurrency,
  };

  if (!isAuthenticated) {
    return (
      <ErrorBoundary>
        <NotificationProvider>
          <Router>
            <div className="min-h-screen bg-slate-50/50 dark:bg-slate-900/50">
              <Routes>
                <Route path="/signup" element={<SignUp onSignUp={handleLogin} />} />
                <Route path="/login" element={<Login onLogin={handleLogin} />} />
                <Route path="*" element={<Login onLogin={handleLogin} />} />
              </Routes>
            </div>
          </Router>
        </NotificationProvider>
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <NotificationProvider>
        <AppContext.Provider value={appContextValue}>
          <Router>
            <div className="min-h-screen bg-slate-50/50 dark:bg-slate-900/50 flex">
              <Sidebar isCollapsed={sidebarCollapsed} onToggle={toggleSidebar} />
              <div className="flex-1 flex flex-col min-w-0">
                <Header user={user} onLogout={handleLogout} />
                <main className="flex-1 p-6 overflow-auto">
                  <div className="max-w-7xl mx-auto">
                    <Routes>
                      <Route path="/" element={<Navigate to="/dashboard" replace />} />
                      <Route path="/home" element={<Home />} />
                      <Route path="/dashboard" element={<Dashboard user={user} />} />
                      <Route path="/accounts" element={<AccountDetails />} />
                      <Route path="/spending" element={<Spending />} />
                      <Route path="/notifications" element={<Notifications />} />
                      <Route path="/insurance" element={<Insurance />} />
                      <Route path="/loans" element={<Loans />} />
                      <Route path="/loan-details/:id" element={<LoanDetails />} />
                      <Route path="/invest" element={<Invest />} />
                      <Route path="/settings" element={<Settings />} />
                      <Route path="/profile" element={<Profile user={user} onUpdateUser={handleUpdateUser} />} />
                      <Route path="/about" element={<AboutUs />} />
                      <Route path="/contact" element={<ContactUs />} />
                      <Route path="/faq" element={<FAQ />} />
                      <Route path="/legal" element={<Legal />} />
                      <Route path="/support" element={<Support />} />
                      <Route path="/open-account" element={<OpenAccount />} />
                      <Route path="*" element={<Navigate to="/dashboard" replace />} />
                    </Routes>
                  </div>
                </main>
              </div>
            </div>
          </Router>
        </AppContext.Provider>
      </NotificationProvider>
    </ErrorBoundary>
  );
}