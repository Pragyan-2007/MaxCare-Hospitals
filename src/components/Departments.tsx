import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { DEPARTMENTS, DOCTORS } from '../data';
import { Heart, Brain, Baby, Activity, Stethoscope, Flame, Calendar, ChevronRight, Users, CheckCircle2 } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<any>> = {
  Heart,
  Brain,
  Baby,
  Activity,
  Stethoscope,
  Flame
};

export const Departments: React.FC = () => {
  const { 
    selectedDepartmentId, 
    setSelectedDepartmentId, 
    setSelectedDoctorId, 
    setCurrentView 
  } = useApp();

  const [activeTabId, setActiveTabId] = useState<string>(DEPARTMENTS[0].id);

  // Synchronize active tab if a department was pre-selected from other components (like Home page)
  useEffect(() => {
    if (selectedDepartmentId) {
      setActiveTabId(selectedDepartmentId);
      // Optional: Clear selection once synchronized to avoid stale state later
      setSelectedDepartmentId(null);
    }
  }, [selectedDepartmentId]);

  const activeDept = DEPARTMENTS.find(d => d.id === activeTabId) || DEPARTMENTS[0];
  const activeDoctors = DOCTORS.filter(doc => doc.departmentId === activeTabId);

  const handleBookDepartment = (deptId: string) => {
    setSelectedDepartmentId(deptId);
    setSelectedDoctorId(null); // book for general department
    setCurrentView('booking');
  };

  const handleBookDoctor = (docId: string, deptId: string) => {
    setSelectedDepartmentId(deptId);
    setSelectedDoctorId(docId);
    setCurrentView('booking');
  };

  return (
    <div id="departments-view" className="animate-fade-in font-sans">
      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-16 text-left relative" id="dept-header">
        <div className="absolute inset-0 bg-blue-950/20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-xs uppercase tracking-widest font-bold text-blue-400 block mb-2 font-mono">Specialized Faculties</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white uppercase">
            Medical Departments <span className="text-blue-400">& Services</span>
          </h1>
          <p className="mt-4 text-slate-450 text-sm sm:text-base max-w-2xl leading-relaxed">
            Our specialized centers integrate advanced pathology, modern imaging, and exceptional outpatient consulting to map reliable routes of recovery.
          </p>
        </div>
      </section>

      {/* Main interactive directory */}
      <section className="py-12 bg-slate-50" id="dept-interactive-directory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Sidebar selection tabs */}
            <div className="lg:col-span-4 bg-white p-4 rounded-none border border-slate-200 shadow-none space-y-1.5" id="dept-tab-list">
              <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest px-3 mb-3 text-left">
                Select Department
              </span>
              {DEPARTMENTS.map((dept) => {
                const IconComponent = iconMap[dept.iconName] || Stethoscope;
                const isActive = activeTabId === dept.id;
                return (
                  <button
                    key={dept.id}
                    onClick={() => setActiveTabId(dept.id)}
                    className={`w-full flex items-center justify-between p-3.5 rounded-none cursor-pointer transition-all border text-left ${
                      isActive 
                        ? 'bg-blue-600 text-white border-blue-600 shadow-sm' 
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:text-slate-950'
                    }`}
                    id={`dept-tab-${dept.id}`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-none ${isActive ? 'bg-blue-500 text-white' : 'bg-slate-50 text-slate-600'}`}>
                        <IconComponent className="h-4 w-4" />
                      </div>
                      <span className="font-bold text-xs uppercase tracking-wider">{dept.name}</span>
                    </div>
                    <ChevronRight className={`h-4 w-4 transition-transform ${isActive ? 'translate-x-0.5' : 'text-slate-400'}`} />
                  </button>
                );
              })}
            </div>

            {/* Department detail panel */}
            <div className="lg:col-span-8 space-y-6" id="dept-detail-panel">
              {/* Core Description Card */}
              <div className="bg-white rounded-none border border-slate-202 p-8 shadow-none text-left relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50/20 rounded-none blur-2xl pointer-events-none" />
                
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight uppercase flex items-center space-x-2.5">
                  <span>{activeDept.name} Division</span>
                </h2>
                
                <p className="mt-4 text-slate-500 leading-relaxed text-xs sm:text-sm">
                  {activeDept.longDescription}
                </p>

                {/* Services list */}
                <div className="mt-8">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
                    Offered Services & Procedures
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeDept.services.map((service, index) => (
                      <div key={index} className="flex items-start space-x-2.5 text-slate-700">
                        <CheckCircle2 className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                        <span className="text-xs sm:text-sm">{service}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Primary CTA */}
                <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                  <div className="text-left">
                    <span className="block text-xs uppercase tracking-widest text-slate-400 font-bold">Immediate Availability</span>
                    <span className="text-xs text-slate-500 font-medium">Schedule consultations with doctors of this division online.</span>
                  </div>
                  <button
                    onClick={() => handleBookDepartment(activeDept.id)}
                    className="w-full sm:w-auto font-sans inline-flex items-center justify-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-widest rounded-none cursor-pointer transition-all"
                    id={`active-dept-book-btn-${activeDept.id}`}
                  >
                    <Calendar className="h-4 w-4" />
                    <span>Book consulting</span>
                  </button>
                </div>
              </div>

              {/* Department Doctors Card */}
              <div className="bg-white rounded-none border border-slate-202 p-8 shadow-none text-left">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center space-x-2">
                      <Users className="h-4.5 w-4.5 text-blue-600" />
                      <span>Specialists of {activeDept.name}</span>
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">Click doctor details or select to reserve a direct time slot.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {activeDoctors.map((doc) => (
                    <div 
                      key={doc.id} 
                      className="border border-slate-200 rounded-none p-5 bg-slate-50/50 hover:bg-white transition-all flex flex-col justify-between"
                      id={`dept-doc-${doc.id}`}
                    >
                      <div className="flex space-x-4">
                        <img 
                          src={doc.imageUrl} 
                          alt={doc.name} 
                          className="w-16 h-16 rounded-none object-cover border border-slate-200 grayscale hover:grayscale-0 transition-all"
                          referrerPolicy="no-referrer"
                        />
                        <div className="text-left space-y-0.5">
                          <h4 className="font-bold text-xs sm:text-sm text-slate-900 leading-tight uppercase tracking-tight">{doc.name}</h4>
                          <span className="block text-[10px] text-blue-600 font-bold uppercase tracking-wide">{doc.title}</span>
                          <span className="block text-[11px] font-mono text-slate-400">{doc.specialty}</span>
                          <span className="block text-[11px] text-slate-500 mt-1">{doc.experience} Yrs experience</span>
                        </div>
                      </div>
                      
                      <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center">
                        <span className="text-[10px] font-bold text-slate-450 uppercase tracking-widest font-mono">
                          DAYS: {doc.availability.join(', ')}
                        </span>
                        <button
                          onClick={() => handleBookDoctor(doc.id, activeDept.id)}
                          className="font-sans px-3 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-105 rounded-none text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-colors"
                        >
                          Book Slot
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>
    </div>
  );
};
