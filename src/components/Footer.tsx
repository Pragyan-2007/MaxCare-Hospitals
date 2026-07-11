import React from 'react';
import { useApp } from '../context/AppContext';
import { Heart, Phone, Mail, MapPin, Clock } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setCurrentView } = useApp();

  return (
    <footer className="bg-slate-900 text-slate-355 font-sans border-t border-slate-950" id="main-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-left">
          {/* Logo and Intro */}
          <div className="space-y-4" id="footer-branding">
            <div className="flex items-center space-x-3.5">
              <div className="bg-blue-600 text-white w-9 h-9 flex items-center justify-center rounded-none shadow-none">
                <div className="w-5 h-5 border-2 border-white"></div>
              </div>
              <span className="font-bold text-lg text-white font-sans tracking-tight uppercase">MAXCARE HOSPITALS</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-sans">
              Transforming outpatient and critical medicine through clinically-proven medical precision, global healthcare excellence, and patient-first safety protocols.
            </p>
            <div className="flex space-x-2 text-slate-400 text-[10px] font-bold uppercase tracking-widest font-mono">
              <span className="px-2.5 py-1 bg-slate-800 rounded-none border border-slate-700 text-blue-400">
                JCI Acc.
              </span>
              <span className="px-2.5 py-1 bg-slate-800 rounded-none border border-slate-700 text-blue-400">
                12-YEARS CAP
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4 font-sans" id="footer-quick-links">
            <h4 className="text-white text-xs font-bold uppercase tracking-wider border-b border-slate-800 pb-2">Explore MaxCare</h4>
            <ul className="space-y-2 text-xs text-slate-400 uppercase font-semibold tracking-wider">
              <li>
                <button onClick={() => setCurrentView('home')} className="hover:text-blue-400 transition-colors cursor-pointer text-left">
                  home page
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('about')} className="hover:text-blue-400 transition-colors cursor-pointer text-left">
                  about hospital
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('departments')} className="hover:text-blue-400 transition-colors cursor-pointer text-left">
                  clinical divisions
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('doctors')} className="hover:text-blue-400 transition-colors cursor-pointer text-left">
                  specialist faculty
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('booking')} className="hover:text-blue-400 transition-colors cursor-pointer text-left">
                  book consult
                </button>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="space-y-4 font-sans" id="footer-opening-hours">
            <h4 className="text-white text-xs font-bold uppercase tracking-wider border-b border-slate-800 pb-2">Operating Hours</h4>
            <ul className="space-y-3 text-xs text-slate-400">
              <li className="flex items-start space-x-2.5">
                <Clock className="h-4 w-4 text-blue-450 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="block text-slate-300 font-bold uppercase">Emergency trauma care (ER)</span>
                  <span className="text-slate-400 font-mono">Open 24 Hours / 7 Days Active</span>
                </div>
              </li>
              <li className="flex items-start space-x-2.5">
                <Clock className="h-4 w-4 text-blue-455 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="block text-slate-300 font-bold uppercase">Outpatient Clinics</span>
                  <span className="text-slate-400">Mon - Sat: 8:00 AM - 8:00 PM</span>
                  <span className="block text-rose-450 font-bold mt-0.5 uppercase text-[10px]">Sunday: Emergency trauma only</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4 font-sans" id="footer-contact">
            <h4 className="text-white text-xs font-bold uppercase tracking-wider border-b border-slate-800 pb-2">Location & Lines</h4>
            <ul className="space-y-2.5 text-xs text-slate-450 font-medium">
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-blue-550 mt-1 flex-shrink-0" />
                <span className="leading-relaxed">102 Medical Center Boulevard, Suite 500, Healthcare District, NY 10016</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-blue-500 flex-shrink-0" />
                <span className="font-mono text-slate-300">Trauma Line: +1 (555) 911-CARE</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-slate-500 flex-shrink-0" />
                <span className="font-mono">Central Desk: +1 (555) 234-5678</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-blue-550 flex-shrink-0" />
                <span>care@maxcarehospitals.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase font-bold text-slate-500" id="footer-bottom">
          <p>© 2026 MaxCare Hospitals Ltd. All clinical rights reserved.</p>
          <p className="mt-2 md:mt-0 flex space-x-4">
            <span className="hover:text-slate-400 cursor-pointer">Privacy policy</span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer font-bold cursor-pointer" onClick={() => setCurrentView('admin')}>Clinician Command Gate</span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer">patient charter</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
