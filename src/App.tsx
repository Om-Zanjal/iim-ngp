import React, { useState, useEffect } from 'react';
import { 
  loadFromStorage, 
  saveToStorage, 
  INITIAL_PATIENTS, 
  INITIAL_TOKENS, 
  INITIAL_MEDICINES, 
  INITIAL_BEDS, 
  INITIAL_STAFF, 
  INITIAL_REFERRALS, 
  INITIAL_CLAIMS, 
  INITIAL_OUTBREAKS, 
  INITIAL_COLD_CHAIN 
} from './data/mockData';
import { 
  Patient, 
  TokenItem, 
  Medicine, 
  Bed, 
  Staff, 
  Referral, 
  Claim, 
  OutbreakAlert, 
  ColdChainLog, 
  VisitRecord 
} from './types';
import { Language } from './locales/translations';
import { SchemeTicker } from './components/SchemeTicker';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { PatientManagement } from './components/PatientManagement';
import { AppointmentsQueue } from './components/AppointmentsQueue';
import { PharmacyStock } from './components/PharmacyStock';
import { BedAvailability } from './components/BedAvailability';
import { StaffAttendance } from './components/StaffAttendance';
import { ImmunizationMaternal } from './components/ImmunizationMaternal';
import { ReferralsEmergency } from './components/ReferralsEmergency';
import { AyushmanClaims } from './components/AyushmanClaims';

