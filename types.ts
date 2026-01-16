
// Add global definition for Google Identity Services
declare global {
  interface Window {
    google: {
      accounts: {
        id: {
          initialize: (config: any) => void;
          renderButton: (parent: HTMLElement | null, options: any) => void;
          prompt: () => void;
        };
      };
    };
  }
}

export enum UserRole {
  PATIENT = 'PATIENT',
  RECEPTION = 'RECEPTION'
}

export enum Department {
  EMERGENCY = 'Emergency / Trauma',
  GENERAL = 'General Physician',
  DENTIST = 'Dentist',
  EYE = 'Eye Care',
  ORTHO = 'Orthopedic',
  LAB = 'Laboratory / Pathology',
  PHARMACY = 'Pharmacy'
}

export enum AppointmentStatus {
  PENDING = 'PENDING', // Booked but not yet in active queue logic for the day (simplification)
  WAITING = 'WAITING', // In the queue
  SERVING = 'SERVING', // Currently with doctor
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

export interface Doctor {
  id: string;
  name: string;
  department: Department;
  availability: string; // Added availability time range
}

export interface Appointment {
  id: string;
  patientName: string;
  phoneNumber?: string; 
  hospitalName: string;
  doctorName: string;
  department: Department;
  date: string;
  time: string;
  tokenNumber: string; // e.g., GEN-001
  status: AppointmentStatus;
  queuePosition: number; // Snapshot of position when booked
  estimatedDurationMins: number; // Avg time per patient
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'UPCOMING' | 'UPDATE' | 'DELAY';
  timestamp: string;
  read: boolean;
}
