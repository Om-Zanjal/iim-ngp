import React, { useState } from 'react';
import { 
  Compass, 
  MapPin, 
  Truck, 
  AlertTriangle, 
  ChevronRight, 
  FileText, 
  Check, 
  Activity, 
  Layers, 
  Clock, 
  Plus,
  Play,
  CheckCircle,
  X
} from 'lucide-react';
import { Referral, Patient, OutbreakAlert } from '../types';
import { translations, Language } from '../locales/translations';

interface ReferralsEmergencyProps {
  lang: Language;
  referrals: Referral[];
  patients: Patient[];
  outbreaks: OutbreakAlert[];
  onAddReferral: (ref: Referral) => void;
  onUpdateReferralStatus: (refId: string, status: Referral['status']) => void;
  onAddOutbreak: (outbreak: OutbreakAlert) => void;
}

export const ReferralsEmergency: React.FC<ReferralsEmergencyProps> = ({
  lang,
  referrals,
  patients,
  outbreaks,
  onAddReferral,
  onUpdateReferralStatus,
  onAddOutbreak,
}) => {
  const t = translations[lang];

  // Referrals form states
  const [selectedPatId, setSelectedPatId] = useState('');
  const [refReason, setRefReason] = useState('');
  const [refSpecialty, setRefSpecialty] = useState('Advanced Obstetrics');
  const [refUrgency, setRefUrgency] = useState<'Routine' | 'Urgent' | 'Emergency'>('Urgent');
  const [refTarget, setRefTarget] = useState('Patna Sadar CHC (District Chain)');
  const [showAddForm, setShowAddForm] = useState(false);

  // Outbreaks states
  const [showOutbreakForm, setShowOutbreakForm] = useState(false);
  const [outbreakDisease, setOutbreakDisease] = useState('Dengue Fever');
  const [outbreakArea, setOutbreakArea] = useState('');
  const [outbreakCases, setOutbreakCases] = useState<number | ''>('');

  // Interactive Live Ambulance dispatch simulator state
  const [ambulanceUnits, setAmbulanceUnits] = useState([
    { id: "A1", vehicleName: "Ambulance 108 (Unit Bihar-A)", status: "Available", location: "PHC Campus", routeCheck: [] as string[] },
    { id: "A2", vehicleName: "Ambulance 102 (Maternity Unit)", status: "Dispatched", location: "En-Route to Mohanpur", routeCheck: ["Ambulance dispatched from CHC base", "Siren activated, GPS locked"] }
  ]);

  const handleAddReferralSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatId || !refReason) return;

    const pat = patients.find(p => p.id === selectedPatId);
    if (!pat) return;

    const newRef: Referral = {
      id: `REF${Math.floor(100 + Math.random() * 900)}`,
      patientId: pat.id,
      patientName: pat.name,
      referringFacility: "Mohanpur PHC",
      targetFacility: refTarget,
      reason: refReason,
      specialtyRequired: refSpecialty,
      urgency: refUrgency,
      status: "Initiated",
      dateInitiated: new Date().toISOString().split('T')[0]
    };

    onAddReferral(newRef);
    setShowAddForm(false);

    // Reset Form
    setSelectedPatId('');
    setRefReason('');
  };

  const handleDispatchAmbulance = (ambId: string) => {
    setAmbulanceUnits(ambulanceUnits.map(amb => {
      if (amb.id === ambId) {
        return {
          ...amb,
          status: "Dispatched",
          location: "En-Route to Emergency Site",
          routeCheck: ["Emergency signal received", "Vehicle ignition triggered", "Route mapped via Sadar District Server", "Ambulance carrying life support kit"]
        };
      }
      return amb;
    }));
  };

  const handleCompleteAmbulanceRun = (ambId: string) => {
    setAmbulanceUnits(ambulanceUnits.map(amb => {
      if (amb.id === ambId) {
        return {
          ...amb,
          status: "Available",
          location: "PHC Campus",
          routeCheck: []
        };
      }
      return amb;
    }));
  };

  const handleAddOutbreakSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!outbreakArea || !outbreakCases) return;

    const threshold = outbreakDisease === 'Dengue Fever' ? 8 : outbreakDisease === 'Tuberculosis (TB)' ? 10 : 5;
    const severity = Number(outbreakCases) >= threshold ? 'Outbreak Alert' : 'Watch';

    const newAlert: OutbreakAlert = {
      id: `OUT${Math.floor(100 + Math.random() * 900)}`,
      disease: outbreakDisease,
      casesCount: Number(outbreakCases),
      thresholdLevel: threshold,
      severity,
      villageArea: outbreakArea,
      dateLogged: new Date().toISOString().split('T')[0]
    };

    onAddOutbreak(newAlert);
    setShowOutbreakForm(false);
    
    // Reset Form
    setOutbreakArea('');
    setOutbreakCases('');
  };

  return (
    <div id="referrals-emergency-view" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{t.referrals}</h1>
          <p className="text-sm text-slate-500">
            {lang === 'en' ? 'Track medical referral chains, dispatch emergency ambulance logistics and monitor communicable diseases.' : 'चिकित्सा रेफरल श्रृंखला को ट्रैक करें, आपातकालीन एम्बुलेंस रसद प्रेषित करें और संचारी रोगों की निगरानी करें।'}
          </p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => setShowOutbreakForm(true)}
            className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs py-2 px-3.5 rounded-lg transition-colors"
          >
            {lang === 'en' ? 'Log Disease Outbreak Case' : 'बीमारी प्रकोप मामला दर्ज करें'}
          </button>
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center justify-center space-x-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs py-2 px-4 rounded-lg tracking-wide shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>{lang === 'en' ? 'Initiate Patient Referral' : 'मरीज रेफरल शुरू करें'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: Referral Chain (PHC -> CHC -> District Hospital) */}
        <div className="lg:col-span-2 bg-white border border-slate-200/80 rounded-xl p-5 space-y-4">
          <h3 className="font-semibold text-slate-900 text-sm border-b border-slate-100 pb-3">
            {t.referralChain}
          </h3>

          <div className="space-y-3.5">
            {referrals.map((ref) => (
              <div 
                key={ref.id}
                className="p-4 rounded-xl border border-slate-100 bg-slate-50/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-semibold"
              >
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 flex-wrap">
                    <Compass className="w-4 h-4 text-teal-600 shrink-0" />
                    <span className="font-bold text-slate-900 text-sm">{ref.patientName}</span>
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase ${
                      ref.urgency === 'Emergency' 
                        ? 'bg-rose-100 text-rose-800 animate-pulse' 
                        : ref.urgency === 'Urgent' 
                        ? 'bg-amber-100 text-amber-800' 
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {ref.urgency}
                    </span>
                    <span className="text-slate-400 font-mono text-[10px]">Date: {ref.dateInitiated}</span>
                  </div>

                  <div className="space-y-1 text-slate-500 font-medium">
                    <p className="text-slate-700"><b>Referral Objective:</b> "{ref.reason}"</p>
                    <p className="flex items-center text-slate-600">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 mr-1 shrink-0" />
                      Target Chain: {ref.referringFacility} ➔ {ref.targetFacility}
                    </p>
                    <p><b>Required Department:</b> {ref.specialtyRequired}</p>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2 text-right shrink-0">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    ref.status === 'Completed' 
                      ? 'bg-emerald-100 text-emerald-800' 
                      : ref.status === 'Dispatched' 
                      ? 'bg-indigo-100 text-indigo-800' 
                      : 'bg-amber-100 text-amber-800'
                  }`}>
                    {ref.status}
                  </span>
                  {ref.status === 'Initiated' && (
                    <button
                      onClick={() => onUpdateReferralStatus(ref.id, 'Dispatched')}
                      className="bg-slate-950 hover:bg-slate-900 text-white text-[10px] font-bold px-3 py-1 rounded shadow-xs transition-colors cursor-pointer"
                    >
                      Dispatch Transport
                    </button>
                  )}
                  {ref.status === 'Dispatched' && (
                    <button
                      onClick={() => onUpdateReferralStatus(ref.id, 'Completed')}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold px-3 py-1 rounded shadow-xs transition-colors cursor-pointer animate-pulse"
                    >
                      Receive At Destination
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Ambulance live dispatcher simulator map/panel */}
        <div className="space-y-6">
          {/* Live emergency logistics block */}
          <div className="bg-slate-950 border border-slate-800 text-slate-200 rounded-xl p-5 space-y-4 shadow-md">
            <div className="flex items-center space-x-2.5 border-b border-slate-800 pb-3">
              <Truck className="w-5 h-5 text-teal-400 animate-bounce" style={{ animationDuration: '3s' }} />
              <h3 className="font-bold text-white text-sm">{t.ambulanceTracker}</h3>
            </div>

            <div className="space-y-4">
              {ambulanceUnits.map((amb) => {
                const isDispatched = amb.status === 'Dispatched';

                return (
                  <div key={amb.id} className="p-3.5 bg-slate-900 border border-slate-850 rounded-xl space-y-3 font-semibold text-xs text-slate-300">
                    <div className="flex justify-between items-center border-b border-slate-850 pb-2">
                      <div>
                        <span className="font-bold text-white block text-[11px]">{amb.vehicleName}</span>
                        <span className="text-[10px] text-slate-400 font-mono">Location: {amb.location}</span>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                        isDispatched ? 'bg-indigo-950 text-indigo-400 border border-indigo-900 animate-pulse' : 'bg-teal-950 text-teal-400 border border-teal-900'
                      }`}>
                        {isDispatched ? 'Active Run' : 'On Standby'}
                      </span>
                    </div>

                    {isDispatched ? (
                      <div className="space-y-1.5 font-mono text-[10px] text-slate-400">
                        <span className="text-teal-400 uppercase tracking-wide block font-sans text-[9px] font-bold">LIVE TELEMETRY LOGS:</span>
                        {amb.routeCheck.map((log, lIdx) => (
                          <p key={lIdx} className="flex items-start">
                            <span className="text-teal-500 mr-1.5 font-bold">✔</span> {log}
                          </p>
                        ))}
                        <button
                          onClick={() => handleCompleteAmbulanceRun(amb.id)}
                          className="w-full mt-3 bg-teal-600 hover:bg-teal-700 text-slate-950 font-bold py-1.5 rounded transition-colors text-center text-[10px]"
                        >
                          Complete Emergency Run
                        </button>
                      </div>
                    ) : (
                      <div className="pt-1">
                        <p className="text-[10px] text-slate-400 mb-2 font-mono">Standby at base. Click below to dispatch this unit for live regional route tracking.</p>
                        <button
                          onClick={() => handleDispatchAmbulance(amb.id)}
                          className="w-full bg-slate-800 hover:bg-slate-750 text-white font-bold py-1.5 rounded transition-colors text-center text-[10px]"
                        >
                          Dispatch Ambulance Unit
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* MODAL 1: Patient Referral */}
      {showAddForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in-50 zoom-in-95 duration-200">
            <div className="p-5 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-base">{lang === 'en' ? 'Initiate Patient Referral Chain' : 'मरीज रेफरल श्रृंखला शुरू करें'}</h3>
              <button onClick={() => setShowAddForm(false)} className="p-1 rounded-full hover:bg-slate-200 text-slate-400 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddReferralSubmit} className="p-6 space-y-4 text-xs font-semibold">
              <div>
                <label className="block text-slate-500 mb-1">Select Patient to Referral *</label>
                <select
                  required
                  value={selectedPatId}
                  onChange={(e) => setSelectedPatId(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none"
                >
                  <option value="">-- Choose Patient --</option>
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>{p.name} (ABHA: {p.abhaId})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-500 mb-1">Target Healthcare Facility *</label>
                <select
                  value={refTarget}
                  onChange={(e) => setRefTarget(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none"
                >
                  <option value="Patna Sadar CHC (District Chain)">Patna Sadar CHC (Community Health Center)</option>
                  <option value="Patna Government District Hospital">Patna Government District Hospital</option>
                  <option value="Regional Medical College & Hospital">Regional Medical College & Hospital</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-500 mb-1">Required Specialization Department *</label>
                <select
                  value={refSpecialty}
                  onChange={(e) => setRefSpecialty(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none"
                >
                  <option value="Advanced Obstetrics">Advanced Obstetrics</option>
                  <option value="Pediatric Critical Care">Pediatric Critical Care</option>
                  <option value="Orthopedic Trauma Surgery">Orthopedic Trauma Surgery</option>
                  <option value="Cardiac Life Support">Cardiac Life Support</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-500 mb-1">Referral Reason / Clinical Notes *</label>
                <textarea
                  required
                  rows={3}
                  value={refReason}
                  onChange={(e) => setRefReason(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none"
                  placeholder="Describe patient's critical symptoms and why referral is mandated..."
                />
              </div>

              <div>
                <label className="block text-slate-500 mb-1">Urgency Priority Level</label>
                <select
                  value={refUrgency}
                  onChange={(e) => setRefUrgency(e.target.value as any)}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none"
                >
                  <option value="Routine">Routine Care</option>
                  <option value="Urgent">Urgent Review</option>
                  <option value="Emergency">Critical Emergency</option>
                </select>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end space-x-3 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2.5 rounded-lg"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-lg"
                >
                  Initiate Chain Dispatch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Outbreak Logging */}
      {showOutbreakForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in-50 zoom-in-95 duration-200">
            <div className="p-5 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-base">{lang === 'en' ? 'Log Disease Outbreak cases' : 'बीमारी प्रकोप मामला दर्ज करें'}</h3>
              <button onClick={() => setShowOutbreakForm(false)} className="p-1 rounded-full hover:bg-slate-200 text-slate-400 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddOutbreakSubmit} className="p-6 space-y-4 text-xs font-semibold">
              <div>
                <label className="block text-slate-500 mb-1">Communicable Disease *</label>
                <select
                  value={outbreakDisease}
                  onChange={(e) => setOutbreakDisease(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none"
                >
                  <option value="Dengue Fever">Dengue Fever</option>
                  <option value="Tuberculosis (TB)">Tuberculosis (TB)</option>
                  <option value="Chikungunya">Chikungunya</option>
                  <option value="Cholera Water Outbreak">Cholera Water Outbreak</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-500 mb-1">Village Ward / Catchment Area *</label>
                <input
                  type="text"
                  required
                  placeholder="E.g. Mohanpur Ward 4"
                  value={outbreakArea}
                  onChange={(e) => setOutbreakArea(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs"
                />
              </div>

              <div>
                <label className="block text-slate-500 mb-1">Reported Case Count *</label>
                <input
                  type="number"
                  required
                  placeholder="E.g. 15"
                  value={outbreakCases}
                  onChange={(e) => setOutbreakCases(e.target.value !== '' ? Number(e.target.value) : '')}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs font-mono font-bold"
                />
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end space-x-3 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setShowOutbreakForm(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2.5 rounded-lg"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="bg-rose-600 hover:bg-rose-700 text-white px-5 py-2.5 rounded-lg"
                >
                  Log National Alert
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
