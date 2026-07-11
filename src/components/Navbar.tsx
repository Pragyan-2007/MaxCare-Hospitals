import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Heart, Menu, X, Calendar, User, LogOut } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { currentView, setCurrentView, currentPatient, logoutPatient, isAdminLoggedIn, logoutAdmin } = useApp();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'departments', label: 'Departments' },
    { id: 'doctors', label: 'Our Doctors' },
  ] as const;

  const navigateTo = (view: typeof currentView) => {
    setCurrentView(view);
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200" id="main-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <div 
            className="flex items-center space-x-3 cursor-pointer" 
            onClick={() => navigateTo('home')}
            id="nav-logo"
          >
            <div className="w-10 h-10 bg-blue-600 rounded-sm flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-100">
              <div className="w-6 h-6 border-2 border-white"></div>
            </div>
            <span className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 uppercase">
              MaxCare<span className="text-blue-600 font-light underline decoration-1 underline-offset-4">Hospitals</span>
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex space-x-8 items-center" id="desktop-navbar">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className={`font-sans py-2 text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer relative ${
                  currentView === item.id 
                    ? 'text-blue-600 border-b-2 border-blue-600' 
                    : 'text-slate-500 hover:text-slate-900'
                }`}
                id={`nav-${item.id}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => navigateTo('booking')}
              className={`font-sans inline-flex items-center space-x-1 px-4 py-2 text-xs font-bold uppercase tracking-tighter border transition-all cursor-pointer ${
                currentView === 'booking'
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
              id="nav-btn-book"
            >
              <Calendar className="h-4 w-4" />
              <span>Book Appointment</span>
            </button>

            {isAdminLoggedIn ? (
              <div className="flex items-center space-x-3 bg-rose-50 border border-rose-200 py-1.5 pl-3 pr-2 rounded-sm">
                <span 
                  onClick={() => navigateTo('admin')}
                  className="font-sans text-xs font-bold uppercase tracking-tighter text-rose-800 cursor-pointer hover:text-rose-950 transition-colors"
                >
                  Admin Console
                </span>
                <button
                  onClick={logoutAdmin}
                  className="p-1.5 text-rose-400 hover:text-rose-700 hover:bg-white border border-transparent hover:border-slate-100 cursor-pointer transition-all"
                  title="Sign out of Clinical Session"
                  id="nav-admin-logout"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : currentPatient ? (
              <div className="flex items-center space-x-3 bg-slate-50 border border-slate-200 py-1.5 pl-3 pr-2 rounded-sm_">
                <span 
                  onClick={() => navigateTo('portal')}
                  className="font-sans text-xs font-bold uppercase tracking-tighter text-slate-700 cursor-pointer hover:text-blue-650 transition-colors"
                >
                  {currentPatient.name.split(' ')[0]} (Portal)
                </span>
                <button
                  onClick={logoutPatient}
                  className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-white border border-transparent hover:border-slate-100 cursor-pointer transition-all"
                  title="Sign out of Patient Portal"
                  id="nav-logout-btn"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => navigateTo('portal')}
                className={`font-sans inline-flex items-center space-x-1.5 px-4 py-2 text-xs font-bold uppercase tracking-tighter border transition-all cursor-pointer ${
                  currentView === 'portal'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
                id="nav-btn-portal"
              >
                <User className="h-4 w-4" />
                <span>Secure Portal</span>
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-slate-900 p-2 rounded-none hover:bg-slate-50 cursor-pointer border border-slate-250"
              id="mobile-menu-trigger"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 py-4 px-6 space-y-3" id="mobile-drawer">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => navigateTo(item.id)}
              className={`block w-full text-left py-2 px-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                currentView === item.id 
                  ? 'bg-blue-50 text-blue-700 border-l-2 border-blue-600 pl-2' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-950'
              }`}
              id={`mob-nav-${item.id}`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-4 border-t border-slate-200 space-y-2">
            <button
              onClick={() => navigateTo('booking')}
              className="flex w-full justify-center items-center space-x-2 py-2.5 px-4 text-xs font-bold uppercase tracking-widest text-white bg-blue-600 hover:bg-blue-700 cursor-pointer"
              id="mob-nav-book"
            >
              <Calendar className="h-5 w-5" />
              <span>Book Appointment</span>
            </button>

            {isAdminLoggedIn ? (
              <div className="space-y-2 pt-2">
                <button
                  onClick={() => navigateTo('admin')}
                  className="flex w-full justify-center items-center space-x-2 py-2 px-4 text-xs font-bold uppercase tracking-widest text-rose-700 bg-rose-50 cursor-pointer border border-rose-200"
                  id="mob-admin-dashboard"
                >
                  <User className="h-5 w-5 text-rose-500" />
                  <span>Admin Command Console</span>
                </button>
                <button
                  onClick={() => {
                    logoutAdmin();
                    setIsOpen(false);
                  }}
                  className="flex w-full justify-center items-center space-x-2 py-2 px-4 text-xs font-bold uppercase tracking-widest text-rose-600 bg-rose-50 cursor-pointer border border-rose-100"
                  id="mob-admin-logout"
                >
                  <LogOut className="h-5 w-5" />
                  <span>Logoff Admin Session</span>
                </button>
              </div>
            ) : currentPatient ? (
              <div className="space-y-2 pt-2">
                <button
                  onClick={() => navigateTo('portal')}
                  className="flex w-full justify-center items-center space-x-2 py-2 px-4 text-xs font-bold uppercase tracking-widest text-slate-700 bg-slate-50 cursor-pointer border border-slate-200"
                  id="mob-patient-dashboard"
                >
                  <User className="h-5 w-5 text-blue-500" />
                  <span>{currentPatient.name} Portal</span>
                </button>
                <button
                  onClick={() => {
                    logoutPatient();
                    setIsOpen(false);
                  }}
                  className="flex w-full justify-center items-center space-x-2 py-2 px-4 text-xs font-bold uppercase tracking-widest text-rose-600 bg-rose-50 cursor-pointer border border-rose-100"
                  id="mob-patient-logout"
                >
                  <LogOut className="h-5 w-5" />
                  <span>Logout Portal</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => navigateTo('portal')}
                className="flex w-full justify-center items-center space-x-2 py-2.5 px-4 text-xs font-bold uppercase tracking-widest text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 cursor-pointer"
                id="mob-nav-portal"
              >
                <User className="h-5 w-5" />
                <span>Patient Portal</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
