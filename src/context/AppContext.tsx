import React, { createContext, useContext, useState, useEffect } from 'react';
import { Appointment, Patient } from '../types';
import { db, auth, handleFirestoreError, OperationType } from '../firebase';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  setPersistence,
  browserLocalPersistence
} from 'firebase/auth';
import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  updateDoc, 
  query, 
  where, 
  orderBy,
  onSnapshot
} from 'firebase/firestore';

export type ViewType = 'home' | 'about' | 'departments' | 'doctors' | 'booking' | 'portal' | 'admin';

type AppContextType = {
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
  appointments: Appointment[];
  addAppointment: (appointment: Omit<Appointment, 'id' | 'createdAt' | 'status'>) => Promise<Appointment>;
  cancelAppointment: (id: string) => Promise<void>;
  currentPatient: Patient | null;
  registerPatient: (patientData: Omit<Patient, 'id' | 'medicalRecordNumber'>, password: string) => Promise<{ success: boolean; error?: string }>;
  loginPatient: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logoutPatient: () => Promise<void>;
  selectedDepartmentId: string | null;
  setSelectedDepartmentId: (id: string | null) => void;
  selectedDoctorId: string | null;
  setSelectedDoctorId: (id: string | null) => void;
  notification: { message: string; type: 'success' | 'info' | 'error' } | null;
  showNotification: (message: string, type: 'success' | 'info' | 'error') => void;
  clearNotification: () => void;
  
  // Admin-specific actions
  isAdminLoggedIn: boolean;
  loginAdmin: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logoutAdmin: () => Promise<void>;
  updateAppointmentStatus: (id: string, status: Appointment['status']) => Promise<void>;
  adminAddAppointment: (appointment: Omit<Appointment, 'id' | 'createdAt'>) => Promise<Appointment>;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [currentPatient, setCurrentPatient] = useState<Patient | null>(null);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [isFirebaseConnected, setIsFirebaseConnected] = useState(true);
  
  // Quick pre-selections for linking pages
  const [selectedDepartmentId, setSelectedDepartmentId] = useState<string | null>(null);
  const [selectedDoctorId, setSelectedDoctorId] = useState<string | null>(null);
  
  // Notification banner
  const [notification, setNotification] = useState<AppContextType['notification']>(null);

  const showNotification = (message: string, type: 'success' | 'info' | 'error') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 4500);
  };

  const clearNotification = () => setNotification(null);

  // Authenticate & Live Sync appointments with Firestore
  useEffect(() => {
    // 1. Establish persistence
    setPersistence(auth, browserLocalPersistence).catch((err) => {
      console.warn("Auth persistence failed:", err);
    });

    // 2. Auth listener
    let unsubscribeAppointments: (() => void) | null = null;

    const unsubscribeAuth = onAuthStateChanged(auth, async (user) => {
      // Clean up previous snapshots
      if (unsubscribeAppointments) {
        unsubscribeAppointments();
        unsubscribeAppointments = null;
      }

      if (user) {
        // Option A: Admin login
        const isMatchedAdmin = user.email === 'ravi70346@gmail.com' || user.email === 'ravipvt63470@gmail.com';
        if (isMatchedAdmin) {
          setIsAdminLoggedIn(true);
          setCurrentPatient(null);
          
          try {
            const q = query(collection(db, 'appointments'), orderBy('createdAt', 'desc'));
            unsubscribeAppointments = onSnapshot(q, (snapshot) => {
              const list: Appointment[] = [];
              snapshot.forEach((docSnap) => {
                list.push({ id: docSnap.id, ...docSnap.data() } as Appointment);
              });
              setAppointments(list);
            }, (error) => {
              console.error("Master appointment sync failure:", error);
              // Fall back to local if blocked
              const saved = localStorage.getItem('maxcare_appointments');
              if (saved) setAppointments(JSON.parse(saved));
            });
          } catch (err) {
            console.error("Query init failed:", err);
          }
        } 
        // Option B: Patient login
        else {
          setIsAdminLoggedIn(false);
          
          // Load Profile
          try {
            const pDoc = await getDoc(doc(db, 'patients', user.uid));
            if (pDoc.exists()) {
              setCurrentPatient(pDoc.data() as Patient);
            } else {
              // Create local default if not found
              const defaultP: Patient = {
                id: user.uid,
                name: user.displayName || 'Anonymous Patient',
                email: user.email || 'patient@example.com',
                phone: user.phoneNumber || '+1 (555) 000-0000',
                dob: '1990-01-01',
                bloodGroup: 'Unknown',
                medicalRecordNumber: 'MC-2026-TEMP',
                avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user.displayName || 'Patient')}`
              };
              setCurrentPatient(defaultP);
            }
          } catch (err) {
            console.error("Patient profile retrieve error:", err);
          }

          // Live Appointments sync
          try {
            const q = query(
              collection(db, 'appointments'), 
              where('patientId', '==', user.uid), 
              orderBy('createdAt', 'desc')
            );
            unsubscribeAppointments = onSnapshot(q, (snapshot) => {
              const list: Appointment[] = [];
              snapshot.forEach((docSnap) => {
                list.push({ id: docSnap.id, ...docSnap.data() } as Appointment);
              });
              setAppointments(list);
            }, (error) => {
              console.error("Patient appointment sync failure:", error);
            });
          } catch (err) {
            console.error("Patient query init failed:", err);
          }
        }
      } else {
        // Option C: Logged Out
        setCurrentPatient(null);
        setIsAdminLoggedIn(false);
        setAppointments([]);
      }
    });

    return () => {
      unsubscribeAuth();
      if (unsubscribeAppointments) {
        unsubscribeAppointments();
      }
    };
  }, []);

  // Save appointments auxiliary fallback
  const saveLocalAppointments = (newAppointments: Appointment[]) => {
    setAppointments(newAppointments);
    localStorage.setItem('maxcare_appointments', JSON.stringify(newAppointments));
  };

  // Add Patient Appointment
  const addAppointment = async (aptData: Omit<Appointment, 'id' | 'createdAt' | 'status'>) => {
    const newId = 'apt-' + Math.random().toString(36).substr(2, 9);
    const newApt: Appointment = {
      ...aptData,
      id: newId,
      status: 'Confirmed',
      createdAt: new Date().toISOString()
    };

    try {
      await setDoc(doc(db, 'appointments', newId), newApt);
      console.log("test1",newApt)
      showNotification(`Appointment successfully booked for ${newApt.date} at ${newApt.timeSlot}!`, 'success');
    } catch (err) {
      console.warn("Firestore write blocked, writing to fallback memory:", err);
      const updated = [newApt, ...appointments];
      saveLocalAppointments(updated);
      showNotification(`Appointment booked offline for ${newApt.date} at ${newApt.timeSlot}!`, 'success');
    }
    return newApt;
  };

  // Create appointment from Admin end
  const adminAddAppointment = async (aptData: Omit<Appointment, 'id' | 'createdAt'>) => {
    const newId = 'apt-' + Math.random().toString(36).substr(2, 9);
    const newApt: Appointment = {
      ...aptData,
      id: newId,
      createdAt: new Date().toISOString()
    };

    try {
      await setDoc(doc(db, 'appointments', newId), newApt);
      showNotification(`Clinical system created booking for ${newApt.patientName} successfully.`, 'success');
    } catch (err) {
      console.warn("Admin Firestore write failed:", err);
      const updated = [newApt, ...appointments];
      saveLocalAppointments(updated);
      showNotification(`Clinical system created booking for ${newApt.patientName} offline.`, 'success');
    }
    return newApt;
  };

  // Cancel Appointment
  const cancelAppointment = async (id: string) => {
    try {
      await updateDoc(doc(db, 'appointments', id), { status: 'Cancelled' });
      showNotification('Appointment cancelled successfully.', 'info');
    } catch (err) {
      console.warn("Firestore status update failed:", err);
      const updated = appointments.map(apt => 
        apt.id === id ? { ...apt, status: 'Cancelled' as const } : apt
      );
      saveLocalAppointments(updated);
      showNotification('Appointment cancelled offline.', 'info');
    }
  };

  // Update Status of appointment (Admin task)
  const updateAppointmentStatus = async (id: string, status: Appointment['status']) => {
    try {
      await updateDoc(doc(db, 'appointments', id), { status });
      showNotification(`Appointment successfully updated to ${status}.`, 'success');
    } catch (err) {
      console.warn("Admin Firestore status update failed:", err);
      const updated = appointments.map(apt => 
        apt.id === id ? { ...apt, status } : apt
      );
      saveLocalAppointments(updated);
      showNotification(`Appointment updated to ${status} in local state.`, 'success');
    }
  };

  // Register Patient
  const registerPatient = async (
    patientData: Omit<Patient, 'id' | 'medicalRecordNumber'>, 
    password: string
  ) => {
    try {
      // 1. Create firebase user
      const userCredential = await createUserWithEmailAndPassword(auth, patientData.email, password);
      const uid = userCredential.user.uid;

      // 2. Generate a unique Medical Record Number (MRN)
      const randomID = Math.floor(1000 + Math.random() * 9000);
      const mrn = `MC-2026-${randomID}`;

      const newPatient: Patient = {
        name: patientData.name,
        email: patientData.email,
        phone: patientData.phone,
        dob: patientData.dob,
        bloodGroup: patientData.bloodGroup,
        id: uid,
        medicalRecordNumber: mrn,
        avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(patientData.name)}`
      };
      if (patientData.address) {
        newPatient.address = patientData.address;
      }

      // 3. Write profile to Firestore
      try {
        await setDoc(doc(db, 'patients', uid), newPatient);
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `patients/${uid}`);
      }

      setCurrentPatient(newPatient);
      showNotification('Successfully registered and logged in!', 'success');
      return { success: true };
    } catch (err: any) {
      console.error("Firebase auth registration failed, fallback to local database:", err);
      
      const isWeakPassword = err.code === 'auth/weak-password' || 
                             err.message?.includes('weak-password') || 
                             err.message?.includes('WEAK_PASSWORD') ||
                             (typeof err.message === 'string' && /weak[-_]password/i.test(err.message));
                             
      const isEmailAlreadyInUse = err.code === 'auth/email-already-in-use' || 
                                  err.message?.includes('email-already-in-use') || 
                                  err.message?.includes('EMAIL_EXISTS') ||
                                  err.message?.includes('email-already-exists') ||
                                  (typeof err.message === 'string' && /email[-_]already[-_]in[-_]use|email[-_]exists|email[-_]already[-_]exists/i.test(err.message));

      const isInvalidEmail = err.code === 'auth/invalid-email' || 
                             err.message?.includes('invalid-email') || 
                             err.message?.includes('INVALID_EMAIL') ||
                             (typeof err.message === 'string' && /invalid[-_]email/i.test(err.message));

      if (isWeakPassword) {
        return { 
          success: false, 
          error: 'Registration failed: Password is too weak. Please ensure your password is at least 6 characters long.' 
        };
      }

      if (isEmailAlreadyInUse) {
        return { 
          success: false, 
          error: 'Registration failed: This email address is already in use by another account.' 
        };
      }

      if (isInvalidEmail) {
        return { 
          success: false, 
          error: 'Registration failed: The email address is badly formatted.' 
        };
      }
      
      // Fallback local db registration in case email/password is not enabled in firebase console
      const existingUsersStr = localStorage.getItem('maxcare_patients_db') || '[]';
      const existingUsers = JSON.parse(existingUsersStr);
      
      const emailExists = existingUsers.some((u: any) => u.patient.email.toLowerCase() === patientData.email.toLowerCase());
      if (emailExists) {
        return { success: false, error: 'Registration failed. A patient with this email already exists.' };
      }

      const randomID = Math.floor(1000 + Math.random() * 9000);
      const mrn = `MC-2026-${randomID}`;
      const patientId = 'pat-' + Math.random().toString(36).substr(2, 9);
      
      const newPatient: Patient = {
        name: patientData.name,
        email: patientData.email,
        phone: patientData.phone,
        dob: patientData.dob,
        bloodGroup: patientData.bloodGroup,
        id: patientId,
        medicalRecordNumber: mrn,
        avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(patientData.name)}`
      };
      if (patientData.address) {
        newPatient.address = patientData.address;
      }

      existingUsers.push({
        patient: newPatient,
        hashedPassword: btoa(password)
      });

      localStorage.setItem('maxcare_patients_db', JSON.stringify(existingUsers));
      setCurrentPatient(newPatient);
      showNotification('Registered in offline storage (Tip: enable Email Auth in Firebase console)!', 'info');
      return { success: true };
    }
  };

  // Login Patient
  const loginPatient = async (email: string, password: string) => {
    try {
      // Direct Admin access if local credentials match admin emails
      const isMatchedEmail = email.toLowerCase() === 'ravi70346@gmail.com' || email.toLowerCase() === 'ravipvt63470@gmail.com';
      if (isMatchedEmail && password === 'RaviV') {
        const result = await loginAdmin(email, password);
        if (result.success) {
          setCurrentView('admin');
          return { success: true };
        }
      }

      // 1. Firebase sign in
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const uid = userCredential.user.uid;

      // 2. Fetch Profile from Firestore
      const pDoc = await getDoc(doc(db, 'patients', uid));
      if (pDoc.exists()) {
        setCurrentPatient(pDoc.data() as Patient);
      }

      showNotification('Logged in successfully!', 'success');
      return { success: true };
    } catch (err: any) {
      console.warn("Firebase sign in failed, verifying local mock patients:", err);

      // Verify backup email/pass database
      const existingUsersStr = localStorage.getItem('maxcare_patients_db');
      if (existingUsersStr) {
        const existingUsers = JSON.parse(existingUsersStr);
        const user = existingUsers.find((u: any) => u.patient.email.toLowerCase() === email.toLowerCase());
        if (user && user.hashedPassword === btoa(password)) {
          setCurrentPatient(user.patient);
          showNotification(`Welcome back, ${user.patient.name}! (Offline mode)`, 'info');
          return { success: true };
        }
      }

      return { success: false, error: err.message || 'Access denied. Invalid credentials.' };
    }
  };

  // Login Administrator
  const loginAdmin = async (email: string, password: string) => {
    const isMatchedEmail = email.toLowerCase() === 'ravi70346@gmail.com' || email.toLowerCase() === 'ravipvt63470@gmail.com';
    if (isMatchedEmail && password === 'RaviV') {
      try {
        // Bootstrap/sign-in admin on Firebase Auth
        try {
          await signInWithEmailAndPassword(auth, email, password);
        } catch (signInErr: any) {
          if (signInErr.code === 'auth/user-not-found' || signInErr.code === 'auth/invalid-credential' || signInErr.code === 'auth/invalid-email') {
            try {
              await createUserWithEmailAndPassword(auth, email, password);
            } catch (createErr) {
              console.warn("Bootstrap admin Auth creation error:", createErr);
            }
          }
        }

        setIsAdminLoggedIn(true);
        setCurrentPatient(null);
        showNotification('Welcome, Administrator!', 'success');
        return { success: true };
      } catch (err) {
        // Fallback local sign in if auth server rejected it
        setIsAdminLoggedIn(true);
        setCurrentPatient(null);
        showNotification('Welcome, Administrator (Offline fallback)!', 'warning' as any);
        return { success: true };
      }
    } else {
      return { success: false, error: 'Access denied. Invalid administrator credentials.' };
    }
  };

  // Logout Patient
  const logoutPatient = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error("Sign out error:", err);
    }
    setCurrentPatient(null);
    showNotification('Logged out from MaxCare Patient Portal.', 'info');
  };

  // Logout Admin
  const logoutAdmin = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error("Sign out error:", err);
    }
    setIsAdminLoggedIn(false);
    setCurrentPatient(null);
    setCurrentView('home');
    showNotification('Administrator logged out successfully.', 'info');
  };

  return (
    <AppContext.Provider value={{
      currentView,
      setCurrentView,
      appointments,
      addAppointment,
      cancelAppointment,
      currentPatient,
      registerPatient,
      loginPatient,
      logoutPatient,
      selectedDepartmentId,
      setSelectedDepartmentId,
      selectedDoctorId,
      setSelectedDoctorId,
      notification,
      showNotification,
      clearNotification,
      isAdminLoggedIn,
      loginAdmin,
      logoutAdmin,
      updateAppointmentStatus,
      adminAddAppointment
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
