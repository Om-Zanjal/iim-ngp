export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  abhaId: string; // 14-digit ABHA ID, format: XX-XXXX-XXXX-XXXX
  phone: string;
  district: string;
  state: string;
  category: string; // Gen, OBC, SC, ST
  bloodGroup: string;
  address: string;
  visitHistory: VisitRecord[];
  immunizationRecords: ImmunizationRecord[];
  maternalRecords?: MaternalRecord;
}

export interface VisitRecord {
  id: string;
  date: string;
  type: 'OPD' | 'IPD';
  department: string;
  doctorName: string;
  diagnosis: string;
  symptoms: string;
  vitals: {
    temp: string;
    bp: string;
    pulse: string;
  };
  prescriptions: PrescriptionItem[];
  labRequests: LabRequest[];
}

export interface PrescriptionItem {
  medicineId: string;
  medicineName: string;
  dosage: string; // e.g. "1-0-1" or "1 time daily"
  duration: string; // e.g. "5 days"
  quantity: number;
  dispensed: boolean;
}

export interface LabRequest {
  id: string;
  testName: string;
  status: 'Pending' | 'Completed';
  result?: string;
  dateRequested: string;
}

export interface ImmunizationRecord {
  id: string;
  vaccineName: string;
  doseNumber: number;
  dateScheduled: string;
  dateAdministered?: string;
  status: 'Scheduled' | 'Administered' | 'Overdue';
  batchNo?: string;
}

export interface MaternalRecord {
  pregnancyWeeks: number;
  ancVisits: number;
  lastAncDate: string;
  pncStatus: 'Not Applicable' | 'Under ANC' | 'PNC Completed' | 'PNC Scheduled';
  highRisk: boolean;
  highRiskNotes?: string;
}

export interface TokenItem {
  id: string;
  tokenNumber: string; // e.g. GEN-005
  patientId: string;
  patientName: string;
  department: string;
  status: 'Waiting' | 'In-Consultation' | 'Completed' | 'Missed';
  timeGenerated: string;
  doctorName: string;
}

export interface Medicine {
  id: string;
  name: string;
  category: string; // e.g. Antibiotics, Analgesics, Vaccines
  stock: number;
  unit: string; // e.g. Tablets, Vials, Bottles
  reorderLevel: number;
  batches: MedicineBatch[];
}

export interface MedicineBatch {
  batchNumber: string;
  expiryDate: string;
  quantity: number;
}

export interface Bed {
  id: string;
  bedNumber: string;
  ward: 'General Ward' | 'Maternity Ward' | 'Emergency Ward' | 'Isolation Ward';
  isOccupied: boolean;
  patientId?: string;
  patientName?: string;
  admissionDate?: string;
}

export interface Staff {
  id: string;
  name: string;
  role: 'Doctor' | 'Nurse' | 'Pharmacist' | 'Receptionist' | 'Lab Technician' | 'ANM';
  phone: string;
  email: string;
  specialization?: string;
  attendance: {
    [date: string]: {
      checkIn: string;
      checkOut?: string;
      status: 'Present' | 'Absent' | 'On Leave';
    }
  };
  roster: {
    [day: string]: string; // Shift name, e.g. "Morning (08:00 - 14:00)"
  };
}

export interface Referral {
  id: string;
  patientId: string;
  patientName: string;
  referringFacility: string; // PHC/CHC name
  targetFacility: string; // CHC / District Hospital
  reason: string;
  specialtyRequired: string;
  urgency: 'Routine' | 'Urgent' | 'Emergency';
  status: 'Initiated' | 'Accepted' | 'Dispatched' | 'Completed';
  dateInitiated: string;
}

export interface Claim {
  id: string;
  patientName: string;
  abhaId: string;
  treatmentName: string;
  amount: number;
  preAuthStatus: 'Pending' | 'Approved' | 'Rejected';
  claimStatus: 'Not Submitted' | 'Submitted' | 'Approved' | 'Settled' | 'Rejected';
  submissionDate?: string;
}

export interface OutbreakAlert {
  id: string;
  disease: string; // e.g. Dengue, TB, Malaria
  casesCount: number;
  thresholdLevel: number;
  severity: 'Normal' | 'Watch' | 'Outbreak Alert';
  villageArea: string;
  dateLogged: string;
}

export interface ColdChainLog {
  id: string;
  fridgeName: string;
  temperature: number; // in Celsius (ideal 2-8 C)
  status: 'Normal' | 'Warning' | 'Critical';
  timestamp: string;
}
