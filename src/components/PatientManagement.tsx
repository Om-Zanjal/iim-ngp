import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  User, 
  Phone, 
  Fingerprint, 
  MapPin, 
  Heart, 
  Users, 
  Clock, 
  ChevronRight, 
  X,
  PlusCircle,
  TrendingDown,
  CheckCircle,
  FileCheck2,
  Syringe
} from 'lucide-react';
import { Patient, VisitRecord, PrescriptionItem, LabRequest } from '../types';
import { translations, Language } from '../locales/translations';

interface PatientManagementProps {
  lang: Language;
  patients: Patient[];
  onAddPatient: (patient: Patient) => void;
  onAddVisit: (patientId: string, visit: VisitRecord) => void;
  medicinesList: { id: string; name: string }[];
}

export const PatientManagement: React.FC<PatientManagementProps> = ({
  lang,
  patients,
  onAddPatient,
  onAddVisit,
  medicinesList,
}) => {
  const t = translations[lang];

  // UI state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [isRegistering, setIsRegistering] = useState(false);
  const [isAddingVisit, setIsAddingVisit] = useState(false);

  // New Patient Form state
  const [newName, setNewName] = useState('');
  const [newAge, setNewAge] = useState<number | ''>('');
  const [newGender, setNewGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [newPhone, setNewPhone] = useState('');
  const [newCategory, setNewCategory] = useState('Gen');
  const [newBloodGroup, setNewBloodGroup] = useState('O+');
  const [newAddress, setNewAddress] = useState('');
  const [newDistrict, setNewDistrict] = useState('Patna');
  const [newState, setNewState] = useState('Bihar');
  const [generatedAbha, setGeneratedAbha] = useState('');

  // New Visit Form state
  const [visitType, setVisitType] = useState<'OPD' | 'IPD'>('OPD');
  const [visitDept, setVisitDept] = useState('General Medicine');
  const [visitDoctor, setVisitDoctor] = useState('Dr. Alok Nath');
  const [visitSymptoms, setVisitSymptoms] = useState('');
  const [visitDiagnosis, setVisitDiagnosis] = useState('');
  const [vitalTemp, setVitalTemp] = useState('');
  const [vitalBp, setVitalBp] = useState('');
  const [vitalPulse, setVitalPulse] = useState('');
  
  // Custom prescription builder state
  const [prescMedId, setPrescMedId] = useState('');
  const [prescDosage, setPrescDosage] = useState('1-0-1');
  const [prescDuration, setPrescDuration] = useState('5 days');
  const [prescQty, setPrescQty] = useState(10);
  const [tempPrescriptions, setTempPrescriptions] = useState<PrescriptionItem[]>([]);

  // Lab Requests Builder
  const [labTestName, setLabTestName] = useState('');
  const [tempLabs, setTempLabs] = useState<LabRequest[]>([]);

  // Handle ABHA ID generation
  const handleGenerateAbha = () => {
    const num = () => Math.floor(1000 + Math.random() * 9000);
    const code = `${Math.floor(10 + Math.random() * 89)}-${num()}-${num()}-${num()}`;
    setGeneratedAbha(code);
  };

  const handleRegisterPatientSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newAge || !newPhone) return;

    const abha = generatedAbha || `${Math.floor(10 + Math.random() * 89)}-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`;

    const newPatient: Patient = {
      id: `P${Math.floor(100 + Math.random() * 900)}`,
      name: newName,
      age: Number(newAge),
      gender: newGender,
      phone: newPhone,
      abhaId: abha,
      category: newCategory,
      bloodGroup: newBloodGroup,
      address: newAddress,
      district: newDistrict,
      state: newState,
      visitHistory: [],
      immunizationRecords: []
    };

    onAddPatient(newPatient);
    setIsRegistering(false);
    
    // Reset Form
    setNewName('');
    setNewAge('');
    setNewPhone('');
    setNewAddress('');
    setGeneratedAbha('');
  };

  const handleAddVisitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatient || !visitDiagnosis) return;

    const newVisit: VisitRecord = {
      id: `V${Math.floor(100 + Math.random() * 900)}`,
      date: new Date().toISOString().split('T')[0],
      type: visitType,
      department: visitDept,
      doctorName: visitDoctor,
      diagnosis: visitDiagnosis,
      symptoms: visitSymptoms,
      vitals: {
        temp: vitalTemp || "98.6 °F",
        bp: vitalBp || "120/80 mmHg",
        pulse: vitalPulse || "72 bpm"
      },
      prescriptions: tempPrescriptions,
      labRequests: tempLabs
    };

    onAddVisit(selectedPatient.id, newVisit);
    
    // Update active modal status
    const updatedPatient = {
      ...selectedPatient,
      visitHistory: [newVisit, ...selectedPatient.visitHistory]
    };
    setSelectedPatient(updatedPatient);
    
    // Reset
    setIsAddingVisit(false);
    setVisitSymptoms('');
    setVisitDiagnosis('');
    setVitalTemp('');
    setVitalBp('');
    setVitalPulse('');
    setTempPrescriptions([]);
    setTempLabs([]);
  };

  const handleAddPrescriptionToTempList = () => {
    if (!prescMedId) return;
    const med = medicinesList.find(m => m.id === prescMedId);
    if (!med) return;

    const item: PrescriptionItem = {
      medicineId: med.id,
      medicineName: med.name,
      dosage: prescDosage,
      duration: prescDuration,
      quantity: Number(prescQty),
      dispensed: false
    };

    setTempPrescriptions([...tempPrescriptions, item]);
  };

  const handleAddLabToTempList = () => {
    if (!labTestName) return;

    const req: LabRequest = {
      id: `L${Math.floor(100 + Math.random() * 900)}`,
      testName: labTestName,
      status: 'Pending',
      dateRequested: new Date().toISOString().split('T')[0]
    };

    setTempLabs([...tempLabs, req]);
    setLabTestName('');
  };

  // Filter patients
  const filteredPatients = patients.filter(p => {
    const q = searchQuery.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.abhaId.toLowerCase().includes(q) ||
      p.phone.includes(q)
    );
  });

  return (
    <div id="patient-management-view" className="space-y-6">
      {/* Search Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{t.patients}</h1>
          <p className="text-sm text-slate-500">
            {lang === 'en' ? 'Register patient profiles and record electronic medical records (EMR).' : 'मरीज प्रोफाइल पंजीकृत करें और इलेक्ट्रॉनिक मेडिकल रिकॉर्ड (EMR) दर्ज करें।'}
          </p>
        </div>
        <button
          onClick={() => setIsRegistering(true)}
          className="flex items-center justify-center space-x-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs py-2.5 px-4 rounded-lg tracking-wide shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>{t.registerPatient}</span>
        </button>
      </div>

      {/* Main Search & List layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: Search & Patients list */}
        <div className="lg:col-span-1 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-lg pl-9 pr-4 py-3 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 placeholder-slate-400"
            />
          </div>

          <div className="bg-white border border-slate-200/80 rounded-xl overflow-hidden max-h-[580px] overflow-y-auto">
            <div className="p-4 border-b border-slate-100 bg-slate-50/50">
              <span className="text-xs font-bold text-slate-500 tracking-wide uppercase">
                {lang === 'en' ? `REGISTERED PATIENTS (${filteredPatients.length})` : `पंजीकृत मरीज (${filteredPatients.length})`}
              </span>
            </div>
            <div className="divide-y divide-slate-100">
              {filteredPatients.length === 0 ? (
                <div className="p-6 text-center text-slate-400 text-xs font-medium">
                  {t.noRecords}
                </div>
              ) : (
                filteredPatients.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => setSelectedPatient(p)}
                    className={`p-4 hover:bg-slate-50/80 cursor-pointer transition-colors ${
                      selectedPatient?.id === p.id ? 'bg-teal-50/50 hover:bg-teal-50/50 border-l-4 border-teal-600 pl-3' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-sm text-slate-900 block">{p.name}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 uppercase">
                        {p.gender} • {p.age} Yrs
                      </span>
                    </div>
                    <div className="mt-2 space-y-1 text-slate-500 font-medium text-xs">
                      <p className="flex items-center text-slate-600 font-mono">
                        <Fingerprint className="w-3.5 h-3.5 text-slate-400 mr-1 shrink-0" />
                        ABHA: {p.abhaId}
                      </p>
                      <p className="flex items-center">
                        <Phone className="w-3.5 h-3.5 text-slate-400 mr-1 shrink-0" />
                        {p.phone}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Detailed EMR profile */}
        <div className="lg:col-span-2">
          {selectedPatient ? (
            <div className="bg-white border border-slate-200/80 rounded-xl p-6 space-y-6">
              {/* Header profile */}
              <div className="flex flex-col md:flex-row justify-between md:items-start gap-4 border-b border-slate-100 pb-5">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-teal-50 text-teal-600 rounded-full border border-teal-100">
                    <User className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 tracking-tight">{selectedPatient.name}</h2>
                    <div className="flex flex-wrap gap-2 mt-1.5">
                      <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full font-bold uppercase">
                        {selectedPatient.gender} • {selectedPatient.age} {lang === 'en' ? 'Yrs' : 'वर्ष'}
                      </span>
                      <span className="text-xs bg-teal-50 text-teal-700 px-2.5 py-0.5 rounded-full border border-teal-100 font-bold uppercase">
                        {selectedPatient.bloodGroup} {lang === 'en' ? 'Blood' : 'रक्त'}
                      </span>
                      <span className="text-xs bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded-full border border-indigo-100 font-bold uppercase">
                        {selectedPatient.category}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setIsAddingVisit(true)}
                  className="flex items-center justify-center space-x-2 bg-slate-950 hover:bg-slate-900 text-white font-semibold text-xs py-2 px-4 rounded-lg tracking-wide transition-colors shrink-0"
                >
                  <PlusCircle className="w-4 h-4 text-teal-400" />
                  <span>{lang === 'en' ? 'Record Clinical Visit' : 'क्लिनिकल विज़िट दर्ज करें'}</span>
                </button>
              </div>

              {/* Details grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
                <div className="p-3 border border-slate-100 rounded-lg bg-slate-50/30">
                  <span className="block text-slate-400 uppercase text-[10px] tracking-wider mb-1">{t.abhaId}</span>
                  <span className="text-slate-800 font-mono text-sm block">{selectedPatient.abhaId}</span>
                </div>
                <div className="p-3 border border-slate-100 rounded-lg bg-slate-50/30">
                  <span className="block text-slate-400 uppercase text-[10px] tracking-wider mb-1">{t.phone}</span>
                  <span className="text-slate-800 text-sm block">{selectedPatient.phone}</span>
                </div>
                <div className="p-3 border border-slate-100 rounded-lg bg-slate-50/30 sm:col-span-2">
                  <span className="block text-slate-400 uppercase text-[10px] tracking-wider mb-1">{t.address}</span>
                  <span className="text-slate-800 text-sm block flex items-center">
                    <MapPin className="w-4 h-4 text-slate-400 mr-1.5" />
                    {selectedPatient.address}, {selectedPatient.district}, {selectedPatient.state}
                  </span>
                </div>
              </div>

              {/* Active ANC Maternal summary if available */}
              {selectedPatient.maternalRecords && (
                <div className="border border-rose-100 bg-rose-50/30 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-rose-700 uppercase tracking-wider flex items-center">
                      <Heart className="w-4 h-4 text-rose-500 mr-1.5 fill-rose-500 animate-pulse" />
                      {t.ancCard}
                    </span>
                    {selectedPatient.maternalRecords.highRisk && (
                      <span className="text-[10px] font-bold bg-rose-200 text-rose-900 px-2.5 py-0.5 rounded-full border border-rose-300">
                        {lang === 'en' ? 'HIGH RISK GESTATION' : 'उच्च जोखिम गर्भावस्था'}
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                    <div>
                      <span className="block text-slate-400">{lang === 'en' ? 'Pregnancy Progress' : 'गर्भावस्था सप्ताह'}</span>
                      <span className="font-bold text-slate-800 block mt-0.5">{selectedPatient.maternalRecords.pregnancyWeeks} {lang === 'en' ? 'Weeks' : 'सप्ताह'}</span>
                    </div>
                    <div>
                      <span className="block text-slate-400">{lang === 'en' ? 'Total ANC Visits' : 'कुल एएनसी विज़िट'}</span>
                      <span className="font-bold text-slate-800 block mt-0.5">{selectedPatient.maternalRecords.ancVisits} {lang === 'en' ? 'Visits' : 'विज़िट'}</span>
                    </div>
                    <div>
                      <span className="block text-slate-400">{lang === 'en' ? 'Last Checkup Date' : 'अंतिम जांच की तिथि'}</span>
                      <span className="font-bold text-slate-800 block mt-0.5">{selectedPatient.maternalRecords.lastAncDate}</span>
                    </div>
                  </div>
                  {selectedPatient.maternalRecords.highRiskNotes && (
                    <p className="mt-3 text-xs text-rose-950 font-bold bg-rose-100/50 p-2 rounded border border-rose-200/50 font-mono">
                      {selectedPatient.maternalRecords.highRiskNotes}
                    </p>
                  )}
                </div>
              )}

              {/* Visit History EMR Timeline */}
              <div className="space-y-4">
                <span className="block text-xs font-bold text-slate-500 tracking-wide uppercase">
                  {t.visitHistory} ({selectedPatient.visitHistory.length})
                </span>

                {selectedPatient.visitHistory.length === 0 ? (
                  <div className="p-8 border border-dashed border-slate-200 rounded-xl text-center text-slate-400 text-xs font-medium">
                    {lang === 'en' ? 'No medical visits logged yet for this patient.' : 'इस मरीज के लिए अभी तक कोई मेडिकल विज़िट दर्ज नहीं की गई है।'}
                  </div>
                ) : (
                  <div className="relative pl-6 border-l border-slate-100 space-y-6">
                    {selectedPatient.visitHistory.map((visit) => (
                      <div key={visit.id} className="relative">
                        {/* Bullet point icon */}
                        <div className="absolute -left-[31px] top-0.5 bg-white p-0.5 rounded-full border border-slate-100">
                          <div className="w-3.5 h-3.5 rounded-full bg-teal-600 flex items-center justify-center">
                            <Clock className="w-2.5 h-2.5 text-white" />
                          </div>
                        </div>

                        {/* Visit Content */}
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <span className="text-xs font-bold text-slate-900">{visit.date}</span>
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-100 uppercase">
                                {visit.type}
                              </span>
                              <span className="text-xs text-slate-400 font-medium">{visit.department}</span>
                            </div>
                            <span className="text-xs text-slate-500 font-bold">BY: {visit.doctorName}</span>
                          </div>

                          <div className="bg-slate-50/50 border border-slate-100 rounded-lg p-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-semibold">
                            {/* Vitals Column */}
                            <div className="md:col-span-1 border-r border-slate-100/80 pr-4 space-y-1.5">
                              <span className="block text-[10px] text-slate-400 uppercase tracking-wider">{t.vitals}</span>
                              <div className="grid grid-cols-3 md:grid-cols-1 gap-2 font-mono">
                                <div><span className="text-slate-400 text-[10px]">{t.temperature}:</span> <span className="text-slate-700 block md:inline font-bold">{visit.vitals.temp}</span></div>
                                <div><span className="text-slate-400 text-[10px]">{t.bp}:</span> <span className="text-slate-700 block md:inline font-bold">{visit.vitals.bp}</span></div>
                                <div><span className="text-slate-400 text-[10px]">{t.pulse}:</span> <span className="text-slate-700 block md:inline font-bold">{visit.vitals.pulse}</span></div>
                              </div>
                            </div>

                            {/* Symptoms & Diagnosis */}
                            <div className="md:col-span-2 space-y-2">
                              <div>
                                <span className="block text-[10px] text-slate-400 uppercase tracking-wider">{t.symptoms}</span>
                                <p className="text-slate-700 text-xs font-medium mt-0.5">{visit.symptoms}</p>
                              </div>
                              <div>
                                <span className="block text-[10px] text-slate-400 uppercase tracking-wider">{t.diagnosis}</span>
                                <p className="text-slate-900 font-bold text-xs mt-0.5">{visit.diagnosis}</p>
                              </div>
                            </div>
                          </div>

                          {/* Prescriptions and Labs */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
                            {/* Prescription Sub-block */}
                            {visit.prescriptions.length > 0 && (
                              <div className="p-3.5 bg-teal-50/20 border border-teal-50 rounded-lg space-y-2">
                                <span className="block text-[10px] text-teal-800 uppercase tracking-wider">{t.prescriptions}</span>
                                <div className="divide-y divide-teal-100/50">
                                  {visit.prescriptions.map((p, pIdx) => (
                                    <div key={pIdx} className="py-1.5 flex items-center justify-between">
                                      <div>
                                        <span className="font-bold text-slate-800 block">{p.medicineName}</span>
                                        <span className="text-[10px] text-slate-400 font-mono">{p.dosage} | {p.duration}</span>
                                      </div>
                                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                        p.dispensed ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                                      }`}>
                                        {p.dispensed ? t.dispensed : t.waiting}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Lab requests Sub-block */}
                            {visit.labRequests.length > 0 && (
                              <div className="p-3.5 bg-indigo-50/20 border border-indigo-50 rounded-lg space-y-2">
                                <span className="block text-[10px] text-indigo-800 uppercase tracking-wider">{t.labRequests}</span>
                                <div className="divide-y divide-indigo-100/50">
                                  {visit.labRequests.map((l, lIdx) => (
                                    <div key={lIdx} className="py-1.5">
                                      <div className="flex items-center justify-between">
                                        <span className="font-bold text-slate-800">{l.testName}</span>
                                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                          l.status === 'Completed' ? 'bg-indigo-100 text-indigo-800' : 'bg-slate-100 text-slate-600'
                                        }`}>
                                          {l.status}
                                        </span>
                                      </div>
                                      {l.result && (
                                        <p className="text-[10px] text-slate-500 font-medium mt-1 bg-white p-1.5 rounded border border-indigo-50 font-mono">
                                          {l.result}
                                        </p>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white border border-slate-200/80 rounded-xl p-12 text-center text-slate-400 text-sm font-medium h-[520px] flex flex-col items-center justify-center space-y-4">
              <Users className="w-12 h-12 text-slate-300" />
              <div>
                <p className="text-slate-700 font-bold text-base">{lang === 'en' ? 'No Patient Selected' : 'कोई मरीज नहीं चुना गया'}</p>
                <p className="text-xs text-slate-400 mt-1 max-w-sm">
                  {lang === 'en' ? 'Search and select a patient profile from the sidebar to view detailed clinical visit records and prescription logs.' : 'विस्तृत क्लिनिकल विज़िट रिकॉर्ड और नुस्खे लॉग देखने के लिए साइडबार से मरीज प्रोफ़ाइल खोजें और चुनें।'}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* MODAL 1: Register New Patient */}
      {isRegistering && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-xl shadow-2xl overflow-hidden animate-in fade-in-50 zoom-in-95 duration-200">
            <div className="p-5 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-base">{t.registerPatient}</h3>
              <button onClick={() => setIsRegistering(false)} className="p-1 rounded-full hover:bg-slate-200 text-slate-400 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleRegisterPatientSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              {/* Profile Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
                <div>
                  <label className="block text-slate-500 mb-1">{t.fullName} *</label>
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                    placeholder="E.g. Manoj Sharma"
                  />
                </div>
                <div>
                  <label className="block text-slate-500 mb-1">{t.phone} *</label>
                  <input
                    type="tel"
                    required
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                    placeholder="10-digit mobile number"
                  />
                </div>
                <div>
                  <label className="block text-slate-500 mb-1">{t.age} *</label>
                  <input
                    type="number"
                    required
                    value={newAge}
                    onChange={(e) => setNewAge(e.target.value !== '' ? Number(e.target.value) : '')}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                    placeholder="Age in years"
                  />
                </div>
                <div>
                  <label className="block text-slate-500 mb-1">{t.gender} *</label>
                  <select
                    value={newGender}
                    onChange={(e) => setNewGender(e.target.value as any)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-500 mb-1">{t.category}</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                  >
                    <option value="Gen">General</option>
                    <option value="OBC">OBC</option>
                    <option value="SC">SC</option>
                    <option value="ST">ST</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-500 mb-1">{t.bloodGroup}</label>
                  <select
                    value={newBloodGroup}
                    onChange={(e) => setNewBloodGroup(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                  >
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                  </select>
                </div>
              </div>

              {/* ABHA generator */}
              <div className="p-3.5 bg-teal-50 border border-teal-100/50 rounded-xl">
                <span className="block text-xs font-bold text-teal-900 mb-1 uppercase tracking-wide">
                  Ayushman Bharat Health Account (ABHA ID)
                </span>
                <p className="text-[11px] text-slate-500 leading-relaxed mb-3">
                  Each citizen must have a unified 14-digit ABHA ID to sync records securely. Click below to auto-generate a randomized national medical registry mock code.
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    readOnly
                    placeholder="XX-XXXX-XXXX-XXXX"
                    value={generatedAbha}
                    className="bg-white border border-slate-200 rounded-lg p-2 flex-grow text-xs font-mono text-center font-bold"
                  />
                  <button
                    type="button"
                    onClick={handleGenerateAbha}
                    className="bg-teal-600 hover:bg-teal-700 text-white text-[11px] font-bold px-3 py-2 rounded-lg"
                  >
                    {t.generateAbha}
                  </button>
                </div>
              </div>

              {/* Location details */}
              <div className="space-y-3 text-xs font-semibold">
                <div>
                  <label className="block text-slate-500 mb-1">{t.address}</label>
                  <textarea
                    rows={2}
                    value={newAddress}
                    onChange={(e) => setNewAddress(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                    placeholder="Enter village name, ward no, landmarks..."
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-500 mb-1">{t.district}</label>
                    <input
                      type="text"
                      value={newDistrict}
                      onChange={(e) => setNewDistrict(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-500 mb-1">{t.state}</label>
                    <input
                      type="text"
                      value={newState}
                      onChange={(e) => setNewState(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end space-x-3 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setIsRegistering(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2.5 rounded-lg"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-lg"
                >
                  {lang === 'en' ? 'Register Patient' : 'मरीज पंजीकृत करें'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Record Clinical Visit */}
      {isAddingVisit && selectedPatient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden animate-in fade-in-50 zoom-in-95 duration-200">
            <div className="p-5 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-900 text-base">{lang === 'en' ? 'Add EMR Clinical Visit' : 'ईएमआर क्लिनिकल विज़िट जोड़ें'}</h3>
                <span className="text-xs text-slate-500">Patient: <b>{selectedPatient.name}</b> • ABHA: {selectedPatient.abhaId}</span>
              </div>
              <button onClick={() => setIsAddingVisit(false)} className="p-1 rounded-full hover:bg-slate-200 text-slate-400 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddVisitSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              {/* Row 1: Demographics & Doctor assignment */}
              <div className="grid grid-cols-2 gap-4 text-xs font-semibold">
                <div>
                  <label className="block text-slate-500 mb-1">Visit Type</label>
                  <select
                    value={visitType}
                    onChange={(e) => setVisitType(e.target.value as any)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs"
                  >
                    <option value="OPD">OPD Consultation</option>
                    <option value="IPD">IPD Ward Admission</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-500 mb-1">Department</label>
                  <select
                    value={visitDept}
                    onChange={(e) => setVisitDept(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs"
                  >
                    <option value="General Medicine">General Medicine</option>
                    <option value="Obstetrics & Gynecology">Obstetrics & Gynecology</option>
                    <option value="Pediatrics">Pediatrics</option>
                    <option value="Dental">Dental</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-500 mb-1">Consulting Doctor</label>
                  <select
                    value={visitDoctor}
                    onChange={(e) => setVisitDoctor(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs"
                  >
                    <option value="Dr. Alok Nath">Dr. Alok Nath (M.O.)</option>
                    <option value="Dr. Priya Sharma">Dr. Priya Sharma</option>
                  </select>
                </div>
              </div>

              {/* Row 2: Vitals */}
              <div className="p-3.5 bg-slate-50 rounded-xl space-y-2 text-xs font-semibold">
                <span className="block text-xs font-bold text-slate-600 uppercase tracking-wide">Vitals Entry</span>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-slate-400 text-[10px] mb-1">Temperature (°F)</label>
                    <input
                      type="text"
                      placeholder="E.g. 98.6"
                      value={vitalTemp}
                      onChange={(e) => setVitalTemp(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 text-[10px] mb-1">BP (mmHg)</label>
                    <input
                      type="text"
                      placeholder="E.g. 120/80"
                      value={vitalBp}
                      onChange={(e) => setVitalBp(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 text-[10px] mb-1">Pulse (bpm)</label>
                    <input
                      type="text"
                      placeholder="E.g. 72"
                      value={vitalPulse}
                      onChange={(e) => setVitalPulse(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs font-mono font-bold"
                    />
                  </div>
                </div>
              </div>

              {/* Symptoms & Diagnosis */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-semibold">
                <div>
                  <label className="block text-slate-500 mb-1">{t.symptoms} *</label>
                  <textarea
                    rows={2}
                    required
                    value={visitSymptoms}
                    onChange={(e) => setVisitSymptoms(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs"
                    placeholder="Enter reported clinical symptoms..."
                  />
                </div>
                <div>
                  <label className="block text-slate-500 mb-1">{t.diagnosis} *</label>
                  <textarea
                    rows={2}
                    required
                    value={visitDiagnosis}
                    onChange={(e) => setVisitDiagnosis(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs"
                    placeholder="Enter provisional clinical diagnosis..."
                  />
                </div>
              </div>

              {/* Prescriptions Custom Builder */}
              <div className="p-3.5 border border-teal-100 bg-teal-50/10 rounded-xl space-y-3">
                <span className="block text-xs font-bold text-teal-900 uppercase tracking-wide flex items-center">
                  <Syringe className="w-4 h-4 text-teal-600 mr-1.5" />
                  Prescribe Medicines (Auto-linked to stock)
                </span>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-semibold">
                  <div className="col-span-2">
                    <label className="block text-slate-500 mb-1">Select Medicine</label>
                    <select
                      value={prescMedId}
                      onChange={(e) => setPrescMedId(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs"
                    >
                      <option value="">-- Choose Stock Drug --</option>
                      {medicinesList.map(med => (
                        <option key={med.id} value={med.id}>{med.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-500 mb-1">Dosage</label>
                    <input
                      type="text"
                      value={prescDosage}
                      onChange={(e) => setPrescDosage(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-500 mb-1">Qty</label>
                    <input
                      type="number"
                      value={prescQty}
                      onChange={(e) => setPrescQty(Number(e.target.value))}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs font-mono font-bold"
                    />
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-slate-400 font-mono font-medium">Dosage guide: 1-0-1 (Morning & Night), 1-1-1 (Thrice daily)</span>
                  <button
                    type="button"
                    onClick={handleAddPrescriptionToTempList}
                    className="bg-teal-600 hover:bg-teal-700 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg flex items-center"
                  >
                    <Plus className="w-3.5 h-3.5 mr-1" /> Add Drug
                  </button>
                </div>

                {/* Temp prescribed list */}
                {tempPrescriptions.length > 0 && (
                  <div className="bg-white border border-slate-150 rounded-lg p-2.5 text-xs font-semibold divide-y divide-slate-100">
                    {tempPrescriptions.map((tp, tpIdx) => (
                      <div key={tpIdx} className="py-1.5 flex items-center justify-between">
                        <span><b>{tp.medicineName}</b> ({tp.dosage} for {tp.duration})</span>
                        <span className="text-slate-500 font-mono">Qty: {tp.quantity}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Lab Request Builder */}
              <div className="p-3.5 border border-indigo-100 bg-indigo-50/10 rounded-xl space-y-3">
                <span className="block text-xs font-bold text-indigo-900 uppercase tracking-wide flex items-center">
                  <FileCheck2 className="w-4 h-4 text-indigo-600 mr-1.5" />
                  Order Laboratory / Diagnostic Tests
                </span>

                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="E.g. CBC, Urine Routine, Malaria Smear, Sputum AFB"
                    value={labTestName}
                    onChange={(e) => setLabTestName(e.target.value)}
                    className="bg-white border border-slate-200 rounded-lg p-2 flex-grow text-xs font-medium focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAddLabToTempList}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold px-4 py-2 rounded-lg"
                  >
                    Order Test
                  </button>
                </div>

                {tempLabs.length > 0 && (
                  <div className="bg-white border border-slate-150 rounded-lg p-2.5 text-xs font-semibold divide-y divide-slate-100">
                    {tempLabs.map((tl, tlIdx) => (
                      <div key={tlIdx} className="py-1 flex items-center justify-between text-slate-700">
                        <span>• {tl.testName}</span>
                        <span className="text-indigo-600 text-[10px] uppercase font-bold">Pending Lab Intake</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Buttons */}
              <div className="pt-4 border-t border-slate-100 flex justify-end space-x-3 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setIsAddingVisit(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2.5 rounded-lg"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-lg"
                >
                  Save EMR Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
