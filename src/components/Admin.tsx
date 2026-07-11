import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DEPARTMENTS, DOCTORS } from '../data';
import { 
  Calendar, Clock, User, Phone, Mail, FileText, 
  CheckCircle2, Lock, Shield, AlertCircle, Plus, 
  Search, SlidersHorizontal, Check, Trash2, X, RefreshCw 
} from 'lucide-react';
import { Appointment } from '../types';

export const Admin: React.FC = () => {
  const { 
    isAdminLoggedIn, 
    loginAdmin, 
    logoutAdmin, 
    appointments, 
    updateAppointmentStatus, 
    adminAddAppointment,
    showNotification
  } = useApp();

  // Admin login credentials state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);

  // Filter & Search states
  const [statusFilter, setStatusFilter] = useState<'All' | 'Confirmed' | 'Completed' | 'Cancelled'>('All');
  const [searchTerm, setSearchTerm] = useState('');

  // New Booking Creation form toggling & inputs
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [newPatientName, setNewPatientName] = useState('');
  const [newPatientEmail, setNewPatientEmail] = useState('');
  const [newPatientPhone, setNewPatientPhone] = useState('');
  const [newPatientDob, setNewPatientDob] = useState('');
  const [newDeptId, setNewDeptId] = useState('');
  const [newDoctorId, setNewDoctorId] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newTimeSlot, setNewTimeSlot] = useState('');
  const [newNotes, setNewNotes] = useState('');

  const handleAdminLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);

    if (!email || !password) {
      setLoginError('Complete administrator credentials to proceed.');
      return;
    }

    const result = await loginAdmin(email, password);
    if (!result.success) {
      setLoginError(result.error || 'Access denied. Security clearance mismatch.');
    }
  };

  const handleCreateAppointmentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!newPatientName || !newPatientEmail || !newPatientPhone || !newPatientDob || !newDeptId || !newDoctorId || !newDate || !newTimeSlot) {
      showNotification('Incomplete form. Admin clearance requires all fields.', 'error');
      return;
    }

    const aptData = {
      patientName: newPatientName,
      patientEmail: newPatientEmail,
      patientPhone: newPatientPhone,
      patientDob: newPatientDob,
      departmentId: newDeptId,
      doctorId: newDoctorId,
      date: newDate,
      timeSlot: newTimeSlot,
      notes: newNotes,
      status: 'Confirmed' as const,
      patientId: 'admin-scheduled'
    };

    await adminAddAppointment(aptData);
    
    // Reset Form Fields
    setIsAddingNew(false);
    setNewPatientName('');
    setNewPatientEmail('');
    setNewPatientPhone('');
    setNewPatientDob('');
    setNewDeptId('');
    setNewDoctorId('');
    setNewDate('');
    setNewTimeSlot('');
    setNewNotes('');
  };

  const handleDeptChange = (deptId: string) => {
    setNewDeptId(deptId);
    setNewDoctorId('');
  };

  const availableDoctors = DOCTORS.filter(d => d.departmentId === newDeptId);

  const timeSlots = [
    '08:30 AM', '10:00 AM', '11:30 AM', '02:00 PM', '03:30 PM', '05:00 PM'
  ];

  // Filtering list
  const filteredAppointments = appointments.filter((apt) => {
    const matchesStatus = statusFilter === 'All' || apt.status === statusFilter;
    const matchesSearch = 
      apt.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apt.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apt.patientEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (DEPARTMENTS.find(d => d.id === apt.departmentId)?.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (DOCTORS.find(d => d.id === apt.doctorId)?.name || '').toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  // Calculate Metrics
  const totalBookings = appointments.length;
  const activeBookings = appointments.filter(a => a.status === 'Confirmed').length;
  const completedBookings = appointments.filter(a => a.status === 'Completed').length;
  const cancelledBookings = appointments.filter(a => a.status === 'Cancelled').length;

  if (!isAdminLoggedIn) {
    return (
      <div id="admin-login-view" className="animate-fade-in font-sans min-h-screen bg-slate-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full bg-white p-8 border border-slate-205 shadow-xl text-left">
          <div className="text-center space-y-2 mb-8">
            <div className="bg-red-50 text-red-650 p-3 inline-block border border-red-101">
              <Shield className="h-8 w-8 text-rose-600" />
            </div>
            <h2 className="text-xl font-extrabold tracking-tight text-slate-900 uppercase">MaxCare Hospital Clinician Command</h2>
            <p className="text-xs text-slate-500">Security clearance authorization mandatory. Only credentialed hospital operators should execute access keys.</p>
          </div>

          {loginError && (
            <div className="bg-rose-50 border border-rose-100 p-3.5 mb-6 text-xs flex items-start space-x-2 text-rose-800">
              <AlertCircle className="h-4.5 w-4.5 text-rose-600 flex-shrink-0 mt-0.5" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleAdminLoginSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Clinician Authority Email</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Mail className="h-4 w-4" />
                </span>
                <input
                  type="email"
                  required
                  placeholder="e.g. administrator@maxcare.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 text-slate-800 text-xs font-semibold py-3.5 pl-10 pr-3.5 rounded-none border border-slate-200 focus:bg-white focus:outline-none focus:border-rose-600 font-sans"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Operational Password Key</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Lock className="h-4 w-4" />
                </span>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-50 text-slate-800 text-xs font-semibold py-3.5 pl-10 pr-3.5 rounded-none border border-slate-200 focus:bg-white focus:outline-none focus:border-rose-600 font-mono"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-slate-900 text-white font-extrabold text-xs uppercase tracking-widest hover:bg-rose-900 cursor-pointer transition-colors"
            >
              Authorize Clearance Keys
            </button>
          </form>

          <div className="text-center mt-6">
            <p className="text-[10px] text-slate-400 font-mono uppercase">Compliance logs logged under operator IP tracking.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div id="admin-dashboard-view" className="animate-fade-in font-sans min-h-screen bg-slate-50 py-12 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Admin Header */}
        <div className="bg-rose-950 p-6 sm:p-8 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border border-rose-900 relative overflow-hidden">
          <div className="absolute inset-0 bg-rose-900/10 pointer-events-none shadow-inner" />
          <div className="flex items-center space-x-4 relative z-10">
            <div className="bg-white text-rose-950 h-14 w-14 flex items-center justify-center font-black text-xl border border-rose-350">
              ADM
            </div>
            <div>
              <span className="block text-[10px] uppercase font-extrabold tracking-widest text-rose-300 font-mono">System Administrator Portal</span>
              <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight uppercase">Hospital Clinical Console</h1>
              <span className="text-xs text-rose-250">Terminal Session ID: <strong className="font-mono text-white text-xs">A-RAVI-SECURE</strong></span>
            </div>
          </div>

          <div className="flex items-center space-x-3 z-10">
            <button
              onClick={() => setIsAddingNew(true)}
              className="font-sans px-4 py-2.5 bg-white text-rose-900 hover:bg-rose-50 font-extrabold rounded-none text-xs sm:text-sm cursor-pointer transition-colors uppercase tracking-widest flex items-center space-x-1 border border-rose-100"
            >
              <Plus className="h-4 w-4" />
              <span>Create New Booking</span>
            </button>
            <button
              onClick={logoutAdmin}
              className="font-sans px-4 py-2.5 bg-rose-900 hover:bg-rose-850 text-rose-100 border border-rose-700 rounded-none text-xs sm:text-sm cursor-pointer transition-colors uppercase tracking-widest"
              id="admin-logout-btn"
            >
              Logoff System
            </button>
          </div>
        </div>

        {/* Diagnostic Metrics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="admin-clinical-metrics">
          <div className="bg-white border border-slate-200 p-5 rounded-none text-left">
            <span className="text-[10px] uppercase tracking-widest font-extrabold text-slate-400">Total Encounters</span>
            <div className="text-2xl font-black text-slate-900 font-mono mt-1">{totalBookings}</div>
          </div>
          <div className="bg-white border border-slate-200 p-5 rounded-none text-left">
            <span className="text-[10px] uppercase tracking-widest font-extrabold text-blue-500">Confirmed Slots</span>
            <div className="text-2xl font-black text-blue-600 font-mono mt-1">{activeBookings}</div>
          </div>
          <div className="bg-white border border-slate-200 p-5 rounded-none text-left">
            <span className="text-[10px] uppercase tracking-widest font-extrabold text-emerald-500">Service Finished</span>
            <div className="text-2xl font-black text-emerald-600 font-mono mt-1">{completedBookings}</div>
          </div>
          <div className="bg-white border border-slate-200 p-5 rounded-none text-left">
            <span className="text-[10px] uppercase tracking-widest font-extrabold text-rose-505">Revoked / Terminated</span>
            <div className="text-2xl font-black text-rose-600 font-mono mt-1">{cancelledBookings}</div>
          </div>
        </div>

        {/* Modal-style Dialog Frame to add New Booking */}
        {isAddingNew && (
          <div className="bg-white border border-rose-300 p-6 sm:p-10 space-y-6 animate-fade-in" id="admin-add-booking-container">
            <div className="flex justify-between items-center border-b border-slate-200 pb-3">
              <h3 className="text-sm uppercase tracking-widest font-extrabold text-slate-900 flex items-center space-x-2">
                <Plus className="h-5 w-5 text-rose-700" />
                <span>臨床システム (Scheduler Form) - Add New Clinical Booking</span>
              </h3>
              <button
                onClick={() => setIsAddingNew(false)}
                className="text-slate-400 hover:text-slate-950 p-1 bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <form onSubmit={handleCreateAppointmentSubmit} className="space-y-6">
              
              {/* Patient Basic Fields */}
              <div className="space-y-4">
                <span className="block text-xs uppercase tracking-widest font-extrabold text-rose-700">1. Outpatient Demographics & Bio-Data</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-slate-500">Legal First & Last Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={newPatientName}
                      onChange={(e) => setNewPatientName(e.target.value)}
                      className="w-full bg-slate-50 text-slate-800 text-xs font-semibold py-3 px-3 rounded-none border border-slate-200 focus:bg-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-slate-500">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="patient@gmail.com"
                      value={newPatientEmail}
                      onChange={(e) => setNewPatientEmail(e.target.value)}
                      className="w-full bg-slate-50 text-slate-800 text-xs font-semibold py-3 px-3 rounded-none border border-slate-200 focus:bg-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-slate-500">Contact Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="+1 (555) 234-5678"
                      value={newPatientPhone}
                      onChange={(e) => setNewPatientPhone(e.target.value)}
                      className="w-full bg-slate-50 text-slate-800 text-xs font-semibold py-3 px-3 rounded-none border border-slate-200 focus:bg-white font-mono"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-slate-500">Patient Date of Birth</label>
                    <input
                      type="date"
                      required
                      value={newPatientDob}
                      onChange={(e) => setNewPatientDob(e.target.value)}
                      className="w-full bg-slate-50 text-slate-800 text-xs py-3 px-3 rounded-none border border-slate-200 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* Department & Doctor */}
              <div className="space-y-4 pt-2">
                <span className="block text-xs uppercase tracking-widest font-extrabold text-rose-700">2. Medical Department Specialty</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-slate-500">Outpatient Department Track</label>
                    <select
                      required
                      value={newDeptId}
                      onChange={(e) => handleDeptChange(e.target.value)}
                      className="w-full bg-slate-50 text-slate-800 text-xs font-bold uppercase tracking-wider py-3.5 px-3 rounded-none border border-slate-200 cursor-pointer"
                    >
                      <option value="">-- Choose department --</option>
                      {DEPARTMENTS.map((dept) => (
                        <option key={dept.id} value={dept.id}>{dept.name.toUpperCase()} FACULTY</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-slate-500">Designated Specialty Physician</label>
                    <select
                      required
                      disabled={!newDeptId}
                      value={newDoctorId}
                      onChange={(e) => setNewDoctorId(e.target.value)}
                      className="w-full bg-slate-50 disabled:bg-slate-100 disabled:text-slate-400 text-slate-800 text-xs font-bold uppercase tracking-wider py-3.5 px-3 rounded-none border border-slate-200 cursor-pointer"
                    >
                      <option value="">-- Choose specialist --</option>
                      {availableDoctors.map((doc) => (
                        <option key={doc.id} value={doc.id}>
                          {doc.name.toUpperCase()} ({doc.title} - {doc.specialty.toUpperCase()})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Date & Time slots */}
              <div className="space-y-4 pt-2">
                <span className="block text-xs uppercase tracking-widest font-extrabold text-rose-700">3. Admission Date & Clinical Records</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-slate-500">Date of Consult</label>
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={newDate}
                      onChange={(e) => setNewDate(e.target.value)}
                      className="w-full bg-slate-50 text-slate-800 text-xs py-3 px-3 rounded-none border border-slate-200 cursor-pointer font-sans"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-slate-500">Choose Hour slot</label>
                    <div className="grid grid-cols-3 gap-1.5Packed gap-1.5">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setNewTimeSlot(slot)}
                          className={`py-2 px-1 rounded-none text-[10px] font-bold font-mono transition-all border cursor-pointer ${
                            newTimeSlot === slot
                              ? 'bg-rose-950 border-rose-950 text-white'
                              : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-650'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-1 pt-2">
                  <label className="text-[10px] uppercase font-bold text-slate-500">Operator Remarks / Diagnosis Intake Notes</label>
                  <textarea
                    rows={2}
                    placeholder="Enter diagnostic directives, clinical requests, or general consult notes."
                    value={newNotes}
                    onChange={(e) => setNewNotes(e.target.value)}
                    className="w-full bg-slate-50 text-slate-800 text-xs font-semibold py-3 px-3.5 rounded-none border border-slate-200 focus:bg-white"
                  />
                </div>
              </div>

              {/* Actions submit */}
              <div className="pt-4 border-t border-slate-200 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsAddingNew(false)}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs uppercase font-extrabold tracking-wider transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-slate-900 hover:bg-rose-900 text-white text-xs uppercase font-extrabold tracking-wider transition-colors shadow-lg"
                >
                  Confirm Operations Add
                </button>
              </div>

            </form>
          </div>
        )}

        {/* Master Consultations Table Frame */}
        <div className="bg-white border border-slate-200 p-6 sm:p-10 space-y-6" id="admin-appointments-ledger">
          
          {/* Header Controls */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 pb-4 border-b border-slate-205">
            <div>
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-900">Patient Encounters Database</h2>
              <p className="text-xs text-slate-550">Review, approve, complete, or terminate active outpatient scheduling vouchers.</p>
            </div>

            {/* Sub Tools Container */}
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              {/* Search */}
              <div className="relative flex-1 sm:w-64">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Search className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  placeholder="Query Patient, Doctor, ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-50 text-slate-800 text-xs font-semibold py-2.5 pl-9 pr-3 rounded-none border border-slate-200 focus:bg-white focus:outline-none focus:border-rose-900"
                />
              </div>

              {/* Filters */}
              <div className="flex border border-slate-200 bg-slate-50 p-1">
                {(['All', 'Confirmed', 'Completed', 'Cancelled'] as const).map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setStatusFilter(filter)}
                    className={`py-1.5 px-3 rounded-none text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      statusFilter === filter
                        ? 'bg-rose-950 text-white'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Table list */}
          {filteredAppointments.length === 0 ? (
            <div className="text-center py-16 text-slate-500 max-w-sm mx-auto">
              <SlidersHorizontal className="h-10 w-10 text-slate-300 mx-auto mb-3" />
              <h4 className="font-bold text-sm text-slate-850">No operational records found</h4>
              <p className="text-xs text-slate-450 mt-1">Try resetting filters or checking spelling metrics.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-left border-collapse" id="admin-appointments-table">
                <thead>
                  <tr className="border-b border-slate-200 text-[10px] uppercase tracking-widest font-extrabold text-slate-400">
                    <th className="py-3 px-4">Voucher ID</th>
                    <th className="py-3 px-4">Patient Profile</th>
                    <th className="py-3 px-4">Specialist/Faculty</th>
                    <th className="py-3 px-4">Schedule Details</th>
                    <th className="py-3 px-4">Intake Status</th>
                    <th className="py-3 px-4 text-right">Operational Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs text-slate-700">
                  {filteredAppointments.map((apt) => {
                    const deptObj = DEPARTMENTS.find(d => d.id === apt.departmentId);
                    const docObj = DOCTORS.find(d => d.id === apt.doctorId);

                    return (
                      <tr key={apt.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="py-4 px-4 font-mono font-bold text-rose-900 whitespace-nowrap">
                          {apt.id.toUpperCase()}
                        </td>
                        <td className="py-4 px-4">
                          <span className="block font-bold text-slate-900">{apt.patientName}</span>
                          <span className="block text-[10px] text-slate-400 font-sans">{apt.patientEmail} • {apt.patientPhone}</span>
                          <span className="block text-[9px] text-slate-400 font-mono">DOB: {apt.patientDob}</span>
                        </td>
                        <td className="py-4 px-4">
                          <span className="block font-semibold text-slate-850">{docObj?.name || 'Assigned specialist'}</span>
                          <span className="block text-[9px] text-slate-400 font-mono uppercase">{deptObj?.name} faculty</span>
                        </td>
                        <td className="py-4 px-4 font-mono">
                          <div className="font-bold text-slate-800">{apt.date}</div>
                          <div className="text-[10px] text-slate-400">{apt.timeSlot}</div>
                        </td>
                        <td className="py-4 px-4">
                          <span className={`inline-block font-bold text-[9px] uppercase tracking-widest px-2 py-0.5 rounded-none border ${
                            apt.status === 'Confirmed'
                              ? 'bg-blue-50 border-blue-100 text-blue-700'
                              : apt.status === 'Completed'
                              ? 'bg-slate-900 border-slate-900 text-white'
                              : 'bg-rose-50 border-rose-100 text-rose-700'
                          }`}>
                            {apt.status}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex space-x-2">
                            {apt.status === 'Confirmed' && (
                              <>
                                <button
                                  onClick={() => updateAppointmentStatus(apt.id, 'Completed')}
                                  title="Mark Completed"
                                  className="p-1.5 bg-emerald-50 text-emerald-700 border border-emerald-100 hover:bg-emerald-100 cursor-pointer"
                                >
                                  <Check className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  onClick={() => updateAppointmentStatus(apt.id, 'Cancelled')}
                                  title="Cancel Appointment"
                                  className="p-1.5 bg-rose-50 text-rose-700 border border-rose-101 hover:bg-rose-100 cursor-pointer"
                                >
                                  <X className="h-3.5 w-3.5" />
                                </button>
                              </>
                            )}

                            {apt.status === 'Cancelled' && (
                              <button
                                onClick={() => updateAppointmentStatus(apt.id, 'Confirmed')}
                                title="Re-confirm Appointment"
                                className="p-1.5 bg-blue-50 text-blue-700 border border-blue-101 hover:bg-blue-100 cursor-pointer"
                              >
                                <RefreshCw className="h-3.5 w-3.5" />
                              </button>
                            )}

                            {apt.status === 'Completed' && (
                              <span className="text-[10px] text-slate-400 italic">No actions</span>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
