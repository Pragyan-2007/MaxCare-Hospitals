import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DOCTORS, DEPARTMENTS } from '../data';
import { Search, Star, Calendar, Clock, Heart, Award, Filter } from 'lucide-react';

export const Doctors: React.FC = () => {
  const { setSelectedDoctorId, setSelectedDepartmentId, setCurrentView } = useApp();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDeptFilter, setSelectedDeptFilter] = useState('all');

  const filteredDoctors = DOCTORS.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          doc.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doc.bio.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesDept = selectedDeptFilter === 'all' || doc.departmentId === selectedDeptFilter;
    
    return matchesSearch && matchesDept;
  });

  const handleBookDoctor = (docId: string, deptId: string) => {
    setSelectedDoctorId(docId);
    setSelectedDepartmentId(deptId);
    setCurrentView('booking');
  };

  return (
    <div id="doctors-view" className="animate-fade-in font-sans">
      {/* Page Header */}
      <section className="bg-slate-900 text-white py-16 text-left relative" id="doctors-header">
        <div className="absolute inset-0 bg-blue-950/20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-xs uppercase tracking-widest font-bold text-blue-400 block mb-2 font-mono">MaxCare Clinical Faculty</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white uppercase">
            Meet Our Specialist <span className="text-blue-400">Doctors</span>
          </h1>
          <p className="mt-4 text-slate-350 text-xs sm:text-sm max-w-2xl leading-relaxed">
            Leading researchers, board-certified surgeons, and compassionate clinical specialists collaborating daily to solve complex medical needs with geometric-like care.
          </p>
        </div>
      </section>

      {/* Directory Searches & Controls */}
      <section className="py-8 bg-slate-50 border-b border-slate-200" id="doctors-search-filters">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-none border border-slate-200 p-5 shadow-none flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full md:max-w-md">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                <Search className="h-4 w-4" />
              </span>
              <input
                type="text"
                placeholder="Search doctors by name, specialty, or treatment keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 text-slate-850 placeholder-slate-400 text-xs py-3.5 pl-11 pr-4 rounded-none border border-slate-200 focus:bg-white focus:outline-none focus:border-blue-600 transition-all font-semibold uppercase tracking-wider"
                id="doctor-directory-search"
              />
            </div>

            {/* Department Filters Dropdown */}
            <div className="flex items-center space-x-2.5 w-full md:w-auto">
              <span className="text-slate-400 flex items-center text-xs font-bold uppercase tracking-wide">
                <Filter className="h-4 w-4 mr-1 text-slate-450" />
                <span>Department :</span>
              </span>
              <select
                value={selectedDeptFilter}
                onChange={(e) => setSelectedDeptFilter(e.target.value)}
                className="w-full md:w-56 bg-slate-50 text-slate-800 text-xs font-bold uppercase tracking-wider py-3.5 px-3.5 rounded-none border border-slate-200 outline-none focus:bg-white focus:border-blue-600 transition-all"
                id="doc-dept-filter-select"
              >
                <option value="all">All Specialties</option>
                {DEPARTMENTS.map((dept) => (
                  <option key={dept.id} value={dept.id}>{dept.name.toUpperCase()}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Profiles Grid */}
      <section className="py-12 bg-slate-50/50" id="doctors-profiles-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {filteredDoctors.length === 0 ? (
            <div className="bg-white rounded-none border border-slate-200 py-16 px-6 text-center shadow-none max-w-lg mx-auto">
              <Award className="h-12 w-12 text-slate-350 mx-auto mb-4" />
              <h3 className="text-slate-900 font-bold text-sm uppercase tracking-wider">No doctors found</h3>
              <p className="text-slate-550 text-xs mt-1">Please try modifying your keywords or selecting a different specialty filter.</p>
              <button 
                onClick={() => { setSearchQuery(''); setSelectedDeptFilter('all'); }}
                className="mt-6 px-4 py-2.5 bg-slate-100 text-slate-700 font-bold text-xs uppercase tracking-widest rounded-none border border-slate-200 hover:bg-slate-200 cursor-pointer"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-slate-200 bg-white">
              {filteredDoctors.map((doc) => (
                <div 
                  key={doc.id} 
                  className="bg-white border-r border-b border-slate-200 p-8 flex flex-col justify-between overflow-hidden"
                  id={`doctor-card-${doc.id}`}
                >
                  {/* Photo & Basic details card header */}
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 border border-slate-200">
                      <img 
                        src={doc.imageUrl} 
                        alt={doc.name} 
                        className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-3 right-3 bg-white/95 px-2.5 py-1 rounded-none border border-slate-200 flex items-center space-x-1 shadow-sm">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400 animate-pulse" />
                        <span className="text-xs font-bold text-slate-800">{doc.rating.toFixed(1)}</span>
                      </div>
                    </div>

                    <div className="pt-6 text-left space-y-4">
                      {/* Name tags */}
                      <div className="space-y-1">
                        <span className="inline-block px-2.5 py-1 bg-blue-50 text-blue-700 font-bold text-[9px] uppercase tracking-widest rounded-none border border-blue-105">
                          {doc.departmentName.toUpperCase()} DIVISION
                        </span>
                        <h3 className="font-sans font-bold text-sm text-slate-900 uppercase tracking-tight">
                          {doc.name}, <span className="text-blue-600 font-bold text-xs">{doc.title}</span>
                        </h3>
                        <p className="text-[11px] font-mono font-medium text-slate-500 tracking-wide uppercase">
                          {doc.specialty}
                        </p>
                      </div>

                      {/* Brief statistics */}
                      <div className="grid grid-cols-2 gap-4 py-2.5 border-y border-slate-200 text-[10px] uppercase font-bold text-slate-500">
                        <div className="text-left">
                          <span className="block text-[8px] font-bold text-slate-400 tracking-widest">Clinical Practice</span>
                          <span className="font-semibold text-slate-800 mt-0.5 block">{doc.experience} Years Active</span>
                        </div>
                        <div className="text-left">
                          <span className="block text-[8px] font-bold text-slate-400 tracking-widest">Consulting Days</span>
                          <span className="font-semibold text-slate-800 mt-0.5 block">{doc.availability.join(', ')}</span>
                        </div>
                      </div>

                      {/* Professional Biography */}
                      <p className="text-xs text-slate-500 leading-relaxed min-h-[48px] line-clamp-3">
                        {doc.bio}
                      </p>
                    </div>
                  </div>

                  {/* Immediate CTA footer */}
                  <div className="pt-6 mt-auto">
                    <button
                      onClick={() => handleBookDoctor(doc.id, doc.departmentId)}
                      className="w-full inline-flex justify-center items-center space-x-1.5 py-3 bg-slate-900 hover:bg-blue-650 text-white font-bold rounded-none text-xs uppercase tracking-widest cursor-pointer transition-all border border-transparent"
                      id={`book-doc-btn-${doc.id}`}
                    >
                      <Calendar className="h-4 w-4" />
                      <span>Book Consultation</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </section>
    </div>
  );
};
