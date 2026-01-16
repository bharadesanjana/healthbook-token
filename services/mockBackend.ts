
import { Appointment, AppointmentStatus, Department, Doctor, NotificationItem } from '../types';

// Constants
const STORAGE_KEY_APPOINTMENTS = 'hb_appointments';
const STORAGE_KEY_NOTIFICATIONS = 'hb_notifications';
const STORAGE_KEY_CURRENT_USER = 'hb_current_user';

// Types for Auth
export interface User {
    id: string; // Google Subject ID
    name: string;
    phone: string;
    email: string;
    photoUrl?: string;
    age?: string;
    bloodGroup?: string;
}

// Seed Data
export const DOCTORS: Doctor[] = [
  // Emergency (24/7)
  { id: 'er1', name: 'Dr. Critical Care (ER)', department: Department.EMERGENCY, availability: '24/7 Available' },
  { id: 'er2', name: 'Triage Nurse Station', department: Department.EMERGENCY, availability: '24/7 Available' },
  
  // General
  { id: 'd1', name: 'Dr. Sarah Smith', department: Department.GENERAL, availability: '09:00 AM - 02:00 PM' },
  
  // Specialist
  { id: 'd2', name: 'Dr. John Doe', department: Department.DENTIST, availability: '10:00 AM - 06:00 PM' },
  { id: 'd3', name: 'Dr. Emily White', department: Department.EYE, availability: '09:00 AM - 01:00 PM' },
  { id: 'd4', name: 'Dr. Robert Brown', department: Department.ORTHO, availability: '02:00 PM - 08:00 PM' },
  
  // Lab
  { id: 'l1', name: 'Lab Counter A', department: Department.LAB, availability: '07:00 AM - 09:00 PM' },
  { id: 'l2', name: 'X-Ray Room 1', department: Department.LAB, availability: '08:00 AM - 08:00 PM' },
  
  // Pharmacy
  { id: 'p1', name: 'Pharmacy Dispensing 1', department: Department.PHARMACY, availability: '24/7 Available' },
  { id: 'p2', name: 'Pharmacy Dispensing 2', department: Department.PHARMACY, availability: '09:00 AM - 10:00 PM' },
];

export const HOSPITALS = ['City General Hospital', 'HealthBook Clinic', 'Downtown Medical Center'];

// Helper to simulate DB delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Helper for duration
export const getDepartmentDuration = (dept: Department): number => {
    switch (dept) {
        case Department.PHARMACY: return 5;
        case Department.LAB: return 10;
        case Department.EMERGENCY: return 20;
        case Department.DENTIST: return 30; // Dentists take longer
        default: return 15; // General and others
    }
};

// --- Auth & User Logic ---

// Helper to decode JWT (Client-side only for demo purposes)
const parseJwt = (token: string) => {
    try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function(c) {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));
        return JSON.parse(jsonPayload);
    } catch (e) {
        console.error("Failed to decode JWT", e);
        return null;
    }
};

export const loginWithGoogle = async (credential: string): Promise<User | null> => {
    // 1. Decode the JWT to get user profile
    const payload = parseJwt(credential);
    
    if (!payload) return null;

    // 2. Extract fields (Standard Google JWT claims)
    const googleUser: User = {
        id: payload.sub,
        name: payload.name,
        email: payload.email,
        photoUrl: payload.picture,
        phone: "+1 (555) 000-0000", 
        age: "30", 
        bloodGroup: "O+" 
    };
    
    localStorage.setItem(STORAGE_KEY_CURRENT_USER, JSON.stringify(googleUser));
    return googleUser;
};

// Fallback for when API Key is missing
export const loginDemoUser = async (): Promise<User> => {
    await delay(600);
    const demoUser: User = {
        id: "demo-patient-001",
        name: "Demo Patient",
        email: "demo@healthbook.com",
        photoUrl: "https://ui-avatars.com/api/?name=Demo+Patient&background=0D9488&color=fff",
        phone: "+1 (555) 123-4567",
        age: "25",
        bloodGroup: "B+"
    };
    localStorage.setItem(STORAGE_KEY_CURRENT_USER, JSON.stringify(demoUser));
    return demoUser;
};

export const logoutUser = () => {
    localStorage.removeItem(STORAGE_KEY_CURRENT_USER);
    localStorage.removeItem('hb_selected_hospital');
};

export const getCurrentUser = (): User | null => {
    const u = localStorage.getItem(STORAGE_KEY_CURRENT_USER);
    return u ? JSON.parse(u) : null;
};

