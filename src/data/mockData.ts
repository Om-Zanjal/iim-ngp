import { 
  Patient, 
  TokenItem, 
  Medicine, 
  Bed, 
  Staff, 
  Referral, 
  Claim, 
  OutbreakAlert, 
  ColdChainLog 
} from '../types';

export const INITIAL_PATIENTS: Patient[] = [
  {
    id: "P001",
    name: "Ramesh Kumar",
    age: 42,
    gender: "Male",
    abhaId: "91-4820-1947-3829",
    phone: "9876543210",
    district: "Patna",
    state: "Bihar",
    category: "OBC",
    bloodGroup: "O+",
    address: "Village Mohanpur, Ward 4, Patna Rural",
    visitHistory: [
      {
        id: "V101",
        date: "2026-07-01",
        type: "OPD",
        department: "General Medicine",
        doctorName: "Dr. Alok Nath",
        diagnosis: "Acute Viral Fever",
        symptoms: "High grade fever, chills, body ache, fatigue for 3 days",
        vitals: { temp: "102 °F", bp: "120/80 mmHg", pulse: "98 bpm" },
        prescriptions: [
          { medicineId: "M001", medicineName: "Paracetamol 650mg", dosage: "1-1-1", duration: "5 days", quantity: 15, dispensed: true },
          { medicineId: "M003", medicineName: "Amoxicillin 500mg", dosage: "1-0-1", duration: "5 days", quantity: 10, dispensed: true }
        ],
        labRequests: [
          { id: "L001", testName: "CBC (Complete Blood Count)", status: "Completed", result: "WBC: 4500, Platelets: 180,000 (Normal Dengue negative)", dateRequested: "2026-07-01" }
        ]
      }
    ],
    immunizationRecords: []
  },
  {
    id: "P002",
    name: "Sunita Devi",
    age: 26,
    gender: "Female",
    abhaId: "45-9201-8374-2910",
    phone: "8765432109",
    district: "Patna",
    state: "Bihar",
    category: "Gen",
    bloodGroup: "A+",
    address: "Village Rampur, Near Panchayat Bhavan",
    visitHistory: [
      {
        id: "V102",
        date: "2026-06-15",
        type: "OPD",
        department: "Obstetrics & Gynecology",
        doctorName: "Dr. Priya Sharma",
        diagnosis: "Pregnancy - 24 Weeks Routine Checkup",
        symptoms: "Mild lower backache, general checkup",
        vitals: { temp: "98.4 °F", bp: "110/70 mmHg", pulse: "78 bpm" },
        prescriptions: [
          { medicineId: "M004", medicineName: "Iron & Folic Acid Tablets", dosage: "0-1-0", duration: "30 days", quantity: 30, dispensed: true },
          { medicineId: "M005", medicineName: "Calcium Carbonate 500mg", dosage: "1-0-1", duration: "30 days", quantity: 60, dispensed: true }
        ],
        labRequests: []
      }
    ],
    immunizationRecords: [
      { id: "I001", vaccineName: "Tetanus Toxoid (TT-1)", doseNumber: 1, dateScheduled: "2026-04-12", dateAdministered: "2026-04-12", status: "Administered", batchNo: "TT892" },
      { id: "I002", vaccineName: "Tetanus Toxoid (TT-2)", doseNumber: 2, dateScheduled: "2026-05-15", dateAdministered: "2026-05-15", status: "Administered", batchNo: "TT910" }
    ],
    maternalRecords: {
      pregnancyWeeks: 26,
      ancVisits: 3,
      lastAncDate: "2026-06-15",
      pncStatus: "Under ANC",
      highRisk: false
    }
  },
  {
    id: "P003",
    name: "Baby Aarav",
    age: 1,
    gender: "Male",
    abhaId: "12-8401-2948-5501",
    phone: "9123456780",
    district: "Patna",
    state: "Bihar",
    category: "SC",
    bloodGroup: "B+",
    address: "Harijan Tola, Mohanpur village",
    visitHistory: [
      {
        id: "V103",
        date: "2026-07-02",
        type: "OPD",
        department: "Pediatrics",
        doctorName: "Dr. Priya Sharma",
        diagnosis: "Routine Immunization Visit",
        symptoms: "None",
        vitals: { temp: "98.2 °F", bp: "90/60 mmHg", pulse: "110 bpm" },
        prescriptions: [],
        labRequests: []
      }
    ],
    immunizationRecords: [
      { id: "I101", vaccineName: "BCG", doseNumber: 1, dateScheduled: "2025-07-10", dateAdministered: "2025-07-12", status: "Administered", batchNo: "BCG441" },
      { id: "I102", vaccineName: "OPV (Oral Polio) - 1", doseNumber: 1, dateScheduled: "2025-08-25", dateAdministered: "2025-08-25", status: "Administered", batchNo: "OPV109" },
      { id: "I103", vaccineName: "Pentavalent - 1", doseNumber: 1, dateScheduled: "2025-08-25", dateAdministered: "2025-08-25", status: "Administered", batchNo: "PENT31" },
      { id: "I104", vaccineName: "Measles-Rubella (MR) - 1", doseNumber: 1, dateScheduled: "2026-04-10", dateAdministered: "2026-04-12", status: "Administered", batchNo: "MR992" },
      { id: "I105", vaccineName: "DPT Booster - 1", doseNumber: 1, dateScheduled: "2026-07-15", status: "Scheduled" }
    ]
  },
  {
    id: "P004",
    name: "Saraswati Devi",
    age: 31,
    gender: "Female",
    abhaId: "84-1102-4932-8221",
    phone: "9555666777",
    district: "Patna",
    state: "Bihar",
    category: "ST",
    bloodGroup: "O-",
    address: "Miyanpur Village, Lane 2",
    visitHistory: [
      {
        id: "V104",
        date: "2026-06-28",
        type: "OPD",
        department: "Obstetrics & Gynecology",
        doctorName: "Dr. Priya Sharma",
        diagnosis: "High-Risk Pregnancy (Gestational Hypertension)",
        symptoms: "Swelling in feet, headache, high blood pressure",
        vitals: { temp: "98.6 °F", bp: "145/95 mmHg", pulse: "84 bpm" },
        prescriptions: [
          { medicineId: "M007", medicineName: "Labetalol 100mg", dosage: "1-0-1", duration: "14 days", quantity: 28, dispensed: true },
          { medicineId: "M004", medicineName: "Iron & Folic Acid Tablets", dosage: "0-1-0", duration: "30 days", quantity: 30, dispensed: true }
        ],
        labRequests: [
          { id: "L002", testName: "Urine Routine Protein Check", status: "Completed", result: "Protein: 1+ Trace, Suggestive of Pre-eclampsia", dateRequested: "2026-06-28" }
        ]
      }
    ],
    immunizationRecords: [
      { id: "I003", vaccineName: "Tetanus Toxoid (TT-1)", doseNumber: 1, dateScheduled: "2026-05-10", dateAdministered: "2026-05-12", status: "Administered", batchNo: "TT892" }
    ],
    maternalRecords: {
      pregnancyWeeks: 32,
      ancVisits: 4,
      lastAncDate: "2026-06-28",
      pncStatus: "Under ANC",
      highRisk: true,
      highRiskNotes: "Gestational Hypertension (BP: 145/95 mmHg), urine protein 1+. Needs strict bi-weekly monitoring."
    }
  }
];

