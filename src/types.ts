export type Doctor = {
  id: string;
  name: string;
  departmentId: string;
  departmentName: string;
  title: string; // e.g. "MD, FACC"
  specialty: string;
  rating: number;
  experience: number; // years
  availability: string[]; // e.g. ["Mon", "Wed", "Fri"]
  bio: string;
  imageUrl: string;
};

export type Department = {
  id: string;
  name: string;
  iconName: string; // Lucide icon identifier
  description: string;
  longDescription: string;
  services: string[];
};

export type Appointment = {
  id: string;
  patientId?: string; // linked if logged in
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  patientDob: string;
  departmentId: string;
  doctorId: string;
  date: string;
  timeSlot: string;
  notes: string;
  status: 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled';
  createdAt: string;
};

export type Patient = {
  id: string;
  name: string;
  email: string;
  phone: string;
  dob: string;
  bloodGroup: string;
  address?: string;
  avatarUrl?: string;
  medicalRecordNumber: string; // e.g. "MC-2026-XXXX"
};