export const registerUser = async (name: string, phone: string, password: string, age: string, bloodGroup: string): Promise<User> => {
    await delay(800);
    const newUser: User = {
        id: `PAT-${Date.now().toString().slice(-6)}`,
        name: name,
        email: `${name.toLowerCase().replace(/\s+/g, '.')}@example.com`,
        phone: phone,
        age: age,
        bloodGroup: bloodGroup,
        photoUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=0D9488&color=fff`
    };
    localStorage.setItem(STORAGE_KEY_CURRENT_USER, JSON.stringify(newUser));
    return newUser;
};

// --- Data Access Layer ---

const getAppointments = (): Appointment[] => {
  const data = localStorage.getItem(STORAGE_KEY_APPOINTMENTS);
  return data ? JSON.parse(data) : [];
};

const saveAppointments = (apps: Appointment[]) => {
  localStorage.setItem(STORAGE_KEY_APPOINTMENTS, JSON.stringify(apps));
};

const getNotifications = (): NotificationItem[] => {
  const data = localStorage.getItem(STORAGE_KEY_NOTIFICATIONS);
  return data ? JSON.parse(data) : [];
};

const saveNotifications = (notes: NotificationItem[]) => {
  localStorage.setItem(STORAGE_KEY_NOTIFICATIONS, JSON.stringify(notes));
};

// --- Business Logic ---

export const generateToken = (dept: Department): string => {
  const apps = getAppointments();
  const count = apps.filter(a => a.department === dept).length;
  
  let prefix = 'GEN';
  if (dept === Department.EMERGENCY) prefix = 'EMR';
  else if (dept === Department.LAB) prefix = 'LAB';
  else if (dept === Department.PHARMACY) prefix = 'PHR';
  else if (dept === Department.DENTIST) prefix = 'DEN';
  else if (dept === Department.EYE) prefix = 'EYE';
  else if (dept === Department.ORTHO) prefix = 'ORT';

  return `${prefix}-${String(count + 1).padStart(3, '0')}`;
};

export const bookAppointment = async (
  patientName: string,
  phoneNumber: string, 
  hospital: string,
  doctorId: string,
  dept: Department,
  date: string,
  time: string
): Promise<Appointment> => {
  await delay(500); 
  const apps = getAppointments();
  
  const doctor = DOCTORS.find(d => d.id === doctorId);
  const token = generateToken(dept);
  const duration = getDepartmentDuration(dept);

  const newApp: Appointment = {
    id: Date.now().toString(),
    patientName,
    phoneNumber,
    hospitalName: hospital,
    doctorName: doctor?.name || 'Counter',
    department: dept,
    date,
    time,
    tokenNumber: token,
    status: AppointmentStatus.WAITING,
    queuePosition: 0, 
    estimatedDurationMins: duration
  };

  saveAppointments([...apps, newApp]);
  addNotification('Token Generated', `Your request for ${dept} is confirmed. Token: ${token}`, 'UPCOMING');
  return newApp;
};

export const getMyLatestAppointment = (): Appointment | undefined => {
  const apps = getAppointments();
  return apps.filter(a => a.status !== AppointmentStatus.CANCELLED && a.status !== AppointmentStatus.COMPLETED).pop();
};

export const getAllMyAppointments = (): Appointment[] => {
  return getAppointments().reverse();
};

export const getQueueStatus = (dept: Department) => {
  const apps = getAppointments();
  const deptApps = apps.filter(a => a.department === dept && (a.status === AppointmentStatus.WAITING || a.status === AppointmentStatus.SERVING));
  
  const serving = deptApps.find(a => a.status === AppointmentStatus.SERVING);
  const waitingList = deptApps.filter(a => a.status === AppointmentStatus.WAITING);

  return {
    nowServing: serving ? serving.tokenNumber : 'None',
    waitingCount: waitingList.length,
    list: waitingList
  };
};

export const cancelAppointment = async (id: string) => {
  await delay(300);
  const apps = getAppointments();
  const updated = apps.map(a => a.id === id ? { ...a, status: AppointmentStatus.CANCELLED } : a);
  saveAppointments(updated);
  addNotification('Appointment Cancelled', 'Your appointment has been cancelled successfully.', 'UPDATE');
};

// --- Reception Logic ---

export const receptionGetQueue = (dept: Department): Appointment[] => {
  const apps = getAppointments();
  return apps.filter(a => a.department === dept && (a.status === AppointmentStatus.WAITING || a.status === AppointmentStatus.SERVING));
};

export const receptionGetCounts = (): Record<Department, number> => {
  const apps = getAppointments();
  const counts: any = {};
  Object.values(Department).forEach(dept => {
    counts[dept] = apps.filter(a => a.department === dept && a.status === AppointmentStatus.WAITING).length;
  });
  return counts;
};

export const receptionCallNext = (dept: Department) => {
  const apps = getAppointments();
  let modified = false;

  // 1. Finish current serving
  const servingIndex = apps.findIndex(a => a.department === dept && a.status === AppointmentStatus.SERVING);
  if (servingIndex !== -1) {
    apps[servingIndex].status = AppointmentStatus.COMPLETED;
    modified = true;
  }

  // 2. Start next waiting
  const nextIndex = apps.findIndex(a => a.department === dept && a.status === AppointmentStatus.WAITING);
  if (nextIndex !== -1) {
    apps[nextIndex].status = AppointmentStatus.SERVING;
    modified = true;
    
    addNotification('Your Turn!', `Token ${apps[nextIndex].tokenNumber} is now being served.`, 'UPDATE');
    
    const approachingList = apps.filter((a, idx) => a.department === dept && a.status === AppointmentStatus.WAITING && idx > nextIndex);
    if (approachingList.length > 0) {
        addNotification('Get Ready', `You are next in line for ${dept}.`, 'UPDATE');
    }
    if (approachingList.length > 1) {
         addNotification('Queue Update', `Queue is moving. You are 2nd in line.`, 'UPDATE');
    }
  }

  if (modified) saveAppointments(apps);
};

// --- Notification Logic ---

export const addNotification = (title: string, message: string, type: NotificationItem['type']) => {
  const notes = getNotifications();
  const newNote: NotificationItem = {
    id: Date.now().toString(),
    title,
    message,
    type,
    timestamp: new Date().toISOString(),
    read: false
  };
  saveNotifications([newNote, ...notes]);
};

export const fetchNotifications = () => getNotifications();
export const getUnreadNotificationCount = () => getNotifications().filter(n => !n.read).length;
export const markNotificationsRead = () => {
    const notes = getNotifications();
    const updated = notes.map(n => ({...n, read: true}));
    saveNotifications(updated);
};
