import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DEPARTMENTS, DOCTORS } from '../data';
import { 
  User, Lock, Shield, Mail, Phone, Calendar, 
  Clock, FileText, CheckCircle2, AlertCircle, 
  Activity, Trash2, Heart, Award, FileSpreadsheet
} from 'lucide-react';
import { Patient } from '../types';

export const Portal: React.FC = () => {
  const { 
    currentPatient, 
    loginPatient, 
    registerPatient, 
    logoutPatient, 
    appointments, 
    cancelAppointment,
    setCurrentView
  } = useApp();

  // Screen state
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'admin'>('login');
  
  // Login fields
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  
  // Register fields
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regDob, setRegDob] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regBlood, setRegBlood] = useState('O-Positive');
  const [regAddress, setRegAddress] = useState('');

  // Local helper errors
  const [errorText, setErrorText] = useState<string | null>(null);

  // Active dashboard tab state
  const [dashboardTab, setDashboardTab] = useState<'appointments' | 'health-records' | 'payments'>('appointments');

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText(null);

    if (!loginEmail || !loginPassword) {
      setErrorText('Please enter both your clinical email and security password.');
      return;
    }

    const result = await loginPatient(loginEmail, loginPassword);
    if (!result.success) {
      setErrorText(result.error || 'Identity verification failed.');
    } else {
      // Succesful authentication
      setLoginEmail('');
      setLoginPassword('');
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText(null);

    if (!regName || !regEmail || !regPhone || !regDob || !regPassword) {
      setErrorText('Please fill out all required fields marked with an asterisk.');
      return;
    }

    if (regPassword.length < 6) {
      setErrorText('Access security password must be at least 6 characters long.');
      return;
    }

    const patientData: any = {
      name: regName,
      email: regEmail,
      phone: regPhone,
      dob: regDob,
      bloodGroup: regBlood,
    };

    if (regAddress.trim()) {
      patientData.address = regAddress.trim();
    }

    const result = await registerPatient(patientData, regPassword);
    if (!result.success) {
      setErrorText(result.error || 'Registering patient profile failed.');
    } else {
      // Clear forms
      setRegName('');
      setRegEmail('');
      setRegPhone('');
      setRegDob('');
      setRegPassword('');
      setRegAddress('');
    }
  };

  // Filter appointments specifically linked to this patient (either by patientId or patient email)
  const patientAppointments = appointments.filter(apt => {
    if (!currentPatient) return false;
    return apt.patientId === currentPatient.id || apt.patientEmail.toLowerCase() === currentPatient.email.toLowerCase();
  });

  // Simulated Medical Records for a fully realized patient portal
  const medicalRecords = [
    {
      date: '2026-05-12',
      diagnosis: 'Routine Cardiovascular Stress Assessment',
      clinician: 'Dr. Sarah Jenkins (Cardiology)',
      summary: 'Electrocardiogram indicated strong rhythm metrics. Left ventricular ejection fraction calculated at 62%, indicating perfect physiological responses under moderate workout load. No signs of coronary stenosis.',
      docs: 'ECG-Stress-Metrics.pdf',
      status: 'Signed & Approved'
    },
    {
      date: '2026-04-03',
      diagnosis: 'Comprehensive Metabolic Lipid Panel',
      clinician: 'Primary Labs and Diagnostics Wing',
      summary: 'Cholesterol parameters measured within pristine zones. Total Cholesterol: 184 mg/dL, HDL: 58 mg/dL, LDL: 104 mg/dL. Trigylicerides well controlled. Recommended continuing current dietary regimens.',
      docs: 'Lipids-Laboratory-0403.pdf',
      status: 'Signed & Approved'
    }
  ];

  // Simulated Prescriptions
  const activePrescriptions = [
    { name: 'Vitamin D3 Supplement', dosage: '2000 IU / 1x Capsule daily', refills: '2 remaining', instructor: 'Primary Care' },
    { name: 'Coenzyme Q10 (CoQ10)', dosage: '100mg orally once daily after meals', refills: '1 remaining', instructor: 'Dr. Sarah Jenkins' }
  ];

  // Simulated Invoices
  const patientInvoices = [
    { id: 'INV-401202', service: 'Outpatient Cardiac Consultation Copay', dept: 'Cardiology', amount: 45.00, date: '2026-05-12', status: 'Paid' },
    { id: 'INV-401181', service: 'Standard Lipid Laboratory Diagnostics', dept: 'Pathology Center', amount: 90.00, date: '2026-04-03', status: 'Paid' }
  ];

  return (
    <div id="patient-portal-view" className="animate-fade-in font-sans min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* LOGGED-IN Patient Dashboard */}
        {currentPatient ? (
          <div className="space-y-8 text-left" id="portal-dashboard">
            {/* Dashboard Header Bar */}
            <div className="bg-slate-900 p-6 sm:p-8 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border border-slate-800 shadow-none relative overflow-hidden rounded-none">
              <div className="absolute inset-0 bg-blue-955/20 pointer-events-none" />
              
              <div className="flex items-center space-x-4 relative z-10">
                <div className="bg-blue-600 text-white rounded-none h-14 w-14 flex items-center justify-center font-bold text-xl shadow-none">
                  {currentPatient.name.charAt(0)}
                </div>
                <div>
                  <span className="block text-xs uppercase font-extrabold tracking-widest text-blue-400 font-mono">Patient Portal Access Approved</span>
                  <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight uppercase">{currentPatient.name}</h1>
                  <span className="text-xs text-slate-400">MRN ID: <strong className="font-mono text-slate-350">{currentPatient.medicalRecordNumber}</strong></span>
                </div>
              </div>

              <div className="flex items-center space-x-3 z-10">
                <button
                  onClick={() => setCurrentView('booking')}
                  className="font-sans px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-none text-xs sm:text-sm cursor-pointer shadow-lg shadow-blue-900 transition-colors uppercase tracking-widest"
                >
                  Schedule New Consult
                </button>
                <button
                  onClick={logoutPatient}
                  className="font-sans px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-none text-xs sm:text-sm cursor-pointer transition-colors uppercase tracking-widest"
                  id="dashboard-logout-btn"
                >
                  Logout Portal
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              
              {/* Sidebar: Patient Clinical Info Cards */}
              <div className="lg:col-span-1 space-y-6">
                
                {/* Personal File Card */}
                <div className="bg-white rounded-none border border-slate-200 p-6 shadow-none">
                  <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest border-b border-slate-200 pb-2 mb-4">
                    Patient Profile
                  </h3>

                  <div className="space-y-3.5 text-xs">
                    <div>
                      <span className="block text-slate-400 uppercase font-bold tracking-wider">Registered Email</span>
                      <span className="text-slate-800 font-medium font-sans">{currentPatient.email}</span>
                    </div>
                    <div>
                      <span className="block text-slate-400 uppercase font-bold tracking-wider">Phone Line</span>
                      <span className="text-slate-805 font-mono">{currentPatient.phone}</span>
                    </div>
                    <div>
                      <span className="block text-slate-400 uppercase font-bold tracking-wider">Date of Birth</span>
                      <span className="text-slate-800 font-mono">{currentPatient.dob}</span>
                    </div>
                    <div>
                      <span className="block text-slate-400 uppercase font-bold tracking-wider">Blood Group</span>
                      <span className="text-rose-600 font-extrabold">{currentPatient.bloodGroup}</span>
                    </div>
                    {currentPatient.address && (
                      <div>
                        <span className="block text-slate-400 uppercase font-bold tracking-wider">Clinic Address</span>
                        <span className="text-slate-650 tracking-wide font-sans leading-relaxed block">{currentPatient.address}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Secure Gateway compliance info */}
                <div className="bg-slate-50 rounded-none border border-slate-200 p-5 space-y-3">
                  <div className="flex items-center space-x-2 text-slate-750">
                    <Shield className="h-4.5 w-4.5 text-blue-605" />
                    <span className="text-xs font-extrabold uppercase tracking-widest font-mono">Security Badge</span>
                  </div>
                  <p className="text-[10px] text-slate-500 leading-normal font-sans">
                    This portal access is protected by full clinical TLS end-to-end encryption. Credentials and session cookies are fully compliant with HIPAA, securing outpatient diagnostics directories.
                  </p>
                </div>

              </div>

              {/* Patient Core Interactive Area */}
              <div className="lg:col-span-3 space-y-6" id="dashboard-core-tabs">
                {/* Tab select headers */}
                <div className="flex border-b border-slate-200 bg-white p-2 rounded-none shadow-none border border-slate-200">
                  <button
                    onClick={() => setDashboardTab('appointments')}
                    className={`flex-1 py-3 text-center rounded-none text-xs font-bold cursor-pointer tracking-wider uppercase transition-all ${
                      dashboardTab === 'appointments'
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    My Consultations ({patientAppointments.length})
                  </button>
                  <button
                    onClick={() => setDashboardTab('health-records')}
                    className={`flex-1 py-3 text-center rounded-none text-xs font-bold cursor-pointer tracking-wider uppercase transition-all ${
                      dashboardTab === 'health-records'
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    Clinical Reports
                  </button>
                  <button
                    onClick={() => setDashboardTab('payments')}
                    className={`flex-1 py-3 text-center rounded-none text-xs font-bold cursor-pointer tracking-wider uppercase transition-all ${
                      dashboardTab === 'payments'
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    Billing Invoices
                  </button>
                </div>

                {/* Dashboard Tab Content: Appointments list */}
                {dashboardTab === 'appointments' && (
                  <div className="bg-white rounded-none border border-slate-202 p-6 shadow-none space-y-4" id="appointments-dashboard-panel">
                    <div className="border-b border-slate-200 pb-3 flex justify-between items-center bg-white">
                      <h3 className="font-extrabold text-sm uppercase tracking-wider text-slate-900">Your Scheduled Consultations</h3>
                      <span className="text-[10px] uppercase font-extrabold tracking-wider text-slate-450 font-mono">Total: {patientAppointments.length}</span>
                    </div>

                    {patientAppointments.length === 0 ? (
                      <div className="text-center py-12 px-4 max-w-sm mx-auto">
                        <Calendar className="h-10 w-10 text-slate-300 mx-auto mb-3" />
                        <h4 className="font-bold text-sm text-slate-900">No scheduled appointments</h4>
                        <p className="text-xs text-slate-500 mt-1">Configure parameters in the main scheduler to reserve a specialist slot today.</p>
                        <button
                          onClick={() => setCurrentView('booking')}
                          className="mt-6 px-4 py-2.5 bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-100 rounded-none text-xs font-bold tracking-widest uppercase cursor-pointer"
                        >
                          Book Now
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {patientAppointments.map((apt) => {
                          const deptObj = DEPARTMENTS.find(d => d.id === apt.departmentId);
                          const docObj = DOCTORS.find(d => d.id === apt.doctorId);
                          return (
                            <div 
                              key={apt.id} 
                              className="border border-slate-200 rounded-none p-5 hover:border-slate-350 bg-slate-50/50 hover:bg-white transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                              id={`portal-apt-card-${apt.id}`}
                            >
                              <div className="space-y-2 text-left">
                                <div className="flex items-center space-x-2">
                                  <span className="px-2 py-0.5 bg-slate-200 text-slate-700 font-bold text-[9px] rounded-none font-mono uppercase tracking-wide border border-slate-300">
                                    {apt.id.toUpperCase()}
                                  </span>
                                  <span className={`px-2 py-0.5 font-bold text-[9px] rounded-none uppercase tracking-widest ${
                                    apt.status === 'Confirmed' 
                                      ? 'bg-blue-50 text-blue-700 border border-blue-105' 
                                      : apt.status === 'Completed'
                                      ? 'bg-slate-900 text-white'
                                      : 'bg-rose-50 text-rose-700 border border-rose-100'
                                  }`}>
                                    {apt.status}
                                  </span>
                                </div>
                                <h4 className="font-bold text-sm text-slate-950 block font-sans">
                                  {deptObj?.name} Consultation & Diagnostic
                                </h4>
                                <span className="block text-xs text-slate-650">
                                  Consulting Doctor: <strong className="font-semibold text-slate-900">{docObj?.name || 'Assigned specialist'}</strong> ({docObj?.title})
                                </span>

                                <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-450 pt-1">
                                  <span className="flex items-center space-x-1">
                                    <Calendar className="h-3.5 w-3.5 text-blue-500" />
                                    <span>{apt.date}</span>
                                  </span>
                                  <span className="flex items-center space-x-1">
                                    <Clock className="h-3.5 w-3.5 text-blue-500" />
                                    <span>{apt.timeSlot}</span>
                                  </span>
                                </div>
                                
                                {apt.notes && (
                                  <p className="text-[11px] text-slate-500 font-sans italic bg-white p-2.5 rounded-none border border-slate-200 inline-block mt-2">
                                    " {apt.notes} "
                                  </p>
                                )}
                              </div>

                              {apt.status === 'Confirmed' && (
                                <button
                                  onClick={() => cancelAppointment(apt.id)}
                                  className="w-full sm:w-auto font-sans px-3.5 py-2 bg-rose-50 text-rose-600 hover:bg-rose-100 border border-rose-100 rounded-none text-[10px] font-bold uppercase tracking-wider flex items-center justify-center space-x-1 cursor-pointer transition-colors"
                                  id={`portal-cancel-apt-${apt.id}`}
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                  <span>Cancel Booking</span>
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* Dashboard Tab Content: Health Records */}
                {dashboardTab === 'health-records' && (
                  <div className="space-y-6" id="health-records-panel">
                    {/* Diagnostic list */}
                    <div className="bg-white rounded-none border border-slate-202 p-6 shadow-none space-y-4">
                      <div className="border-b border-slate-200 pb-3 text-left">
                        <h3 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider flex items-center space-x-2">
                          <Activity className="h-4.5 w-4.5 text-blue-600" />
                          <span>Admitted Diagnostic Summaries</span>
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">Below are signed medical charts compiled by MaxCare lab faculty.</p>
                      </div>

                      <div className="space-y-4">
                        {medicalRecords.map((record, index) => (
                          <div key={index} className="border border-slate-200 p-5 rounded-none text-left bg-slate-50/20">
                            <div className="flex justify-between items-center mb-2.5">
                              <span className="text-xs text-blue-600 font-bold font-mono">{record.date}</span>
                              <span className="p-1 px-2.5 bg-blue-50 text-blue-800 font-bold text-[9px] rounded-none border border-blue-105 uppercase tracking-wider">
                                {record.status}
                              </span>
                            </div>
                            <h4 className="font-bold text-sm text-slate-900 uppercase tracking-tight">{record.diagnosis}</h4>
                            <span className="block text-xs text-slate-400 font-medium mb-3">Physician: {record.clinician}</span>
                            <p className="text-xs leading-relaxed text-slate-600 bg-white p-3.5 rounded-none border border-slate-200 mb-3.5 font-sans">
                              {record.summary}
                            </p>
                            <div className="flex items-center justify-between text-xs font-mono text-blue-700 rounded-none bg-blue-50/40 p-2 border border-blue-101">
                              <span className="flex items-center space-x-1 bg-white px-2 py-1 rounded-none border border-slate-200 text-[10px]">
                                <FileSpreadsheet className="h-3.5 w-3.5" />
                                <span>{record.docs}</span>
                              </span>
                              <span className="text-[10px] text-slate-400 font-sans font-semibold">Verified Digital Signature Approved</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Prescription list */}
                    <div className="bg-white rounded-none border border-slate-202 p-6 shadow-none space-y-4">
                      <div className="border-b border-slate-200 pb-3 text-left">
                        <h4 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider flex items-center space-x-2">
                          <FileText className="h-4.5 w-4.5 text-blue-600" />
                          <span>Active Prescriptions & Refills</span>
                        </h4>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {activePrescriptions.map((pres, idx) => (
                          <div key={idx} className="border border-slate-200 p-4 rounded-none bg-slate-50/50 text-left">
                            <h4 className="font-bold text-xs sm:text-sm text-slate-900 uppercase tracking-tight">{pres.name}</h4>
                            <span className="block text-xs text-blue-100_ bg-blue-600 text-white font-mono p-1 px-2.5 inline-block text-[10px] font-bold uppercase tracking-widest mb-2">{pres.dosage}</span>
                            <div className="flex justify-between items-center text-[10px] text-slate-405 pt-2 border-t border-slate-200">
                              <span className="font-semibold uppercase font-sans">Provider: {pres.instructor}</span>
                              <span className="font-bold uppercase bg-slate-200 text-slate-700 py-0.5 px-2 rounded-none">{pres.refills}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                )}

                {/* Dashboard Tab Content: Payments invoicing */}
                {dashboardTab === 'payments' && (
                  <div className="bg-white rounded-none border border-slate-202 p-6 shadow-none space-y-4 text-left" id="payments-panel">
                    <div className="border-b border-slate-200 pb-3">
                      <h3 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider">Patient Billing & Outpatient Ledgers</h3>
                      <p className="text-xs text-slate-500 mt-0.5">Secure payment of healthcare copays and lab consulting invoices.</p>
                    </div>

                    <div className="space-y-3">
                      {patientInvoices.map((inv) => (
                        <div key={inv.id} className="border border-slate-200 p-4 rounded-none flex justify-between items-center bg-slate-50/50">
                          <div>
                            <span className="text-xs font-mono font-bold text-slate-400">{inv.id} • {inv.date}</span>
                            <h4 className="font-bold text-xs sm:text-sm text-slate-900 mt-0.5 uppercase tracking-tight">{inv.service}</h4>
                            <span className="block text-[11px] text-slate-500 font-semibold uppercase">Division: {inv.dept}</span>
                          </div>

                          <div className="text-right space-y-2">
                            <span className="block font-mono font-bold text-base text-slate-900">${inv.amount.toFixed(2)}</span>
                            <span className="inline-block px-2.5 py-0.5 bg-blue-50 text-blue-805 font-bold font-mono text-[9px] border border-blue-105 rounded-none uppercase tracking-wider">
                              {inv.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>

            </div>

          </div>
        ) : (
          /* NOT Logged in: Auth Portal Layout */
          <div className="max-w-md mx-auto text-left animate-fade-in" id="portal-auth-panel">
            <div className="bg-white rounded-none border border-slate-202 p-6 sm:p-8 space-y-6 shadow-none">
                           {/* Branding header */}
              <div className="text-center space-y-1">
                <div className={`p-2.5 rounded-none inline-flex items-center justify-center mb-2 border ${
                  authMode === 'admin' ? 'bg-rose-50 border-rose-100 text-rose-600' : 'bg-blue-50 text-blue-600 border-blue-105'
                }`}>
                  <Shield className="h-7 w-7" />
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-955 tracking-tight uppercase">
                  {authMode === 'admin' ? 'Clinician Command Console' : 'Patient Clinical Portal'}
                </h2>
                <p className="text-xs text-slate-450 font-medium">
                  {authMode === 'admin' 
                    ? 'Operator authorization required to manage clinics, schedules and faculty.' 
                    : 'Authenticate to retrieve medical records, scheduled visits and active charts.'}
                </p>
              </div>

              {/* Toggle Tab */}
              <div className="flex border border-slate-200 bg-slate-50 p-1 rounded-none">
                <button
                  onClick={() => { setAuthMode('login'); setErrorText(null); }}
                  className={`flex-1 py-1.5 text-center rounded-none text-[10px] sm:text-xs font-bold cursor-pointer transition-all uppercase tracking-wider ${
                    authMode === 'login' ? 'bg-white text-slate-900 border border-slate-205 shadow-sm font-black' : 'text-slate-500 hover:text-slate-900'
                  }`}
                  id="tab-toggle-login"
                >
                  Patient Log-In
                </button>
                <button
                  onClick={() => { setAuthMode('register'); setErrorText(null); }}
                  className={`flex-1 py-1.5 text-center rounded-none text-[10px] sm:text-xs font-bold cursor-pointer transition-all uppercase tracking-wider ${
                    authMode === 'register' ? 'bg-white text-slate-900 border border-slate-205 shadow-sm font-black' : 'text-slate-500 hover:text-slate-900'
                  }`}
                  id="tab-toggle-register"
                >
                  Create Profile
                </button>
                <button
                  onClick={() => { setAuthMode('admin'); setErrorText(null); }}
                  className={`flex-1 py-1.5 text-center rounded-none text-[10px] sm:text-xs font-bold cursor-pointer transition-all uppercase tracking-wider ${
                    authMode === 'admin' ? 'bg-white text-rose-800 border border-slate-205 shadow-sm font-extrabold' : 'text-slate-500 hover:text-slate-900'
                  }`}
                  id="tab-toggle-admin"
                >
                  Admin Portal
                </button>
              </div>

              {/* Pre-seeded Credentials Tip Box for testing convenience */}
              {authMode === 'login' && (
                <div className="bg-slate-50 border border-slate-200 text-slate-705 p-3.5 rounded-none text-xs space-y-1 font-semibold uppercase tracking-wider text-left">
                  <span className="font-extrabold block text-blue-600 text-[10px] tracking-widest">💡 Patient access credentials:</span>
                  <p className="text-[10px] font-mono leading-none lowercase text-slate-600">Email: <strong className="font-bold text-slate-800">patient@example.com</strong></p>
                  <p className="text-[10px] font-mono leading-none lowercase text-slate-600">Password: <strong className="font-bold text-slate-800">password123</strong></p>
                </div>
              )}

              {authMode === 'register' && (
                <div className="bg-amber-50 border border-amber-200 text-amber-900 p-3.5 rounded-none text-[11px] space-y-1 leading-normal text-left">
                  <span className="font-extrabold block text-amber-800 text-[10px] tracking-widest uppercase mb-1">⚠️ IMPORTANT FIRESTORE SYNC:</span>
                  <p className="text-amber-850">To write profiles and appointments directly to Firestore instead of offline fallback storage, please enable the <strong>Email/Password</strong> provider in your Firebase project <strong>helical-lore-607pf</strong>.</p>
                  <p className="font-mono text-[9px] text-amber-700 mt-1 leading-normal">
                    Go to: <strong className="text-amber-800 font-extrabold">Firebase Console</strong> &gt; Authentication &gt; Sign-in method &gt; Enable <strong>Email/Password</strong>
                  </p>
                </div>
              )}



              {/* Local errors display */}
              {errorText && (
                <div className="bg-rose-50 border border-rose-100 text-rose-800 p-3.5 rounded-none text-xs flex items-start space-x-2">
                  <AlertCircle className="h-4.5 w-4.5 text-rose-600 mt-0.5 flex-shrink-0" />
                  <span>{errorText}</span>
                </div>
              )}

              {/* Auth Forms */}
              {authMode === 'login' || authMode === 'admin' ? (
                /* LOGIN FORM */
                <form onSubmit={handleLoginSubmit} className="space-y-4 font-sans text-left" id="portal-login-form">
                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider" htmlFor="login-email">
                      {authMode === 'admin' ? 'Clinician Operator Email' : 'Registered Email Address'}
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                        <Mail className="h-4 w-4" />
                      </span>
                      <input
                        type="email"
                        required
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        placeholder={authMode === 'admin' ? 'admin@maxcare.com' : 'patient@example.com'}
                        className="w-full bg-slate-50 text-slate-800 text-xs font-semibold py-3.5 pl-10 pr-3.5 rounded-none border border-slate-200 focus:bg-white focus:outline-none focus:border-blue-600 transition-all font-sans"
                        id="login-email"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider" htmlFor="login-password">
                      {authMode === 'admin' ? 'Operational Password Key' : 'Security Password'}
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                        <Lock className="h-4 w-4" />
                      </span>
                      <input
                        type="password"
                        required
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-slate-50 text-slate-800 text-xs py-3.5 pl-10 pr-3.5 rounded-none border border-slate-200 focus:bg-white focus:outline-none focus:border-blue-600 transition-all font-mono"
                        id="login-password"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className={`w-full py-3.5 text-white font-extrabold rounded-none text-xs uppercase tracking-widest cursor-pointer transition-all ${
                      authMode === 'admin' ? 'bg-rose-900 hover:bg-rose-955 shadow-lg shadow-rose-100' : 'bg-slate-905 bg-slate-900 hover:bg-blue-650'
                    }`}
                    id="login-submit-btn"
                  >
                    {authMode === 'admin' ? 'Authorize Operator Credentials' : 'Authenticate Access'}
                  </button>
                </form>
              ) : (
                /* REGISTRATION FORM */
                <form onSubmit={handleRegisterSubmit} className="space-y-4 text-left" id="portal-register-form">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider" htmlFor="reg-name">Legal Full Name <span className="text-rose-500">*</span></label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                        <User className="h-4 w-4" />
                      </span>
                      <input
                        type="text"
                        required
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                        placeholder="Jane Doe"
                        className="w-full bg-slate-50 text-slate-850 text-xs font-semibold py-3.5 pl-9 pr-3 rounded-none border border-slate-200 focus:bg-white focus:outline-none focus:border-blue-600 transition-all font-sans"
                        id="reg-name"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider" htmlFor="reg-dob">Date of Birth <span className="text-rose-500">*</span></label>
                      <input
                        type="date"
                        required
                        value={regDob}
                        onChange={(e) => setRegDob(e.target.value)}
                        className="w-full bg-slate-50 text-slate-850 text-xs font-semibold py-3.5 px-3 rounded-none border border-slate-200 focus:bg-white focus:outline-none focus:border-blue-600 transition-all font-sans cursor-pointer"
                        id="reg-dob"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider" htmlFor="reg-blood">Blood Group</label>
                      <select
                        value={regBlood}
                        onChange={(e) => setRegBlood(e.target.value)}
                        className="w-full bg-slate-50 text-slate-850 text-xs font-bold uppercase tracking-wider py-3.5 px-2.5 rounded-none border border-slate-200 focus:bg-white focus:outline-none focus:border-blue-600 transition-all cursor-pointer"
                        id="reg-blood"
                      >
                        <option value="O-Positive">O+</option>
                        <option value="O-Negative">O-</option>
                        <option value="A-Positive">A+</option>
                        <option value="A-Negative">A-</option>
                        <option value="B-Positive">B+</option>
                        <option value="AB-Positive">AB+</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider" htmlFor="reg-email">Active Email Address <span className="text-rose-500">*</span></label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                        <Mail className="h-4 w-4" />
                      </span>
                      <input
                        type="email"
                        required
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        placeholder="patient@gmail.com"
                        className="w-full bg-slate-50 text-slate-850 text-xs font-semibold py-3.5 pl-9 pr-3 rounded-none border border-slate-200 focus:bg-white focus:outline-none focus:border-blue-600 transition-all font-sans"
                        id="reg-email"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider" htmlFor="reg-phone">Contact Phone <span className="text-rose-500">*</span></label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                        <Phone className="h-4 w-4" />
                      </span>
                      <input
                        type="tel"
                        required
                        value={regPhone}
                        onChange={(e) => setRegPhone(e.target.value)}
                        placeholder="+1 (555) 234-5678"
                        className="w-full bg-slate-50 text-slate-850 text-xs font-semibold py-3.5 pl-9 pr-3 rounded-none border border-slate-200 focus:bg-white focus:outline-none focus:border-blue-600 transition-all font-sans"
                        id="reg-phone"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider" htmlFor="reg-address">Street Address</label>
                    <input
                      type="text"
                      value={regAddress}
                      onChange={(e) => setRegAddress(e.target.value)}
                      placeholder="Street, City, Zipcode (Optional)"
                      className="w-full bg-slate-50 text-slate-850 text-xs font-semibold py-3.5 px-3 rounded-none border border-slate-200 focus:bg-white focus:outline-none focus:border-blue-600 transition-all font-sans"
                      id="reg-address"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider" htmlFor="reg-password">Access Security Password <span className="text-rose-500">*</span></label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="Choose a safe password"
                      className="w-full bg-slate-50 text-slate-850 text-xs py-3.5 px-3 rounded-none border border-slate-200 focus:bg-white focus:outline-none focus:border-blue-600 transition-all font-sans"
                      id="reg-password"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-none text-xs uppercase tracking-widest cursor-pointer transition-all shadow-lg shadow-blue-100"
                    id="register-submit-btn"
                  >
                    Register Outpatient Record
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
