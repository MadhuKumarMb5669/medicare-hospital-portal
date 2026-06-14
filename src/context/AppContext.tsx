import React, { createContext, useContext, useState, useEffect } from 'react';
import { Appointment, Notification, MedicalRecord, TestResult } from '../types';
import { mockMedicalRecords, mockTestResults } from '../data';
import { auth, db } from '../lib/firebase';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { collection, query, where, onSnapshot, addDoc, doc, setDoc, getDocs } from 'firebase/firestore';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  
  if (error instanceof Error && error.message.includes('Missing or insufficient permissions')) {
    console.error('Firestore Permission Error: ', JSON.stringify(errInfo));
    // Don't throw here to avoid crashing the app in onSnapshot handlers
  } else {
    console.error("Firestore operation failed:", error);
  }
}

interface AppContextType {
  isLoggedIn: boolean;
  user: User | null;
  isAdmin: boolean;
  logout: () => void;
  appointments: Appointment[];
  addAppointment: (app: Omit<Appointment, 'id' | 'userId'>) => Promise<void>;
  updateAppointmentStatus: (appointmentId: string, status: 'approved' | 'cancelled' | 'rejected') => Promise<void>;
  submitFeedback: (appointmentId: string, rating: number, comment: string) => Promise<void>;
  notifications: Notification[];
  markNotificationRead: (id: string) => void;
  medicalRecords: MedicalRecord[];
  testResults: TestResult[];
  respondToInquiry: (inquiryId: number, patientId: string, replyText: string) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsAuthLoading(false);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!user) {
      setAppointments([]);
      return;
    }

    let q;
    if (user.email === 'doctor@gmail.com') {
      q = query(collection(db, 'appointments'));
    } else {
      q = query(collection(db, 'appointments'), where('userId', '==', user.uid));
    }

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const apps = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Appointment[];
      setAppointments(apps);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'appointments');
    });

    return unsubscribe;
  }, [user]);

  const [notifications, setNotifications] = useState<Notification[]>([
    { id: 'n1', message: 'Your Lipid Panel results are ready.', date: '2026-05-02T10:00:00Z', read: false, type: 'test_result' },
    { id: 'n2', message: 'Upcoming checkup tomorrow at 9:00 AM.', date: '2026-05-23T08:00:00Z', read: false, type: 'appointment_reminder' },
  ]);

  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  const logout = () => signOut(auth);
  
  const addAppointment = async (appData: Omit<Appointment, 'id' | 'userId'>) => {
    if (!user) return;
    let querySnapshot;
    try {
      const q = query(collection(db, 'appointments'));
      querySnapshot = await getDocs(q);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'appointments/query');
      throw error;
    }
      
    const isSlotTaken = querySnapshot.docs.some(doc => {
      const data = doc.data();
      return data.doctorId === appData.doctorId && data.date === appData.date && data.time === appData.time && data.status === 'approved';
    });

    if (isSlotTaken) {
      throw new Error('This appointment slot is already booked. Please select another time.');
    }

    const newApp = {
      ...appData,
      status: 'pending',
      userId: user.uid,
    };
    
    try {
      await addDoc(collection(db, 'appointments'), newApp);
      
      setNotifications(prev => [{
        id: Date.now().toString(),
        message: `Appointment requested for ${appData.date} at ${appData.time}.`,
        date: new Date().toISOString(),
        read: false,
        type: 'appointment_reminder'
      }, ...prev]);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'appointments');
      throw error;
    }
  };

  const updateAppointmentStatus = async (appointmentId: string, status: 'approved' | 'cancelled' | 'rejected') => {
    try {
      if (!user || user.email !== 'doctor@gmail.com') return;

      if (status === 'approved') {
        const appToApprove = appointments.find(a => a.id === appointmentId);
        if (appToApprove) {
          const isSlotTaken = appointments.some(a => 
            a.id !== appointmentId && 
            a.status === 'approved' && 
            a.doctorId === appToApprove.doctorId && 
            a.date === appToApprove.date && 
            a.time === appToApprove.time
          );
          if (isSlotTaken) {
            throw new Error('This slot is already booked.');
          }
        }
      }

      await setDoc(doc(db, 'appointments', appointmentId), {
        status
      }, { merge: true });
      
      if (status === 'approved') {
        const approvedApp = appointments.find(a => a.id === appointmentId);
        if (approvedApp) {
          const conflicts = appointments.filter(a => 
            a.id !== appointmentId && 
            a.status === 'pending' && 
            a.doctorId === approvedApp.doctorId && 
            a.date === approvedApp.date && 
            a.time === approvedApp.time
          );
          
          for (const conflict of conflicts) {
            await setDoc(doc(db, 'appointments', conflict.id), {
              status: 'rejected',
              rejectionReason: `Your appointment request for ${approvedApp.date} at ${approvedApp.time} has been rejected because the slot has already been assigned to another patient.`
            }, { merge: true });
          }
        }
      }
      
      setNotifications(prev => [{
        id: Date.now().toString(),
        message: `Appointment ${status} successfully.`,
        date: new Date().toISOString(),
        read: false,
        type: 'general'
      }, ...prev]);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `appointments/${appointmentId}`);
      throw error;
    }
  };

  const submitFeedback = async (appointmentId: string, rating: number, comment: string) => {
    try {
      if (!user) return;
      await setDoc(doc(db, 'appointments', appointmentId), {
        feedback: { rating, comment }
      }, { merge: true });
      
      setNotifications(prev => [{
        id: Date.now().toString(),
        message: 'Thank you! Your feedback has been recorded.',
        date: new Date().toISOString(),
        read: false,
        type: 'general'
      }, ...prev]);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `appointments/${appointmentId}`);
    }
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const respondToInquiry = async (inquiryId: number, patientId: string, replyText: string) => {
    if (!user || user.email !== 'doctor@gmail.com') return;
    try {
      await addDoc(collection(db, 'replies'), {
        inquiryId,
        patientId,
        replyText,
        timestamp: Date.now(),
        adminId: user.uid
      });
      // Optional: add a success notification
      setNotifications(prev => [{
        id: Date.now().toString(),
        message: 'Reply sent successfully.',
        date: new Date().toISOString(),
        read: false,
        type: 'general'
      }, ...prev]);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'replies');
    }
  };

  return (
    <AppContext.Provider value={{
      isLoggedIn: !!user,
      user,
      isAdmin: user?.email === 'doctor@gmail.com',
      logout,
      appointments, addAppointment, updateAppointmentStatus, submitFeedback,
      notifications, markNotificationRead,
      medicalRecords: mockMedicalRecords,
      testResults: mockTestResults,
      respondToInquiry
    }}>
      {!isAuthLoading && children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
