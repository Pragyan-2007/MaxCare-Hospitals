import React from 'react';
import { Award, Shield, Users, Clipboard, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const About: React.FC = () => {
  const { setCurrentView } = useApp();

  const milestones = [
    { year: '2012', desc: 'MaxCare Hospitals founded with a single 80-bed cardiac specialty tower.' },
    { year: '2016', desc: 'Inaugurated the Neuro-Spine Center and established robotic orthopedic surgery wing.' },
    { year: '2020', desc: 'Achieved prestigious Joint Commission International (JCI) accreditation with 99.8% compliance.' },
    { year: '2024', desc: 'Launched the Molecular Precision Oncology center and advanced patient portal.' }
  ];

  const leadership = [
    {
      name: 'Dr. Arthur Sterling',
      title: 'Chief Medical Officer & Co-Founder',
      education: 'Harvard Medical School (MD), Cardiology Residency at Johns Hopkins',
      bio: 'Dr. Sterling has over 30 years of medical leadership, focusing on inpatient quality care models, clinical ethics, and healthcare safety protocols.',
      imageUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400'
    },
    {
      name: 'Dr. Sarah Jenkins',
      title: 'Director of Clinical Strategy',
      education: 'Stanford University (MD), Fellowship in Interventional Cardiology',
      bio: 'In addition to her clinical practice, Dr. Jenkins oversees treatment methodologies, research compliance, and technology deployments across our six branches.',
      imageUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400'
    },
    {
      name: 'Nurse Susan McKellar',
      title: 'Director of Nursing & Patient Relations',
      education: 'Yale School of Nursing (MSN), Executive Nurse Leadership Certification',
      bio: 'Susan manages a team of over 400 certified nurses and patient care assistants, ensuring maximum compassion and direct nurse-to-patient focus.',
      imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400'
    }
  ];

  return (
    <div id="about-view" className="animate-fade-in font-sans">
      {/* Page Header */}
      <section className="bg-slate-900 text-white py-16 text-left relative" id="about-header">
        <div className="absolute inset-0 bg-blue-950/20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-xs uppercase tracking-widest font-bold text-blue-400 block mb-2">Our Story</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white uppercase">
            Pioneering Healthcare <span className="text-blue-400">With Purpose</span>
          </h1>
          <p className="mt-4 text-slate-400 text-sm sm:text-base max-w-2xl leading-relaxed">
            Founded with a vision to combine therapeutic elegance with clinical excellence, MaxCare Hospitals strives to redefine the healthcare journey through patient-first innovation.
          </p>
        </div>
      </section>

      {/* Mission & Vision Bento */}
      <section className="py-16 bg-white" id="philosophy-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative" id="philosophy-img">
              <img
                src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600"
                alt="Sterile Advanced Diagnostic Suite"
                className="rounded-none border border-slate-205 shadow-sm w-full h-auto max-h-[380px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-blue-600 text-white font-mono text-xs font-semibold py-1.5 px-3 rounded-none shadow-none uppercase tracking-widest">
                JCI ACCREDITED
              </div>
            </div>

            <div className="space-y-6 text-left">
              <h2 className="text-xs uppercase tracking-widest font-bold text-blue-600">MISSION & PHILOSOPHY</h2>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-snug uppercase">
                Clinical Rigor. Dedicated Compassion. Ethical Leadership.
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                At MaxCare Hospitals, we value every life. Our clinical workflow balances state-of-the-art diagnostic devices with patient dialogue to ensure treatment pathways are fully understood, validated, and optimized.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100 italic">
                <div className="flex items-start space-x-2.5">
                  <div className="p-1 px-1.5 bg-blue-50 text-blue-600 rounded-none mt-0.5">
                    <Clipboard className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-slate-900 uppercase">Patient-First Ethics</span>
                    <span className="block text-[11px] text-slate-400">Decisions driven purely by physiological wellness metrics.</span>
                  </div>
                </div>

                <div className="flex items-start space-x-2.5">
                  <div className="p-1 px-1.5 bg-blue-50 text-blue-600 rounded-none mt-0.5">
                    <Shield className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-slate-900 uppercase">Protected Records</span>
                    <span className="block text-[11px] text-slate-400">Industrial strength encryption for secure medical files.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 bg-slate-50 border-y border-slate-205" id="timeline-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-xs uppercase tracking-widest font-bold text-blue-600 mb-2">Our Milestones</h2>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 uppercase">A Dozen Years of Growth</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-l border-slate-200 bg-white">
            {milestones.map((m, idx) => (
              <div key={idx} className="bg-white border-r border-b border-slate-200 p-8 text-left relative" id={`milestone-${idx}`}>
                <span className="block text-2xl font-extrabold text-blue-600 leading-tight mb-2 font-mono">{m.year}</span>
                <p className="text-xs text-slate-500 leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-16 bg-white" id="leadership-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-xs uppercase tracking-widest font-bold text-blue-600 mb-2">Executive Faculty</h2>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 uppercase">Governed by Clinical Excellence</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-l border-slate-200 bg-slate-50">
            {leadership.map((leader, index) => (
              <div key={index} className="bg-white border-r border-b border-slate-200 p-8 text-left flex flex-col justify-between" id={`leader-${index}`}>
                <div>
                  <div className="aspect-[4/3] rounded-none overflow-hidden mb-4 border border-slate-200">
                    <img 
                      src={leader.imageUrl} 
                      alt={leader.name} 
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 uppercase tracking-tight">{leader.name}</h4>
                  <span className="block text-[10px] font-bold text-blue-600 mb-2 uppercase tracking-widest">{leader.title}</span>
                  <span className="block text-xs text-slate-400 font-medium leading-relaxed mb-4">{leader.education}</span>
                  <p className="text-xs text-slate-500 leading-relaxed">{leader.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Call to Action */}
      <section className="py-12 bg-white" id="about-cta-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center bg-slate-900 p-8 rounded-none border border-slate-850 text-white">
            <div className="text-left max-w-xl mb-6 md:mb-0">
              <h4 className="font-bold text-base sm:text-lg uppercase tracking-tight">Ready to secure your initial health consult?</h4>
              <p className="text-xs text-slate-400 mt-1">Book online in seconds, or sign in to your secure portal to see test summaries.</p>
            </div>
            <button 
              onClick={() => setCurrentView('booking')}
              className="w-full md:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-widest rounded-none shadow-lg shadow-blue-900 cursor-pointer transition-all text-center"
            >
              Schedule Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
