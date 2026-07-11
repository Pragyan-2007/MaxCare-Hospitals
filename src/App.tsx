import React, { useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './components/Home';
import { About } from './components/About';
import { Departments } from './components/Departments';
import { Doctors } from './components/Doctors';
import { Booking } from './components/Booking';
import { Portal } from './components/Portal';
import { Admin } from './components/Admin';
import { CheckCircle, AlertCircle, X } from 'lucide-react';

function DashboardLayout() {
  const { currentView, notification, clearNotification } = useApp();

  // Scroll back to top of page upon dynamic navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentView]);

  const renderActiveView = () => {
    switch (currentView) {
      case 'home':
        return <Home />;
      case 'about':
        return <About />;
      case 'departments':
        return <Departments />;
      case 'doctors':
        return <Doctors />;
      case 'booking':
        return <Booking />;
      case 'portal':
        return <Portal />;
      case 'admin':
        return <Admin />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between" id="app-viewport">
      <div>
        <Navbar />
        
        {/* Active Route Frame element */}
        <main id="main-content">
          {renderActiveView()}
        </main>
      </div>

      <Footer />

      {/* Floating System Notifications */}
      {notification && (
        <div 
          className="fixed bottom-6 right-6 z-50 animate-bounce-short" 
          id="system-notification-toast"
        >
          <div className={`p-4 rounded-none border flex items-center space-x-3 shadow-lg max-w-sm text-left ${
            notification.type === 'success' 
              ? 'bg-white border-blue-200 text-slate-800' 
              : notification.type === 'error'
              ? 'bg-rose-50 border-rose-100 text-rose-800'
              : 'bg-indigo-50 border-indigo-100 text-indigo-805'
          }`}>
            <div className={`p-1.5 rounded-none ${
              notification.type === 'success' 
                ? 'bg-blue-50 text-blue-600' 
                : notification.type === 'error'
                ? 'bg-rose-100 text-rose-700'
                : 'bg-indigo-100 text-indigo-700'
            }`}>
              {notification.type === 'success' ? (
                <CheckCircle className="h-5 w-5" />
              ) : (
                <AlertCircle className="h-5 w-5" />
              )}
            </div>
            <div className="flex-1 text-left">
              <span className="block font-sans text-[10px] font-bold uppercase tracking-widest text-slate-400">
                System Alert
              </span>
              <p className="font-sans text-xs text-slate-650 font-bold leading-relaxed mt-0.5">
                {notification.message}
              </p>
            </div>
            <button 
              onClick={clearNotification}
              className="text-slate-400 hover:text-slate-600 p-1 rounded-none cursor-pointer transition-colors border border-transparent"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <DashboardLayout />
    </AppProvider>
  );
}
