export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  image: string;
  bio: string;
}

export interface Department {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface Appointment {
  id: string;
  patientName: string;
  doctorId: string;
  departmentId: string;
  date: string;
  time: string;
  status: 'pending' | 'approved' | 'upcoming' | 'completed' | 'cancelled' | 'rejected';
  rejectionReason?: string;
  feedback?: {
    rating: number;
    comment: string;
  };
  userId?: string;
}

export interface MedicalRecord {
  id: string;
  date: string;
  recordType: string;
  doctor: string;
  notes: string;
  documentUrl?: string; // Mock URL for download
}

export interface TestResult {
  id: string;
  date: string;
  testName: string;
  result: 'Normal' | 'Abnormal' | 'Pending' | 'Inconclusive';
  value: string;
  referenceRange: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  imageUrl: string;
}

export interface Notification {
  id: string;
  message: string;
  date: string;
  read: boolean;
  type: 'appointment_reminder' | 'test_result' | 'general';
}
