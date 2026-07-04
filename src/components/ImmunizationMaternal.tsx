import React, { useState } from 'react';
import { 
  Plus, 
  ThermometerSnowflake, 
  Syringe, 
  Heart, 
  Baby, 
  Check, 
  AlertTriangle, 
  Calendar, 
  Layers, 
  ChevronRight,
  TrendingDown,
  Clock,
  Thermometer
} from 'lucide-react';
import { Patient, ImmunizationRecord, ColdChainLog } from '../types';
import { translations, Language } from '../locales/translations';

interface ImmunizationMaternalProps {
  lang: Language;
  patients: Patient[];
  coldChain: ColdChainLog[];
  onAdministerVaccine: (patientId: string, vaccineRecordId: string, batchNo: string) => void;
  onUpdateFridgeTemp: (fridgeId: string, temp: number) => void;
}

export const ImmunizationMaternal: React.FC<ImmunizationMaternalProps> = ({
  lang,
  patients,
  coldChain,
  onAdministerVaccine,
  onUpdateFridgeTemp,
}) => {
  const t = translations[lang];

  // UI state
  const [activeTab, setActiveTab] = useState<'maternal' | 'immunization' | 'coldchain'>('maternal');
  const [selectedPatientId, setSelectedPatientId] = useState('');
  const [batchNo, setBatchNo] = useState('VAC-902');

  // Filter patients with maternal records
  const maternalPatients = patients.filter(p => !!p.maternalRecords);

  // Filter children with immunization records
  const childrenPatients = patients.filter(p => p.age <= 12 && p.immunizationRecords.length > 0);

  const handleAdministerSubmit = (patientId: string, recordId: string) => {
    if (!batchNo) return;
    onAdministerVaccine(patientId, recordId, batchNo);
  };

  return (
    <div id="immunization-maternal-view" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{t.immunization}</h1>
          <p className="text-sm text-slate-500">
            {lang === 'en' ? 'Core PHC mandate: manage antenatal care (ANC) visits, child vaccinations and vaccine cold chain fridges.' : 'मुख्य पीएचसी जनादेश: प्रसव पूर्व देखभाल (ANC), बाल टीकाकरण और वैक्सीन कोल्ड चेन का प्रबंधन करें।'}
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex space-x-1.5 bg-slate-100 p-1 rounded-xl w-fit">
          <button
            onClick={() => setActiveTab('maternal')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-colors ${
              activeTab === 'maternal' ? 'bg-white text-slate-950 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {lang === 'en' ? 'Maternal ANC/PNC' : 'मातृ स्वास्थ्य ANC/PNC'}
          </button>
          <button
            onClick={() => setActiveTab('immunization')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-colors ${
              activeTab === 'immunization' ? 'bg-white text-slate-950 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {lang === 'en' ? 'Child Vaccines' : 'बाल टीकाकरण'}
          </button>
          <button
            onClick={() => setActiveTab('coldchain')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-colors ${
              activeTab === 'coldchain' ? 'bg-white text-slate-950 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {lang === 'en' ? 'Vaccine Cold Chain' : 'कोल्ड चेन मॉनिटर'}
          </button>
        </div>
      </div>

      {/* RENDER TAB 1: Maternal ANC/PNC */}
      {activeTab === 'maternal' && (
        <div className="bg-white border border-slate-200/80 rounded-xl p-5 space-y-4">
          <h3 className="font-semibold text-slate-900 text-sm border-b border-slate-100 pb-3">
            {lang === 'en' ? 'Active High-Risk & Routine Antenatal Care (ANC) Register' : 'सक्रिय और उच्च जोखिम प्रसव पूर्व देखभाल पंजिका'}
          </h3>

          <div className="space-y-4">
            {maternalPatients.map(p => {
              const rec = p.maternalRecords!;
              return (
                <div 
                  key={p.id}
                  className={`p-5 rounded-xl border flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-colors ${
                    rec.highRisk ? 'bg-rose-50/40 border-rose-100 text-rose-950' : 'bg-slate-50/30 border-slate-100'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2.5">
                      <Heart className={`w-5 h-5 ${rec.highRisk ? 'text-rose-500 animate-pulse' : 'text-teal-600'}`} />
                      <span className="font-bold text-sm text-slate-900">{p.name}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                        {p.age} Yrs • ABHA: {p.abhaId}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-semibold">
                      <div>
                        <span className="block text-slate-400">Pregnancy Period</span>
                        <span className="font-bold text-slate-800 block mt-0.5">{rec.pregnancyWeeks} Weeks</span>
                      </div>
                      <div>
                        <span className="block text-slate-400">Total ANC Visits</span>
                        <span className="font-bold text-slate-800 block mt-0.5">{rec.ancVisits} Visits</span>
                      </div>
                      <div>
                        <span className="block text-slate-400">Last Visited Date</span>
                        <span className="font-bold text-slate-800 block mt-0.5">{rec.lastAncDate}</span>
                      </div>
                      <div>
                        <span className="block text-slate-400">PNC Care Status</span>
                        <span className="font-bold text-slate-800 block mt-0.5">{rec.pncStatus}</span>
                      </div>
                    </div>

                    {rec.highRiskNotes && (
                      <p className="text-xs text-rose-900 font-bold bg-rose-100/50 p-2 rounded border border-rose-200/50 font-mono">
                        <b>High Risk Indicator:</b> {rec.highRiskNotes}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5 font-mono text-[10px] text-slate-400 text-right shrink-0">
                    <span>Contact: {p.phone}</span>
                    <span>District: {p.district}</span>
                    <span className="inline-block bg-teal-50 text-teal-700 font-bold font-sans px-2.5 py-1 rounded border border-teal-100 text-center uppercase tracking-wide">
                      {lang === 'en' ? 'ANC REGISTERED' : 'ANC पंजीकृत'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* RENDER TAB 2: Child Vaccine scheduling */}
      {activeTab === 'immunization' && (
        <div className="bg-white border border-slate-200/80 rounded-xl p-5 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <h3 className="font-semibold text-slate-900 text-sm">
              {lang === 'en' ? 'Pediatric Vaccination & Immunization Schedules' : 'बाल टीकाकरण और प्रतिरक्षण अनुसूची'}
            </h3>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] text-slate-400 font-bold uppercase font-mono">Administer Batch:</span>
              <input 
                type="text" 
                value={batchNo} 
                onChange={(e) => setBatchNo(e.target.value)} 
                className="bg-slate-50 border border-slate-200 rounded p-1 text-xs font-mono font-bold w-24 text-center text-slate-700 focus:outline-none focus:ring-1 focus:ring-teal-500"
              />
            </div>
          </div>

          <div className="space-y-6">
            {childrenPatients.map(child => (
              <div key={child.id} className="p-4 bg-slate-50/40 border border-slate-100 rounded-xl space-y-3">
                <div className="flex items-center space-x-2">
                  <Baby className="w-5 h-5 text-indigo-600" />
                  <span className="font-bold text-sm text-slate-900">{child.name}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 text-slate-600 rounded">
                    {child.age} Yr • Parent Mobile: {child.phone}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-semibold">
                  {child.immunizationRecords.map(vacc => {
                    const isScheduled = vacc.status === 'Scheduled';
                    const isOverdue = vacc.status === 'Overdue';

                    return (
                      <div 
                        key={vacc.id}
                        className={`p-3 rounded-lg border flex justify-between items-start ${
                          vacc.status === 'Administered' 
                            ? 'bg-emerald-50/50 border-emerald-100/60 text-emerald-950' 
                            : 'bg-white border-slate-100 text-slate-800'
                        }`}
                      >
                        <div className="space-y-1">
                          <span className="font-bold text-[11px] block text-slate-900">{vacc.vaccineName} (Dose {vacc.doseNumber})</span>
                          <span className="text-[10px] text-slate-400 block font-mono">Date: {vacc.dateScheduled}</span>
                          {vacc.batchNo && (
                            <span className="text-[9px] font-mono text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100 inline-block font-bold mt-1">
                              Batch: {vacc.batchNo}
                            </span>
                          )}
                        </div>

                        {isScheduled && (
                          <button
                            onClick={() => handleAdministerSubmit(child.id, vacc.id)}
                            className="bg-teal-600 hover:bg-teal-700 text-slate-950 font-bold px-2 py-1 rounded text-[10px] transition-colors shrink-0"
                          >
                            Mark Given
                          </button>
                        )}
                        {vacc.status === 'Administered' && (
                          <span className="text-emerald-600 shrink-0 mt-0.5" title="Administered Vaccine">
                            <Check className="w-4 h-4 text-emerald-600" />
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RENDER TAB 3: Vaccine Cold Chain monitor */}
      {activeTab === 'coldchain' && (
        <div className="bg-white border border-slate-200/80 rounded-xl p-5 space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="font-semibold text-slate-900 text-sm">
              {lang === 'en' ? 'Bi-Hourly Vaccine Fridge Temperature Controls' : 'द्वि-घंटे के वैक्सीन फ्रिज तापमान नियंत्रण'}
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              National health guidelines mandate vaccine storage at optimal temperatures (ideal range: 2°C to 8°C) to maintain shelf potency.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-semibold text-xs">
            {coldChain.map((fridge) => {
              const isWarning = fridge.status === 'Warning';
              const isCritical = fridge.status === 'Critical';

              return (
                <div 
                  key={fridge.id}
                  className={`p-4 border rounded-xl space-y-4 flex flex-col justify-between ${
                    isCritical 
                      ? 'border-rose-100 bg-rose-50/30' 
                      : isWarning 
                      ? 'border-amber-100 bg-amber-50/30' 
                      : 'border-slate-100 bg-slate-50/10'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-slate-900 block">{fridge.fridgeName}</span>
                      <span className={`w-2.5 h-2.5 rounded-full ${
                        isCritical ? 'bg-rose-500 animate-ping' : isWarning ? 'bg-amber-500' : 'bg-teal-500'
                      }`} />
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">ID: {fridge.id} • Last logs: {fridge.timestamp}</span>
                  </div>

                  <div className="flex items-baseline justify-between border-b border-slate-100 pb-2.5">
                    <span className="text-slate-400 text-[10px] uppercase tracking-wide">Current Temp:</span>
                    <span className={`text-2xl font-extrabold font-mono ${
                      isCritical ? 'text-rose-600' : isWarning ? 'text-amber-500' : 'text-teal-600'
                    }`}>
                      {fridge.temperature}°C
                    </span>
                  </div>

                  {/* Temperature simulation controller sliders */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono">
                      <span>Simulate Temp Adjustment</span>
                      <span>{fridge.temperature}°C</span>
                    </div>
                    <input 
                      type="range"
                      min={-20}
                      max={20}
                      step={0.5}
                      value={fridge.temperature}
                      onChange={(e) => onUpdateFridgeTemp(fridge.id, Number(e.target.value))}
                      className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
                    />
                  </div>

                  {isCritical && (
                    <p className="bg-rose-100 text-rose-950 font-bold p-2 rounded text-[10px] flex items-center border border-rose-200 font-mono uppercase">
                      <AlertTriangle className="w-3.5 h-3.5 mr-1 text-rose-600 shrink-0" />
                      CRITICAL: TEMPERATURE MALFUNCTION OUT OF SAFE RANGE!
                    </p>
                  )}
                  {isWarning && (
                    <p className="bg-amber-100 text-amber-950 font-bold p-2 rounded text-[10px] flex items-center border border-amber-200 font-mono uppercase">
                      <AlertTriangle className="w-3.5 h-3.5 mr-1 text-amber-600 shrink-0" />
                      WARNING: REFRIGERATOR TEMPERATURE HEATING UP!
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