export default function App() {
  // Global States loaded from Local Storage
  const [lang, setLang] = useState<Language>(() => loadFromStorage<Language>('lang', 'en'));
  const [activeModule, setActiveModule] = useState<string>(() => loadFromStorage<string>('active_module', 'dashboard'));

  const [patients, setPatients] = useState<Patient[]>(() => loadFromStorage<Patient[]>('patients', INITIAL_PATIENTS));
  const [tokens, setTokens] = useState<TokenItem[]>(() => loadFromStorage<TokenItem[]>('tokens', INITIAL_TOKENS));
  const [medicines, setMedicines] = useState<Medicine[]>(() => loadFromStorage<Medicine[]>('medicines', INITIAL_MEDICINES));
  const [beds, setBeds] = useState<Bed[]>(() => loadFromStorage<Bed[]>('beds', INITIAL_BEDS));
  const [staff, setStaff] = useState<Staff[]>(() => loadFromStorage<Staff[]>('staff', INITIAL_STAFF));
  const [referrals, setReferrals] = useState<Referral[]>(() => loadFromStorage<Referral[]>('referrals', INITIAL_REFERRALS));
  const [claims, setClaims] = useState<Claim[]>(() => loadFromStorage<Claim[]>('claims', INITIAL_CLAIMS));
  const [outbreaks, setOutbreaks] = useState<OutbreakAlert[]>(() => loadFromStorage<OutbreakAlert[]>('outbreaks', INITIAL_OUTBREAKS));
  const [coldChain, setColdChain] = useState<ColdChainLog[]>(() => loadFromStorage<ColdChainLog[]>('cold_chain', INITIAL_COLD_CHAIN));

  // Sync state changes with localStorage
  useEffect(() => { saveToStorage('lang', lang); }, [lang]);
  useEffect(() => { saveToStorage('active_module', activeModule); }, [activeModule]);
  useEffect(() => { saveToStorage('patients', patients); }, [patients]);
  useEffect(() => { saveToStorage('tokens', tokens); }, [tokens]);
  useEffect(() => { saveToStorage('medicines', medicines); }, [medicines]);
  useEffect(() => { saveToStorage('beds', beds); }, [beds]);
  useEffect(() => { saveToStorage('staff', staff); }, [staff]);
  useEffect(() => { saveToStorage('referrals', referrals); }, [referrals]);
  useEffect(() => { saveToStorage('claims', claims); }, [claims]);
  useEffect(() => { saveToStorage('outbreaks', outbreaks); }, [outbreaks]);
  useEffect(() => { saveToStorage('cold_chain', coldChain); }, [coldChain]);

  // Operations and Mutations

  // 1. Patient Registration
  const handleAddPatient = (newPatient: Patient) => {
    setPatients([newPatient, ...patients]);
  };

  // 2. Clinical Visit Addition (EMR update + auto-decrement medicine stock)
  const handleAddVisit = (patientId: string, visit: VisitRecord) => {
    // Add visit record to history
    setPatients(patients.map(p => {
      if (p.id === patientId) {
        // If visit includes ANC prescriptions, let's sync maternal ANC visits count
        let maternalRecords = p.maternalRecords;
        if (maternalRecords) {
          maternalRecords = {
            ...maternalRecords,
            ancVisits: maternalRecords.ancVisits + 1,
            lastAncDate: visit.date
          };
        }
        return {
          ...p,
          visitHistory: [visit, ...p.visitHistory],
          maternalRecords
        };
      }
      return p;
    }));

    // Auto-dispense/decrement medicine stock if prescribed
    if (visit.prescriptions.length > 0) {
      setMedicines(prevMeds => {
        const updatedMeds = [...prevMeds];
        visit.prescriptions.forEach(pItem => {
          const medIndex = updatedMeds.findIndex(m => m.id === pItem.medicineId);
          if (medIndex !== -1) {
            const med = { ...updatedMeds[medIndex] };
            let qtyToDeduct = pItem.quantity;
            
            // Deduct from batches
            const updatedBatches = med.batches.map(batch => {
              if (qtyToDeduct > 0 && batch.quantity > 0) {
                const deduct = Math.min(qtyToDeduct, batch.quantity);
                qtyToDeduct -= deduct;
                return { ...batch, quantity: batch.quantity - deduct };
              }
              return batch;
            }).filter(b => b.quantity > 0);

            med.batches = updatedBatches;
            med.stock = Math.max(0, med.stock - pItem.quantity);
            updatedMeds[medIndex] = med;
          }
        });
        return updatedMeds;
      });
    }
  };

  // 3. Token Generation and Status Update
  const handleAddToken = (newToken: TokenItem) => {
    setTokens([newToken, ...tokens]);
  };

  const handleUpdateTokenStatus = (tokenId: string, status: TokenItem['status']) => {
    setTokens(tokens.map(t => t.id === tokenId ? { ...t, status } : t));
  };

  // 4. Medicine Stock management
  const handleAddMedicine = (newMed: Medicine) => {
    setMedicines([newMed, ...medicines]);
  };

  const handleDispenseMedicine = (medicineId: string, quantity: number): boolean => {
    let success = false;
    setMedicines(prevMeds => {
      const medIndex = prevMeds.findIndex(m => m.id === medicineId);
      if (medIndex === -1) return prevMeds;

      const med = { ...prevMeds[medIndex] };
      if (med.stock < quantity) return prevMeds; // Insufficient stock

      let qtyToDeduct = quantity;
      const updatedBatches = med.batches.map(batch => {
        if (qtyToDeduct > 0 && batch.quantity > 0) {
          const deduct = Math.min(qtyToDeduct, batch.quantity);
          qtyToDeduct -= deduct;
          return { ...batch, quantity: batch.quantity - deduct };
        }
        return batch;
      }).filter(b => b.quantity > 0);

      med.batches = updatedBatches;
      med.stock = med.stock - quantity;
      success = true;

      const updatedMeds = [...prevMeds];
      updatedMeds[medIndex] = med;
      return updatedMeds;
    });
    return success;
  };

  // 5. Bed Admission & Discharge
  const handleAdmitPatient = (bedId: string, patientId: string, patientName: string) => {
    setBeds(beds.map(b => b.id === bedId ? {
      ...b,
      isOccupied: true,
      patientId,
      patientName,
      admissionDate: new Date().toISOString().split('T')[0]
    } : b));
  };

  const handleDischargePatient = (bedId: string) => {
    setBeds(beds.map(b => b.id === bedId ? {
      ...b,
      isOccupied: false,
      patientId: undefined,
      patientName: undefined,
      admissionDate: undefined
    } : b));
  };

  // 6. Staff attendance
  const handleStaffCheckIn = (staffId: string, checkInTime: string) => {
    const today = "2026-07-04";
    setStaff(staff.map(s => {
      if (s.id === staffId) {
        return {
          ...s,
          attendance: {
            ...s.attendance,
            [today]: { checkIn: checkInTime, status: 'Present' }
          }
        };
      }
      return s;
    }));
  };

  const handleStaffCheckOut = (staffId: string, checkOutTime: string) => {
    const today = "2026-07-04";
    setStaff(staff.map(s => {
      if (s.id === staffId) {
        const todayAttendance = s.attendance[today];
        return {
          ...s,
          attendance: {
            ...s.attendance,
            [today]: { ...todayAttendance, checkOut: checkOutTime }
          }
        };
      }
      return s;
    }));
  };

  // 7. Vaccines & Cold Chain
  const handleAdministerVaccine = (patientId: string, vaccineRecordId: string, batchNo: string) => {
    setPatients(patients.map(p => {
      if (p.id === patientId) {
        const updatedRecords = p.immunizationRecords.map(rec => {
          if (rec.id === vaccineRecordId) {
            return {
              ...rec,
              status: 'Administered' as const,
              dateAdministered: new Date().toISOString().split('T')[0],
              batchNo
            };
          }
          return rec;
        });
        return { ...p, immunizationRecords: updatedRecords };
      }
      return p;
    }));
  };

  const handleUpdateFridgeTemp = (fridgeId: string, temp: number) => {
    setColdChain(coldChain.map(c => {
      if (c.id === fridgeId) {
        const status = temp < 2 || temp > 8 ? 'Critical' : temp > 6 ? 'Warning' : 'Normal';
        return { ...c, temperature: temp, status };
      }
      return c;
    }));
  };

  // 8. Referrals
  const handleAddReferral = (newRef: Referral) => {
    setReferrals([newRef, ...referrals]);
  };

  const handleUpdateReferralStatus = (refId: string, status: Referral['status']) => {
    setReferrals(referrals.map(r => r.id === refId ? { ...r, status } : r));
  };

  // 9. Outbreaks
  const handleAddOutbreak = (newOutbreak: OutbreakAlert) => {
    setOutbreaks([newOutbreak, ...outbreaks]);
  };

  // 10. Claims
  const handleAddClaim = (newClaim: Claim) => {
    setClaims([newClaim, ...claims]);
  };

  const handleUpdateClaimStatus = (claimId: string, status: Claim['claimStatus']) => {
    setClaims(claims.map(c => c.id === claimId ? { ...c, claimStatus: status } : c));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-blue-600/10 selection:text-blue-700">
      
      {/* 1. Scrolling Government Health Schemes Ticker */}
      <SchemeTicker lang={lang} />

      {/* 2. Sleek Portal Header */}
      <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shadow-xs z-10 shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white font-black text-sm">
            CHC
          </div>
          <div className="flex flex-col">
            <h1 className="text-sm font-bold text-slate-800 leading-none">
              {lang === 'en' ? 'CHC BILASPUR' : 'सीएचसी बिलासपुर'}
            </h1>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">
              {lang === 'en' ? 'HEALTH FACILITY MANAGEMENT PORTAL' : 'स्वास्थ्य सुविधा प्रबंधन पोर्टल'}
            </span>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="hidden md:flex items-center space-x-2 bg-slate-100 border border-slate-200 px-3 py-1 rounded-full text-[10px] font-bold text-slate-500 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>{lang === 'en' ? 'SATELLITE CONNECTED' : 'सैटेलाइट कनेक्टेड'}</span>
          </div>
          <div className="flex items-center space-x-2.5 border-l border-slate-200 pl-4">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-slate-800">Dr. Ananya Sharma</p>
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">{lang === 'en' ? 'Chief Medical Officer' : 'मुख्य चिकित्सा अधिकारी'}</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center shadow-sm border border-blue-200">
              AS
            </div>
          </div>
        </div>
      </header>

      {/* 3. Full layout container */}
      <div className="flex-grow flex flex-col lg:flex-row">
        
        {/* Left Hand Side: Navigation Sidebar & Language Controller */}
        <Sidebar 
          lang={lang} 
          onLangChange={setLang} 
          activeModule={activeModule} 
          onModuleChange={setActiveModule} 
        />

        {/* Right Hand Side: Content Workspace */}
        <main className="flex-grow p-6 lg:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
          
          {activeModule === 'dashboard' && (
            <Dashboard 
              lang={lang} 
              patients={patients} 
              tokens={tokens} 
              medicines={medicines} 
              beds={beds} 
              staff={staff} 
              outbreaks={outbreaks} 
              coldChain={coldChain} 
              onNavigate={setActiveModule}
            />
          )}

          {activeModule === 'patients' && (
            <PatientManagement 
              lang={lang} 
              patients={patients} 
              onAddPatient={handleAddPatient} 
              onAddVisit={handleAddVisit}
              medicinesList={medicines.map(m => ({ id: m.id, name: m.name }))}
            />
          )}

          {activeModule === 'tokens' && (
            <AppointmentsQueue 
              lang={lang} 
              tokens={tokens} 
              patients={patients} 
              onAddToken={handleAddToken} 
              onUpdateTokenStatus={handleUpdateTokenStatus}
            />
          )}

          {activeModule === 'beds' && (
            <BedAvailability 
              lang={lang} 
              beds={beds} 
              patients={patients} 
              onAdmitPatient={handleAdmitPatient} 
              onDischargePatient={handleDischargePatient}
            />
          )}

          {activeModule === 'pharmacy' && (
            <PharmacyStock 
              lang={lang} 
              medicines={medicines} 
              onAddMedicine={handleAddMedicine} 
              onDispenseMedicine={handleDispenseMedicine}
            />
          )}

          {activeModule === 'attendance' && (
            <StaffAttendance 
              lang={lang} 
              staff={staff} 
              onStaffCheckIn={handleStaffCheckIn} 
              onStaffCheckOut={handleStaffCheckOut}
            />
          )}

          {activeModule === 'immunization' && (
            <ImmunizationMaternal 
              lang={lang} 
              patients={patients} 
              coldChain={coldChain} 
              onAdministerVaccine={handleAdministerVaccine} 
              onUpdateFridgeTemp={handleUpdateFridgeTemp}
            />
          )}

          {activeModule === 'referrals' && (
            <ReferralsEmergency 
              lang={lang} 
              referrals={referrals} 
              patients={patients} 
              outbreaks={outbreaks} 
              onAddReferral={handleAddReferral} 
              onUpdateReferralStatus={handleUpdateReferralStatus}
              onAddOutbreak={handleAddOutbreak}
            />
          )}

          {activeModule === 'claims' && (
            <AyushmanClaims 
              lang={lang} 
              claims={claims} 
              patients={patients} 
              onAddClaim={handleAddClaim} 
              onUpdateClaimStatus={handleUpdateClaimStatus}
            />
          )}

        </main>
      </div>
    </div>
  );
}
