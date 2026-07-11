import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { DEPARTMENTS, DOCTORS } from '../data';
import { Calendar, Clock, User, Phone, Mail, FileText, CheckCircle2, Lock, Shield, AlertCircle } from 'lucide-react';
import { Appointment } from '../types';

export const Booking: React.FC = () => {
  const { 
    currentPatient, 
    addAppointment, 
    loginPatient,
    registerPatient,
    selectedDepartmentId, 
    setSelectedDepartmentId,
    selectedDoctorId,
    setSelectedDoctorId,
    setCurrentView,
    showNotification
  } = useApp();

  // Booking Form states
  const [deptId, setDeptId] = useState('');
  const [doctorId, setDoctorId] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [notes, setNotes] = useState('');

  // Inline sign in/up states for unauthenticated guests
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regDob, setRegDob] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regBlood, setRegBlood] = useState('O-Positive');
  const [regAddress, setRegAddress] = useState('');
  const [errorText, setErrorText] = useState<string | null>(null);

  // Receipt voucher state after booking
  const [lastBookedApt, setLastBookedApt] = useState<Appointment | null>(null);

  // Synchronize dynamic selections from routing
  useEffect(() => {
    if (selectedDepartmentId) {
      setDeptId(selectedDepartmentId);
      setSelectedDepartmentId(null);
    }
  }, [selectedDepartmentId]);

  useEffect(() => {
    if (selectedDoctorId) {
      const doc = DOCTORS.find(d => d.id === selectedDoctorId);
      if (doc) {
        setDeptId(doc.departmentId);
        setDoctorId(doc.id);
      }
      setSelectedDoctorId(null);
    }
  }, [selectedDoctorId]);

  // Handle department change: reset doctor selection unless doctor belongs to newly selected department
  const handleDeptChange = (newDeptId: string) => {
    setDeptId(newDeptId);
    setDoctorId('');
  };

  const filteredDoctors = DOCTORS.filter((doc) => doc.departmentId === deptId);

  const timeSlots = [
    '08:30 AM',
    '10:00 AM',
    '11:30 AM',
    '02:00 PM',
    '03:30 PM',
    '05:00 PM'
  ];

  // Inline submit handlers for patients who need to authenticate first
  const handleInlineLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText(null);
    if (!loginEmail || !loginPassword) {
      setErrorText('Please enter your email and password to log in.');
      return;
    }
    const result = await loginPatient(loginEmail, loginPassword);
    if (!result.success) {
      setErrorText(result.error || 'Authentication failed. Please verify credentials.');
    } else {
      showNotification('Successfully logged in! You can now choose your appointment.', 'success');
    }
  };

  const handleInlineRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText(null);
    if (!regName || !regEmail || !regPhone || !regDob || !regPassword) {
      setErrorText('Please fill out all required fields marked with an asterisk.');
      return;
    }

    if (regPassword.length < 6) {
      setErrorText('Access password must be at least 6 characters long.');
      return;
    }

    const patientData = {
      name: regName,
      email: regEmail,
      phone: regPhone,
      dob: regDob,
      bloodGroup: regBlood,
      address: regAddress || undefined
    };

    const result = await registerPatient(patientData, regPassword);
    if (!result.success) {
      setErrorText(result.error || 'Registering patient profile failed.');
    } else {
      showNotification('Patient profile configured! Proceed with doctor schedule.', 'success');
    }
  };

  const handleBookNowSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentPatient) {
      showNotification('Please authenticate your patient profile before booking.', 'error');
      return;
    }

    if (!deptId || !doctorId || !date || !timeSlot) {
      showNotification('Please fill out all required fields to complete your clinical booking.', 'error');
      return;
    }

    const aptData = {
      patientName: currentPatient.name,
      patientEmail: currentPatient.email,
      patientPhone: currentPatient.phone,
      patientDob: currentPatient.dob,
      departmentId: deptId,
      doctorId,
      date,
      timeSlot,
      notes,
      patientId: currentPatient.id
    };

    console.log(aptData,"testing")

    const createdAppointment = await addAppointment(aptData);
    setLastBookedApt(createdAppointment);

    // Reset temporary schedule details
    setNotes('');
    setTimeSlot('');
    setDate('');
  };

  const selectedDepartmentObj = DEPARTMENTS.find(d => d.id === lastBookedApt?.departmentId);
  const selectedDoctorObj = DOCTORS.find(d => d.id === lastBookedApt?.doctorId);

  return (
    <div id="booking-view" className="animate-fade-in font-sans py-12 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        
        {/* Receipt Voucher view if booking is finished */}
        {lastBookedApt ? (
          <div className="bg-white rounded-none border border-slate-200 shadow-none p-8 sm:p-12 text-center text-slate-800 max-w-2xl mx-auto" id="booking-voucher-receipt">
            <div className="bg-blue-50 text-blue-600 p-4 rounded-none inline-flex items-center justify-center mb-6 border border-blue-105">
              <CheckCircle2 className="h-10 w-10 animate-pulse" />
            </div>

            <span className="block text-xs font-bold text-blue-600 uppercase tracking-widest">Consultation Confirmed</span>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 uppercase mt-2">Appointment Secured Successfully</h2>
            <p className="text-slate-500 text-xs mt-2 max-w-md mx-auto leading-relaxed">
              Your consultation is successfully recorded inside MaxCare Clinical Scheduling. Below is your outpatient admission e-voucher.
            </p>

            {/* Voucher Body */}
            <div className="border border-slate-200 rounded-none bg-slate-50/50 p-6 text-left space-y-4 my-8">
              <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                <span className="text-xs uppercase font-extrabold tracking-widest text-slate-400">Voucher ID :</span>
                <span className="font-mono text-xs sm:text-sm font-bold text-slate-800 text-right">{lastBookedApt.id.toUpperCase()}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[11px] uppercase tracking-wider font-semibold">
                <div>
                  <span className="block text-[8px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Patient Name</span>
                  <span className="font-semibold text-slate-800 text-xs sm:text-sm">{lastBookedApt.patientName}</span>
                </div>
                <div>
                  <span className="block text-[8px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Medical Record ID</span>
                  <span className="font-semibold font-mono text-slate-700 text-xs sm:text-sm">
                    {currentPatient?.medicalRecordNumber || 'MC-OUT-TEMP'}
                  </span>
                </div>
                <div>
                  <span className="block text-[8px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Department Faculty</span>
                  <span className="font-semibold text-slate-850 text-xs sm:text-sm">{selectedDepartmentObj?.name || 'General Consulting'}</span>
                </div>
                <div>
                  <span className="block text-[8px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Assigned Clinician</span>
                  <span className="font-semibold text-slate-850 text-xs sm:text-sm">{selectedDoctorObj?.name || 'Any Available specialist'}</span>
                </div>
                <div>
                  <span className="block text-[8px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Date of Consult</span>
                  <span className="font-semibold text-slate-700 text-xs sm:text-sm">{lastBookedApt.date}</span>
                </div>
                <div>
                  <span className="block text-[8px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Admission Time</span>
                  <span className="font-semibold text-slate-700 text-xs sm:text-sm">{lastBookedApt.timeSlot}</span>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-4 text-[11px] text-slate-500 space-y-2 leading-relaxed">
                <span className="block text-[8px] font-bold text-slate-400 uppercase tracking-widest">Instructions on Arrival:</span>
                <ul className="list-disc pl-4 space-y-1">
                  <li>Please arrive 15 minutes before your slot to secure administrative logs.</li>
                  <li>In healthcare compliance, carry a picture ID and any relevant health history catalogs.</li>
                  <li>In the event of an emergency, reschedule or dial <strong>(555) 911-CARE</strong>.</li>
                </ul>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setCurrentView('portal')}
                className="font-sans px-6 py-3 bg-slate-900 hover:bg-slate-950 text-white font-extrabold text-xs uppercase tracking-widest rounded-none cursor-pointer transition-all"
                id="voucher-dashboard-redirect-btn"
              >
                Go to Patient Dashboard
              </button>
              <button
                onClick={() => setLastBookedApt(null)}
                className="font-sans px-6 py-3 bg-white text-blue-700 border border-slate-200 hover:bg-blue-50 font-extrabold tracking-widest text-xs uppercase rounded-none cursor-pointer transition-all"
                id="voucher-book-another-btn"
              >
                Schedule Another Visit
              </button>
            </div>
          </div>
        ) : !currentPatient ? (
          /* Enforced Inline Auth Portal if not logged in to satisfy specific booking requirement */
          <div className="max-w-md mx-auto text-left animate-fade-in" id="booking-force-auth">
            <div className="bg-white rounded-none border border-slate-202 p-6 sm:p-8 space-y-6 shadow-none">
              
              <div className="text-center space-y-1">
                <div className="bg-blue-50 text-blue-600 p-2.5 rounded-none inline-flex items-center justify-center mb-2 border border-blue-105">
                  <Shield className="h-7 w-7" />
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-950 tracking-tight uppercase">Patient Access Required</h2>
                <p className="text-xs text-slate-400">Please sign in or configure a patient profile before scheduling an appointment.</p>
              </div>

              {/* Secure tabs */}
              <div className="flex border border-slate-200 bg-slate-50 p-1 rounded-none">
                <button
                  onClick={() => { setAuthMode('login'); setErrorText(null); }}
                  className={`flex-1 py-2 text-center rounded-none text-xs font-bold cursor-pointer transition-all uppercase tracking-widest ${
                    authMode === 'login' ? 'bg-white text-slate-900 border border-slate-205 shadow-sm' : 'text-slate-500 hover:text-slate-900'
                  }`}
                  id="tab-toggle-booking-login"
                >
                  Sign In
                </button>
                <button
                  onClick={() => { setAuthMode('register'); setErrorText(null); }}
                  className={`flex-1 py-2 text-center rounded-none text-xs font-bold cursor-pointer transition-all uppercase tracking-widest ${
                    authMode === 'register' ? 'bg-white text-slate-900 border border-slate-205 shadow-sm' : 'text-slate-500 hover:text-slate-900'
                  }`}
                  id="tab-toggle-booking-register"
                >
                  Create Profile
                </button>
              </div>

              {authMode === 'login' && (
                <div className="bg-slate-50 border border-slate-200 text-slate-700 p-3 rounded-none text-[10px] space-y-1 font-semibold uppercase tracking-wider">
                  <span className="font-extrabold block text-slate-900 text-[10px] tracking-widest text-blue-600">💡 Demo Patient Credentials:</span>
                  <p className="font-mono leading-none lowercase">Email: <strong className="font-bold text-slate-800 font-mono">patient@example.com</strong></p>
                  <p className="font-mono leading-none lowercase">Password: <strong className="font-bold text-slate-800 font-mono">password123</strong></p>
                </div>
              )}

              {authMode === 'register' && (
                <div className="bg-amber-50 border border-amber-200 text-amber-900 p-3 rounded-none text-[10.5px] space-y-1 leading-normal">
                  <span className="font-extrabold block text-amber-800 text-[10px] tracking-widest uppercase mb-1">⚠️ IMPORTANT CLOUD SYNC:</span>
                  <p className="text-amber-850">To save patients and appointments directly to Firestore instead of offline fallback storage, please enable <strong>Email/Password</strong> provider in your Firebase project <strong>helical-lore-607pf</strong>.</p>
                  <p className="font-mono text-[9px] text-amber-700 mt-1 leading-normal">
                    Go to: <strong className="text-amber-800 font-extrabold font-mono">Firebase Console</strong> &gt; Authentication &gt; Sign-in method &gt; Enable <strong>Email/Password</strong>
                  </p>
                </div>
              )}

              {errorText && (
                <div className="bg-rose-50 border border-rose-100 text-rose-800 p-3 rounded-none text-xs flex items-start space-x-2">
                  <AlertCircle className="h-4 w-4 text-rose-600 mt-0.5 flex-shrink-0" />
                  <span>{errorText}</span>
                </div>
              )}

              {authMode === 'login' ? (
                <form onSubmit={handleInlineLogin} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                        <Mail className="h-4 w-4" />
                      </span>
                      <input
                        type="email"
                        required
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        placeholder="patient@example.com"
                        className="w-full bg-slate-50 text-slate-800 text-xs font-semibold py-3 pl-10 pr-3 rounded-none border border-slate-200 focus:bg-white focus:outline-none focus:border-blue-600 transition-all font-sans"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Password</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                        <Lock className="h-4 w-4" />
                      </span>
                      <input
                        type="password"
                        required
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-slate-50 text-slate-800 text-xs py-3 pl-10 pr-3 rounded-none border border-slate-200 focus:bg-white focus:outline-none focus:border-blue-600 transition-all font-mono"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-slate-900 hover:bg-blue-600 text-white font-extrabold rounded-none text-xs uppercase tracking-widest cursor-pointer transition-all"
                  >
                    Authenticate & Schedule
                  </button>
                </form>
              ) : (
                <form onSubmit={handleInlineRegister} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Full Legal Name <span className="text-rose-500">*</span></label>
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
                        className="w-full bg-slate-50 text-slate-800 text-xs font-semibold py-3 pl-9 pr-3 rounded-none border border-slate-200 focus:bg-white focus:outline-none focus:border-blue-600 transition-all font-sans"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Date of Birth <span className="text-rose-500">*</span></label>
                      <input
                        type="date"
                        required
                        value={regDob}
                        onChange={(e) => setRegDob(e.target.value)}
                        className="w-full bg-slate-50 text-slate-800 text-xs font-semibold py-3 px-3 rounded-none border border-slate-200 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Blood Group</label>
                      <select
                        value={regBlood}
                        onChange={(e) => setRegBlood(e.target.value)}
                        className="w-full bg-slate-50 text-slate-800 text-xs font-bold py-3 px-2 rounded-none border border-slate-200"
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
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Email Address <span className="text-rose-500">*</span></label>
                    <input
                      type="email"
                      required
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="patient@gmail.com"
                      className="w-full bg-slate-50 text-slate-800 text-xs font-semibold py-3 px-3 rounded-none border border-slate-200"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Contact Phone <span className="text-rose-500">*</span></label>
                    <input
                      type="tel"
                      required
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      placeholder="+1 (555) 234-5678"
                      className="w-full bg-slate-50 text-slate-800 text-xs font-semibold py-3 px-3 rounded-none border border-slate-200"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Street Address</label>
                    <input
                      type="text"
                      value={regAddress}
                      onChange={(e) => setRegAddress(e.target.value)}
                      placeholder="Optional"
                      className="w-full bg-slate-50 text-slate-800 text-xs font-semibold py-3 px-3 rounded-none border border-slate-200"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Choose Password <span className="text-rose-500">*</span></label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      className="w-full bg-slate-50 text-slate-800 text-xs py-3 px-3 rounded-none border border-slate-200 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-none text-xs uppercase tracking-widest cursor-pointer transition-all"
                  >
                    Configure Profile & Schedule
                  </button>
                </form>
              )}
            </div>
          </div>
        ) : (
          /* Main Specialist Scheduler Form Card */
          <div className="bg-white rounded-none border border-slate-202 p-0 shadow-none overflow-hidden text-left" id="booking-main-card">
            
            {/* Top Indicator banner */}
            <div className="bg-slate-900 text-white p-6 sm:p-8 flex justify-between items-center relative">
              <div className="space-y-1 relative z-10">
                <span className="text-[10px] uppercase tracking-widest font-bold text-blue-400">Outpatient Scheduler Approved</span>
                <h2 className="text-lg sm:text-xl font-extrabold tracking-tight uppercase">Reserve Specialist Schedule</h2>
                <p className="text-xs text-slate-400">Authenticated as: <strong className="text-blue-400">{currentPatient.name}</strong> • Record: <strong className="font-mono">{currentPatient.medicalRecordNumber}</strong></p>
              </div>
            </div>

            {/* Main Form Body */}
            <form onSubmit={handleBookNowSubmit} className="p-6 sm:p-10 space-y-8">
              
              {/* Patient Badge summary info */}
              <div className="bg-blue-50/50 p-4 border border-blue-102 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="text-xs space-y-1 text-slate-700">
                  <p><strong>Clinician Name:</strong> {currentPatient.name}</p>
                  <p><strong>Registered Email:</strong> {currentPatient.email} | <strong>Phone Number:</strong> {currentPatient.phone}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setCurrentView('portal')}
                  className="px-3.5 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-[10px] font-bold uppercase tracking-widest cursor-pointer text-slate-700 transition-colors"
                >
                  Edit Profile in Portal
                </button>
              </div>

              {/* Specialist Configuration */}
              <div className="space-y-4">
                <h3 className="text-xs uppercase tracking-widest font-extrabold text-slate-400 border-b border-slate-200 pb-2">
                  1. Clinical Faculty & Medical Specialist Selection
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Department select */}
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider" htmlFor="apt-dept-select">
                      Outpatient Department <span className="text-rose-500">*</span>
                    </label>
                    <select
                      required
                      value={deptId}
                      onChange={(e) => handleDeptChange(e.target.value)}
                      className="w-full bg-slate-50 text-slate-850 text-xs font-bold uppercase tracking-wider py-3.5 px-3.5 rounded-none border border-slate-200 focus:bg-white focus:outline-none focus:border-blue-600 transition-all cursor-pointer"
                      id="apt-dept-select"
                    >
                      <option value="">-- Choose department --</option>
                      {DEPARTMENTS.map((dept) => (
                        <option key={dept.id} value={dept.id}>{dept.name.toUpperCase()} FACULTY</option>
                      ))}
                    </select>
                  </div>

                  {/* Doctor select (dependent on department) */}
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider" htmlFor="apt-doc-select">
                      Dedicated Specialist Consultant <span className="text-rose-500">*</span>
                    </label>
                    <select
                      required
                      disabled={!deptId}
                      value={doctorId}
                      onChange={(e) => setDoctorId(e.target.value)}
                      className="w-full bg-slate-50 disabled:bg-slate-100 disabled:text-slate-400 text-slate-850 text-xs font-bold uppercase tracking-wider py-3.5 px-3.5 rounded-none border border-slate-200 focus:bg-white focus:outline-none focus:border-blue-600 transition-all cursor-pointer"
                      id="apt-doc-select"
                    >
                      <option value="">-- Select specialist --</option>
                      {filteredDoctors.map((doc) => (
                        <option key={doc.id} value={doc.id}>
                          {doc.name.toUpperCase()} ({doc.title} - {doc.specialty.toUpperCase()})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Dates & Hours selection */}
              <div className="space-y-4">
                <h3 className="text-xs uppercase tracking-widest font-extrabold text-slate-400 border-b border-slate-200 pb-2">
                  2. Admission Timeline & Symptom Notes
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Select Date */}
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider" htmlFor="apt-date-select">
                      Appointment Date <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]} 
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-slate-50 text-slate-800 text-xs font-semibold py-3.5 px-3.5 rounded-none border border-slate-200 focus:bg-white focus:outline-none focus:border-blue-600 transition-all cursor-pointer font-sans"
                      id="apt-date-select"
                    />
                  </div>

                  {/* Select Timeslot */}
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider" htmlFor="apt-time-select">
                      Available Time Hour <span className="text-rose-500">*</span>
                    </label>
                    <div className="grid grid-cols-3 gap-1.5" id="apt-time-grid">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTimeSlot(slot)}
                          className={`py-2 px-1 rounded-none text-[10px] font-bold font-mono transition-all border cursor-pointer ${
                            timeSlot === slot
                              ? 'bg-blue-600 border-blue-600 text-white'
                              : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-650'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Patient Notes text area */}
                <div className="space-y-1.5 pt-2">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider" htmlFor="apt-patient-notes">
                    Outpatient Symptoms / Consultation request reasons <span className="text-slate-400">(Optional)</span>
                  </label>
                  <div className="relative">
                    <span className="absolute top-3.5 left-3.5 text-slate-400">
                      <FileText className="h-4 w-4" />
                    </span>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Seeking routine annual physical review, cardiovascular endurance evaluation, following up on joint tightness."
                      className="w-full bg-slate-50 text-slate-800 text-xs font-semibold py-3.5 pl-11 pr-3.5 rounded-none border border-slate-200 focus:bg-white focus:outline-none focus:border-blue-600 transition-all font-sans"
                      id="apt-patient-notes"
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide leading-relaxed text-left sm:max-w-md">
                  By securing a consultation you register for outpatient admissions. Notification logs are updated in real-time.
                </span>
                <button
                  type="submit"
                  className="w-full sm:w-auto font-sans inline-flex items-center justify-center space-x-1.5 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-none text-xs uppercase tracking-widest cursor-pointer transition-all shadow-lg shadow-blue-100"
                  id="clinical-booking-submit-btn"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Secure Consultation Voucher</span>
                </button>
              </div>

            </form>
          </div>
        )}

      </div>
    </div>
  );
};
