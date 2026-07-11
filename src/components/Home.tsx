import React from 'react';
import { useApp } from '../context/AppContext';
import { DEPARTMENTS } from '../data';
import { Calendar, Stethoscope, Shield, Award, Users, ChevronRight, Clock, Star } from 'lucide-react';

export const Home: React.FC = () => {
  const { setCurrentView, setSelectedDepartmentId } = useApp();

  const handleDeptPromoClick = (deptId: string) => {
    setSelectedDepartmentId(deptId);
    setCurrentView('departments');
  };

  const accolades = [
    {
      icon: Award,
      title: 'Global Medical Excellence',
      description: 'Consistently voted among top specialized critical-care hospitals with highest clinical guidelines adherence.'
    },
    {
      icon: Users,
      title: 'Top Tier Medical Faculty',
      description: 'Over 120+ specialized doctors and pediatric neurologists with degrees from leading global universities.'
    },
    {
      icon: Shield,
      title: 'Uncompromised Patient Safety',
      description: 'Fully certified sterile environment protocols, secure data privacy, and state-of-the-art diagnostic imaging.'
    }
  ];

  const highlights = [
    { number: '15,000+', label: 'Successful Surgeries' },
    { number: '99.4%', label: 'Patient Satisfaction' },
    { number: '120+', label: 'Specialist Clinicians' },
    { number: '18', label: 'Global Healthcare Awards' }
  ];

  const testimonials = [
    {
      quote: "The Cardiology team at MaxCare saved my father's life. The rapid intervention and the incredibly supportive post-op rehab are second to none.",
      author: "Eleanor Vance",
      relation: "Daughter of Cardiac Patient",
      rating: 5
    },
    {
      quote: "As parents, bringing specialized care to our daughter felt scary, but Dr. Emily Watson's pediatric approach was warm, fun, and highly therapeutic.",
      author: "Marcus & Sonia Thorne",
      relation: "Parents of pediatric patient",
      rating: 5
    }
  ];

  return (
    <div id="home-view" className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative bg-slate-50 border-b border-slate-200 overflow-hidden" id="hero-section">
        {/* Decorative subtle structural grid element */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Text column */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-150 text-blue-800 rounded-none py-1.5 px-4 text-xs font-bold uppercase tracking-widest">
                <span className="w-2 h-2 rounded-none bg-blue-600 animate-pulse" />
                <span>24/7 Dedicated Emergency Services Active</span>
              </div>
              <h1 className="font-sans font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-tight uppercase">
                Modern Care For <span className="text-blue-600">Your Family</span>.
              </h1>
              <p className="font-sans text-base text-slate-500 max-w-xl leading-relaxed">
                Experience world-class outpatient care, advanced diagnostics, and dedicated specialist guidance. MaxCare Hospitals builds wellness programs designed specifically for your life.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                  onClick={() => setCurrentView('booking')}
                  className="font-sans inline-flex justify-center items-center space-x-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-widest rounded-none shadow-lg shadow-blue-100 cursor-pointer transition-all"
                  id="hero-btn-book"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Book Your Appointment</span>
                </button>
                <button
                  onClick={() => setCurrentView('doctors')}
                  className="font-sans inline-flex justify-center items-center space-x-2 px-6 py-3.5 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold uppercase tracking-widest rounded-none border border-slate-200 cursor-pointer transition-all"
                  id="hero-btn-doctors"
                >
                  <Stethoscope className="h-4 w-4 text-blue-600" />
                  <span>Meet Our Doctors</span>
                </button>
              </div>

              {/* Badges/Sub-actions */}
              <div className="flex flex-wrap items-center gap-6 pt-4 text-slate-500 text-xs border-t border-slate-200 max-w-xl font-semibold uppercase tracking-wider">
                <div className="flex items-center space-x-1.5">
                  <Clock className="h-4 w-4 text-blue-600" />
                  <span>Wait time under 15 min</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Shield className="h-4 w-4 text-blue-600" />
                  <span>HIPAA & Premium Data Secured</span>
                </div>
              </div>
            </div>

            {/* Graphic mockup col */}
            <div className="lg:col-span-5 relative" id="hero-graphic">
              <div className="relative rounded-none overflow-hidden border border-slate-200 shadow-sm bg-white">
                <img
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=700"
                  alt="MaxCare Modern Lobby and Consulting"
                  className="w-full h-auto object-cover max-h-[420px]"
                  referrerPolicy="no-referrer"
                />
                
                {/* Float Card: Quick ER Support */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-none border border-slate-200 shadow-sm flex items-center space-x-3">
                  <div className="p-2.5 bg-rose-50 text-rose-600 rounded-none flex-shrink-0 animate-pulse">
                    <PhoneHeartIcon />
                  </div>
                  <div className="text-left">
                    <span className="block text-xs uppercase tracking-widest font-bold text-slate-400">Emergency Heli-Line</span>
                    <span className="font-mono text-sm sm:text-base font-bold text-slate-900">+1 (555) 911-CARE</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accolades Section */}
      <section className="py-16 bg-white" id="accolades-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-xs uppercase tracking-widest font-bold text-blue-600 mb-2">Why Choose MaxCare</h2>
            <h3 className="font-sans font-bold text-3xl text-slate-900 tracking-tight uppercase">
              Leading the Standard of Healthcare Innovation
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-l border-slate-200">
            {accolades.map((acc, index) => {
              const Icon = acc.icon;
              return (
                <div 
                  key={index} 
                  className="p-8 bg-white border-r border-b border-slate-200 text-left hover:bg-slate-50 transition-colors duration-200"
                  id={`accolade-${index}`}
                >
                  <div className="bg-blue-50 text-blue-600 p-3 rounded-none inline-block mb-4 border border-blue-105">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="font-sans font-bold text-base text-slate-950 mb-2 uppercase tracking-tight">{acc.title}</h4>
                  <p className="font-sans text-xs sm:text-sm text-slate-500 leading-relaxed">{acc.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Numbers Bar */}
      <section className="bg-slate-900 text-slate-100 py-12 border-y border-slate-800" id="statistics-bar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {highlights.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <span className="block font-mono text-4xl font-extrabold text-blue-400 tracking-tight">{item.number}</span>
                <span className="block text-xs uppercase tracking-widest text-slate-400 font-bold">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Department Promos Section (Styled like Geometric balance 2x2 grid when possible) */}
      <section className="py-16 bg-slate-50 border-b border-slate-200" id="departments-promo-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
            <div className="text-left max-w-xl">
              <h2 className="text-xs uppercase tracking-widest font-bold text-blue-600 mb-2">Our Clinical Centers</h2>
              <h3 className="font-sans font-bold text-3xl text-slate-900 tracking-tight uppercase">
                Focused Healthcare across Six Modern Specialties
              </h3>
            </div>
            <button 
              onClick={() => setCurrentView('departments')}
              className="mt-4 md:mt-0 font-sans inline-flex items-center space-x-1 text-blue-600 font-bold hover:text-blue-755 text-xs uppercase tracking-widest cursor-pointer"
            >
              <span>Explore All Departments</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-slate-200 bg-white">
            {DEPARTMENTS.slice(0, 3).map((dept) => (
              <div 
                key={dept.id} 
                className="bg-white border-r border-b border-slate-200 p-8 hover:bg-slate-50/50 transition-colors duration-200 text-left flex flex-col justify-between"
                id={`dept-promo-${dept.id}`}
              >
                <div>
                  <div className="bg-blue-50 text-blue-700 py-1 px-2.5 rounded-none border border-blue-100 inline-block text-[10px] font-bold mb-4 uppercase tracking-widest">
                    {dept.name}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mb-6">{dept.description}</p>
                </div>
                <button
                  onClick={() => handleDeptPromoClick(dept.id)}
                  className="font-sans inline-flex items-center justify-between py-2.5 px-3.5 bg-slate-900 text-white text-xs font-bold uppercase tracking-widest hover:bg-blue-600 cursor-pointer transition-all"
                >
                  <span>Select Specialties</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Patient Feedback Section */}
      <section className="py-16 bg-white" id="testimonials-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-xs uppercase tracking-widest font-bold text-blue-600 mb-2">Our Patients Speak</h2>
            <h3 className="font-sans font-bold text-3xl text-slate-900 tracking-tight uppercase">
              Stories of Recoveries & Compassion
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-t border-l border-slate-200 bg-slate-50">
            {testimonials.map((test, idx) => (
              <div 
                key={idx} 
                className="bg-white border-r border-b border-slate-200 p-8 text-left flex flex-col justify-between"
                id={`testimonial-${idx}`}
              >
                <div className="space-y-4">
                  <div className="flex space-x-1">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="font-serif italic text-xs sm:text-sm text-slate-650 leading-relaxed">
                    "{test.quote}"
                  </p>
                </div>
                <div className="border-t border-slate-100 mt-6 pt-4 flex items-center justify-between">
                  <div>
                    <span className="block font-bold text-slate-900 text-xs uppercase tracking-tight">{test.author}</span>
                    <span className="block text-[10px] text-slate-400 font-semibold uppercase">{test.relation}</span>
                  </div>
                  <span className="text-blue-600 text-[10px] font-bold uppercase tracking-wider">Verified Patient</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const PhoneHeartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone-call">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    <path d="M14.05 2a9 9 0 0 1 8 7.94"/>
    <path d="M14.05 6A5 5 0 0 1 18 10"/>
  </svg>
);
