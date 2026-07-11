import { Doctor, Department } from './types';

export const DEPARTMENTS: Department[] = [
  {
    id: 'cardiology',
    name: 'Cardiology',
    iconName: 'Heart',
    description: 'Comprehensive cardiac care utilizing state-of-the-art diagnostic and therapeutic technologies.',
    longDescription: 'Our Cardiology Division is a world-class center for the diagnosis, treatment, and prevention of cardiovascular diseases. From routine check-ups to complex keyhole surgeries and heart failure management, our dedicated cardiologists work around the clock to provide patient-focused care of the highest caliber.',
    services: [
      'Electrocardiogram (ECG) & Stress Testing',
      'Echocardiography (2D & 3D)',
      'Cardiac Catheterization & Angioplasty',
      'Heart Rhythm Management (Pacemaker clinic)',
      'Preventative Vascular Health Screenings'
    ]
  },
  {
    id: 'neurology',
    name: 'Neurology',
    iconName: 'Brain',
    description: 'Expert diagnostics and individualized therapy programs for intricate neurological disorders.',
    longDescription: 'MaxCare Neurology is equipped to handle complex disorders of the central and peripheral nervous system. Our clinic integrates advanced neuroimaging, electrophysiology, and physical rehabilitation to help manage stroke, chronic epilepsy, sleep disorders, tremors, Alzheimer\'s, and Parkinson\'s disease.',
    services: [
      'EEG & EMG Sleep Studies',
      'Stroke Prevention & Post-Acute Rehabilitation',
      'Chronic Migraine Management Clinics',
      'Neuro-Ophthalmology Evaluations',
      'Cognitive & Memory Specialty Assessments'
    ]
  },
  {
    id: 'pediatrics',
    name: 'Pediatrics',
    iconName: 'Baby',
    description: 'Nurturing pediatric care from infancy through adolescence, in a child-friendly atmosphere.',
    longDescription: 'Our Pediatric department is committed to keeping babies, kids, and teens healthy and happy. With seasoned pediatric specialists, neonatologists, and immunologists, MaxCare provides a warm, non-threatening healthcare experience for your little ones, ensuring their physical, emotional, and social development.',
    services: [
      'Newborn & Well-Child Examinations',
      'Comprehensive Immunization Schedules',
      'Pediatric Emergency & Allergy Care',
      'Growth & Developmental Milestone Audits',
      'Childhood Nutrition & Obesity Management'
    ]
  },
  {
    id: 'orthopedics',
    name: 'Orthopedics',
    iconName: 'Activity',
    description: 'Advanced joint replacements, sports medicine, and rehabilitative orthosurgical procedures.',
    longDescription: 'At MaxCare Orthopedics, we help you regain your mobility and enjoy life pain-free. Our team provides multidisciplinary care spanning keyhole arthroscopy, total joint reconstruction (hips, knees, shoulders), spinal surgeries, traumatic fracture repair, and advanced athletic sports medicine therapies.',
    services: [
      'Arthroplasty (Total Knee & Hip Replacements)',
      'Sports Injury Reconstruction & Arthroscopy',
      'Pediatric Orthopedic Treatment',
      'Biomechanical Spine & Herniated Disc Therapy',
      'Physical Therapy & Hand Rehabilitation'
    ]
  },
  {
    id: 'dermatology',
    name: 'Dermatology',
    iconName: 'Stethoscope',
    description: 'Medical and cosmetic skin treatments targeting health, wellness, and youth preservation.',
    longDescription: 'MaxCare Dermatology covers medical, cosmetic, and surgical skin conditions. Our certified dermatologists specialize in chronic skin management (eg. severe acne, eczema, psoriasis), routine skin cancer screenings, and advanced aesthetic adjustments like non-surgical laser treatments.',
    services: [
      'Comprehensive Skin Cancer & Mole Inspections',
      'Pediatric & Adult Eczema/Psoriasis Clinics',
      'Laser Resurfacing & Acne Scar Reduction',
      'Cryotherapy & Minor Dermatological Surgeries',
      'Aesthetic & Medical Anti-Aging Solutions'
    ]
  },
  {
    id: 'oncology',
    name: 'Oncology',
    iconName: 'Flame',
    description: 'Precision cancer care through immunotherapy, chemotherapy, and supportive therapies.',
    longDescription: 'Our Oncology Department is a beacon of hope, bringing together top-tier oncologists, advanced radiological systems, and custom biological therapies. We offer a holistic path toward recovery: incorporating precision diagnostics, personalized treatment plans, mental wellness support, and nutritional counseling.',
    services: [
      'Targeted Immunotherapy & Chemotherapy',
      'Advanced Minimally Invasive Tumor Surgeries',
      'Comprehensive Genomic Tumor Profiling',
      'Supportive Palliative Care & Support Groups',
      'Onconutrition & Psychological Wellness Guidance'
    ]
  }
];