export const INITIAL_TOKENS: TokenItem[] = [
  {
    id: "T001",
    tokenNumber: "MED-001",
    patientId: "P001",
    patientName: "Ramesh Kumar",
    department: "General Medicine",
    status: "Completed",
    timeGenerated: "08:15 AM",
    doctorName: "Dr. Alok Nath"
  },
  {
    id: "T002",
    tokenNumber: "OBG-001",
    patientId: "P002",
    patientName: "Sunita Devi",
    department: "Obstetrics & Gynecology",
    status: "Completed",
    timeGenerated: "08:30 AM",
    doctorName: "Dr. Priya Sharma"
  },
  {
    id: "T003",
    tokenNumber: "MED-002",
    patientId: "P004",
    patientName: "Saraswati Devi",
    department: "Obstetrics & Gynecology",
    status: "In-Consultation",
    timeGenerated: "09:00 AM",
    doctorName: "Dr. Priya Sharma"
  },
  {
    id: "T004",
    tokenNumber: "PED-001",
    patientId: "P003",
    patientName: "Baby Aarav",
    department: "Pediatrics",
    status: "Waiting",
    timeGenerated: "09:15 AM",
    doctorName: "Dr. Priya Sharma"
  }
];

export const INITIAL_MEDICINES: Medicine[] = [
  {
    id: "M001",
    name: "Paracetamol 650mg",
    category: "Analgesics & Antipyretics",
    stock: 2450,
    unit: "Tablets",
    reorderLevel: 500,
    batches: [
      { batchNumber: "PCM721", expiryDate: "2027-12-15", quantity: 1500 },
      { batchNumber: "PCM804", expiryDate: "2026-09-10", quantity: 950 }
    ]
  },
  {
    id: "M002",
    name: "ORS (Oral Rehydration Salts)",
    category: "Electrolytes",
    stock: 120,
    unit: "Sachets",
    reorderLevel: 200, // Trigger Low Stock alert
    batches: [
      { batchNumber: "ORS112", expiryDate: "2026-08-01", quantity: 120 }
    ]
  },
  {
    id: "M003",
    name: "Amoxicillin 500mg",
    category: "Antibiotics",
    stock: 800,
    unit: "Tablets",
    reorderLevel: 300,
    batches: [
      { batchNumber: "AMX492", expiryDate: "2027-03-20", quantity: 500 },
      { batchNumber: "AMX311", expiryDate: "2026-07-28", quantity: 300 } // Near Expiry!
    ]
  },
  {
    id: "M004",
    name: "Iron & Folic Acid Tablets",
    category: "Maternal Health Supplies",
    stock: 5000,
    unit: "Tablets",
    reorderLevel: 1000,
    batches: [
      { batchNumber: "IFA921", expiryDate: "2028-01-10", quantity: 5000 }
    ]
  },
  {
    id: "M005",
    name: "Calcium Carbonate 500mg",
    category: "Maternal Health Supplies",
    stock: 4200,
    unit: "Tablets",
    reorderLevel: 800,
    batches: [
      { batchNumber: "CAL551", expiryDate: "2027-11-30", quantity: 4200 }
    ]
  },
  {
    id: "M006",
    name: "Pentavalent Vaccine",
    category: "Vaccines",
    stock: 45,
    unit: "Vials",
    reorderLevel: 50, // Trigger low stock alert
    batches: [
      { batchNumber: "PENT90", expiryDate: "2026-10-15", quantity: 45 }
    ]
  },
  {
    id: "M007",
    name: "Labetalol 100mg",
    category: "Antihypertensives",
    stock: 350,
    unit: "Tablets",
    reorderLevel: 100,
    batches: [
      { batchNumber: "LAB101", expiryDate: "2027-05-15", quantity: 350 }
    ]
  },
  {
    id: "M008",
    name: "Artesunate Combined Therapy (ACT)",
    category: "Antimalarials",
    stock: 12,
    unit: "Kits",
    reorderLevel: 30, // Low stock, critical during outbreak seasons!
    batches: [
      { batchNumber: "ACT882", expiryDate: "2026-08-30", quantity: 12 }
    ]
  }
];

export const INITIAL_BEDS: Bed[] = [
  { id: "B001", bedNumber: "GW-01", ward: "General Ward", isOccupied: false },
  { id: "B002", bedNumber: "GW-02", ward: "General Ward", isOccupied: false },
  { id: "B003", bedNumber: "GW-03", ward: "General Ward", isOccupied: true, patientId: "P001", patientName: "Ramesh Kumar", admissionDate: "2026-07-02" },
  { id: "B004", bedNumber: "MW-01", ward: "Maternity Ward", isOccupied: false },
  { id: "B005", bedNumber: "MW-02", ward: "Maternity Ward", isOccupied: false },
  { id: "B006", bedNumber: "EW-01", ward: "Emergency Ward", isOccupied: true, patientId: "P004", patientName: "Saraswati Devi", admissionDate: "2026-07-03" },
  { id: "B007", bedNumber: "EW-02", ward: "Emergency Ward", isOccupied: false },
  { id: "B008", bedNumber: "IW-01", ward: "Isolation Ward", isOccupied: false }
];

export const INITIAL_STAFF: Staff[] = [
  {
    id: "S001",
    name: "Dr. Alok Nath",
    role: "Doctor",
    phone: "9988776655",
    email: "alok.nath@gov.in",
    specialization: "General Medicine / Medical Officer",
    attendance: {
      "2026-07-03": { checkIn: "08:45 AM", checkOut: "04:30 PM", status: "Present" },
      "2026-07-04": { checkIn: "08:50 AM", status: "Present" }
    },
    roster: {
      "Monday": "General OPD (09:00 - 15:00)",
      "Tuesday": "General OPD (09:00 - 15:00)",
      "Wednesday": "General OPD (09:00 - 15:00)",
      "Thursday": "General OPD (09:00 - 15:00)",
      "Friday": "General OPD (09:00 - 15:00)",
      "Saturday": "Emergency Roster (09:00 - 13:00)"
    }
  },
  {
    id: "S002",
    name: "Dr. Priya Sharma",
    role: "Doctor",
    phone: "9988776644",
    email: "priya.sharma@gov.in",
    specialization: "Pediatrics & Gynae Support",
    attendance: {
      "2026-07-03": { checkIn: "09:05 AM", checkOut: "04:00 PM", status: "Present" },
      "2026-07-04": { checkIn: "08:55 AM", status: "Present" }
    },
    roster: {
      "Monday": "Maternity ANC Clinic (09:00 - 15:00)",
      "Tuesday": "Pediatrics / Immunization (09:00 - 15:00)",
      "Wednesday": "Maternity Clinic (09:00 - 15:00)",
      "Thursday": "Pediatrics Clinic (09:00 - 15:00)",
      "Friday": "Maternity & FP Clinic (09:00 - 15:00)",
      "Saturday": "On Call Leave"
    }
  },
  {
    id: "S003",
    name: "Sister Meena Oonchan",
    role: "Nurse",
    phone: "9988775533",
    email: "meena.o@gov.in",
    attendance: {
      "2026-07-03": { checkIn: "07:55 AM", checkOut: "02:00 PM", status: "Present" },
      "2026-07-04": { checkIn: "08:00 AM", status: "Present" }
    },
    roster: {
      "Monday": "Ward Duty (08:00 - 14:00)",
      "Tuesday": "Ward Duty (08:00 - 14:00)",
      "Wednesday": "Ward Duty (08:00 - 14:00)",
      "Thursday": "Ward Duty (08:00 - 14:00)",
      "Friday": "Ward Duty (08:00 - 14:00)",
      "Saturday": "Ward Duty (08:00 - 14:00)"
    }
  },
  {
    id: "S004",
    name: "Mr. Rajeev Ranjan",
    role: "Pharmacist",
    phone: "9988775511",
    email: "rajeev.r@gov.in",
    attendance: {
      "2026-07-03": { checkIn: "08:50 AM", checkOut: "05:00 PM", status: "Present" },
      "2026-07-04": { checkIn: "08:48 AM", status: "Present" }
    },
    roster: {
      "Monday": "Dispensing Counter (09:00 - 17:00)",
      "Tuesday": "Dispensing Counter (09:00 - 17:00)",
      "Wednesday": "Dispensing Counter (09:00 - 17:00)",
      "Thursday": "Dispensing & Stock Taking (09:00 - 17:00)",
      "Friday": "Dispensing Counter (09:00 - 17:00)",
      "Saturday": "Dispensing Counter (09:00 - 13:00)"
    }
  },
  {
    id: "S005",
    name: "Kiran Devi",
    role: "ANM",
    phone: "9911223344",
    email: "kiran.anm@gov.in",
    attendance: {
      "2026-07-03": { checkIn: "09:00 AM", checkOut: "05:00 PM", status: "Present" },
      "2026-07-04": { checkIn: "09:12 AM", status: "Present" }
    },
    roster: {
      "Monday": "Field Visit (Mohanpur)",
      "Tuesday": "Field Visit (Rampur)",
      "Wednesday": "PHC Immunization Camp (09:00 - 16:00)",
      "Thursday": "Field Visit (Miyanpur)",
      "Friday": "Field Visit (Gopalpur)",
      "Saturday": "ANM Center Meeting"
    }
  }
];