export const DOCTORS: Doctor[] = [
  // Cardiology Doctors
  {
    id: 'doc-1',
    name: 'Dr. Sarah Jenkins',
    departmentId: 'cardiology',
    departmentName: 'Cardiology',
    title: 'MD, FACC',
    specialty: 'Interventional Cardiology',
    rating: 4.9,
    experience: 16,
    availability: ['Mon', 'Tue', 'Thu'],
    bio: 'Dr. Jenkins specializes in cardiac catheterization, angioplasty, and preventative cardiology. She is widely recognized for her research on heart-failure prevention protocols.',
    imageUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'doc-2',
    name: 'Dr. Michael Chen',
    departmentId: 'cardiology',
    departmentName: 'Cardiology',
    title: 'MD, PhD',
    specialty: 'Cardiac Electrophysiology',
    rating: 4.8,
    experience: 12,
    availability: ['Wed', 'Thu', 'Fri'],
    bio: 'Dr. Chen is a leading expert in heart rhythm disorders and pacemaker implantations, combining clinical care with academic research in cardiovascular sciences.',
    imageUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400'
  },
  
  // Neurology Doctors
  {
    id: 'doc-3',
    name: 'Dr. Elena Rostova',
    departmentId: 'neurology',
    departmentName: 'Neurology',
    title: 'MD',
    specialty: 'Cognitive Neurology & Alzheimer\'s',
    rating: 4.9,
    experience: 18,
    availability: ['Mon', 'Wed', 'Fri'],
    bio: 'With over 18 years of clinical neurological experience, Dr. Rostova focuses on neurodegenerative diseases, memory optimization, and chronic epilepsy management.',
    imageUrl: 'https://images.unsplash.com/photo-1594824813573-246434e3b96f?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'doc-4',
    name: 'Dr. Marcus Vance',
    departmentId: 'neurology',
    departmentName: 'Neurology',
    title: 'MD, FAAN',
    specialty: 'Stroke & Vascular Neurology',
    rating: 4.7,
    experience: 14,
    availability: ['Tue', 'Thu', 'Fri'],
    bio: 'Dr. Vance leads the Stroke Emergency Response Team at MaxCare, developing personalized post-stroke neuro-recovery maps and comprehensive safety regimens.',
    imageUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400'
  },

  // Pediatrics Doctors
  {
    id: 'doc-5',
    name: 'Dr. Emily Watson',
    departmentId: 'pediatrics',
    departmentName: 'Pediatrics',
    title: 'MD, FAAP',
    specialty: 'General Pediatrics & Allergy Care',
    rating: 5.0,
    experience: 10,
    availability: ['Mon', 'Tue', 'Wed', 'Thu'],
    bio: 'Beloved by children and parents alike, Dr. Watson offers outstanding expertise in pediatric allergies, developmental support, and infant chronic nutrition.',
    imageUrl: 'https://images.unsplash.com/photo-1623854767648-e7bb8c5f451e?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'doc-6',
    name: 'Dr. Jonathan Park',
    departmentId: 'pediatrics',
    departmentName: 'Pediatrics',
    title: 'MD',
    specialty: 'Neonatal Care & Development',
    rating: 4.8,
    experience: 15,
    availability: ['Wed', 'Thu', 'Fri'],
    bio: 'Dr. Park focuses on critical neonatal management, caring for premature births with utmost compassion and the latest high-fidelity clinical approaches.',
    imageUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400'
  },

  // Orthopedics Doctors
  {
    id: 'doc-7',
    name: 'Dr. Robert Sterling',
    departmentId: 'orthopedics',
    departmentName: 'Orthopedics',
    title: 'MD, FAAOS',
    specialty: 'Joint Reconstruction & Knee Specialist',
    rating: 4.9,
    experience: 20,
    availability: ['Mon', 'Tue', 'Fri'],
    bio: 'Dr. Sterling is a widely renowned orthopedist specializing in advanced robotic-assisted knee and hip replacement surgeries and comprehensive joint rehabilitation.',
    imageUrl: 'https://images.unsplash.com/photo-1618498082410-b4aa22193b38?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'doc-8',
    name: 'Dr. Alisha Patel',
    departmentId: 'orthopedics',
    departmentName: 'Orthopedics',
    title: 'MD, Ortho',
    specialty: 'Sports Medicine & Joint Arthroscopy',
    rating: 4.9,
    experience: 11,
    availability: ['Tue', 'Wed', 'Thu'],
    bio: 'Dr. Patel has treated numerous elite athletes. She excels in minimally invasive arthroscopic keyhole shoulder repairs, ligament reconstructions, and muscle recoveries.',
    imageUrl: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=400'
  },

  // Dermatology Doctors
  {
    id: 'doc-9',
    name: 'Dr. Clara Thorne',
    departmentId: 'dermatology',
    departmentName: 'Dermatology',
    title: 'MD, FAAD',
    specialty: 'Medical & Surgical Dermatology',
    rating: 4.8,
    experience: 9,
    availability: ['Mon', 'Wed', 'Thu'],
    bio: 'Dr. Thorne specializes in preventative oncology, mole mappings, and systemic inflammatory skin disorders such as severe psoriasis and autoimmune rashes.',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'doc-10',
    name: 'Dr. David Foster',
    departmentId: 'dermatology',
    departmentName: 'Dermatology',
    title: 'MD',
    specialty: 'Cosmetic Skin Therapeutics',
    rating: 4.7,
    experience: 13,
    availability: ['Tue', 'Thu', 'Fri'],
    bio: 'An expert in lasers, non-surgical skin rejuvenations, thermal remodeling, and customized medical anti-aging treatments for healthy skin longevity.',
    imageUrl: 'https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?auto=format&fit=crop&q=80&w=400'
  },

  // Oncology Doctors
  {
    id: 'doc-11',
    name: 'Dr. Rebecca Vance',
    departmentId: 'oncology',
    departmentName: 'Oncology',
    title: 'MD, FACP',
    specialty: 'Clinical Medical Oncology',
    rating: 4.9,
    experience: 22,
    availability: ['Mon', 'Tue', 'Wed'],
    bio: 'A compassionate, nationally recognized oncologist. Dr. Vance utilizes high-precision molecular testing to build custom immunological therapies for advanced cancer cure programs.',
    imageUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'doc-12',
    name: 'Dr. Samuel Adebayo',
    departmentId: 'oncology',
    departmentName: 'Oncology',
    title: 'MD, PhD',
    specialty: 'Surgical Oncology & Biology',
    rating: 4.9,
    experience: 15,
    availability: ['Tue', 'Thu', 'Fri'],
    bio: 'Dr. Adebayo specializes in minimally invasive robotic surgical oncological resections, with a secondary doctorate focusing on cellular signal blockades.',
    imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=400'
  }
];