export const INITIAL_REFERRALS: Referral[] = [
  {
    id: "REF001",
    patientId: "P004",
    patientName: "Saraswati Devi",
    referringFacility: "Mohanpur PHC",
    targetFacility: "Patna Sadar CHC (District Chain)",
    reason: "Pre-eclampsia management / High risk gestation with urine protein 1+",
    specialtyRequired: "Advanced Obstetrics",
    urgency: "Urgent",
    status: "Initiated",
    dateInitiated: "2026-07-03"
  }
];

export const INITIAL_CLAIMS: Claim[] = [
  {
    id: "CLM001",
    patientName: "Ramesh Kumar",
    abhaId: "91-4820-1947-3829",
    treatmentName: "Severe Viral Fever Management (IPD Ward)",
    amount: 8500,
    preAuthStatus: "Approved",
    claimStatus: "Submitted",
    submissionDate: "2026-07-03"
  },
  {
    id: "CLM002",
    patientName: "Saraswati Devi",
    abhaId: "84-1102-4932-8221",
    treatmentName: "Maternity Pre-Eclampsia Stabilisation",
    amount: 14000,
    preAuthStatus: "Approved",
    claimStatus: "Not Submitted"
  }
];

export const INITIAL_OUTBREAKS: OutbreakAlert[] = [
  {
    id: "OUT001",
    disease: "Dengue Fever",
    casesCount: 14,
    thresholdLevel: 8,
    severity: "Outbreak Alert",
    villageArea: "Mohanpur Ward 4",
    dateLogged: "2026-07-01"
  },
  {
    id: "OUT002",
    disease: "Tuberculosis (TB)",
    casesCount: 5,
    thresholdLevel: 10,
    severity: "Normal",
    villageArea: "Rampur Rural",
    dateLogged: "2026-06-20"
  },
  {
    id: "OUT003",
    disease: "Chikungunya",
    casesCount: 6,
    thresholdLevel: 5,
    severity: "Watch",
    villageArea: "Miyanpur Village",
    dateLogged: "2026-07-02"
  }
];

export const INITIAL_COLD_CHAIN: ColdChainLog[] = [
  { id: "C001", fridgeName: "ILR-1 (Main Vaccine Fridge)", temperature: 4.2, status: "Normal", timestamp: "10 mins ago" },
  { id: "C002", fridgeName: "Deep Freezer (OPV storage)", temperature: -18.5, status: "Normal", timestamp: "15 mins ago" },
  { id: "C003", fridgeName: "ILR-2 (ANC & Backup)", temperature: 9.1, status: "Warning", timestamp: "2 mins ago" } // Temperature high!
];

// Helper functions for Local Storage Persistence
export const loadFromStorage = <T>(key: string, initial: T): T => {
  const data = localStorage.getItem(`phc_${key}`);
  if (data) {
    try {
      return JSON.parse(data) as T;
    } catch (e) {
      console.error(`Failed parsing ${key}`, e);
    }
  }
  return initial;
};

export const saveToStorage = <T>(key: string, data: T): void => {
  localStorage.setItem(`phc_${key}`, JSON.stringify(data));
};
