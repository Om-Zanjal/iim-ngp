import React, { useState } from 'react';
import { 
  Bed as BedIcon, 
  Plus, 
  Check, 
  X, 
  UserPlus, 
  LogOut, 
  Clock, 
  Filter,
  CheckCircle2
} from 'lucide-react';
import { Bed, Patient } from '../types';
import { translations, Language } from '../locales/translations';

interface BedAvailabilityProps {
  lang: Language;
  beds: Bed[];
  patients: Patient[];
  onAdmitPatient: (bedId: string, patientId: string, patientName: string) => void;
  onDischargePatient: (bedId: string) => void;
}

export const BedAvailability: React.FC<BedAvailabilityProps> = ({
  lang,
  beds,
  patients,
  onAdmitPatient,
  onDischargePatient,
}) => {
  const t = translations[lang];

  // UI States
  const [filterWard, setFilterWard] = useState<string>('All');
  const [showAdmitForm, setShowAdmitForm] = useState(false);
  const [selectedBedId, setSelectedBedId] = useState<string | null>(null);
  const [selectedPatientId, setSelectedPatientId] = useState('');

  // Calculations
  const occupiedBeds = beds.filter(b => b.isOccupied);
  const freeBeds = beds.filter(b => !b.isOccupied);

  const wardTypes = ['All', 'General Ward', 'Maternity Ward', 'Emergency Ward', 'Isolation Ward'];

  const filteredBeds = beds.filter(b => filterWard === 'All' || b.ward === filterWard);

  const handleAdmitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBedId || !selectedPatientId) return;

    const pat = patients.find(p => p.id === selectedPatientId);
    if (!pat) return;

    onAdmitPatient(selectedBedId, pat.id, pat.name);
    
    // Reset Form
    setShowAdmitForm(false);
    setSelectedBedId(null);
    setSelectedPatientId('');
  };

  const handleTriggerAdmit = (bedId: string) => {
    setSelectedBedId(bedId);
    setShowAdmitForm(true);
  };

  return (
    <div id="bed-availability-view" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{t.beds}</h1>
          <p className="text-sm text-slate-500">
            {lang === 'en' ? 'Track real-time ward admissions, discharges and bed occupancy levels.' : 'वास्तविक समय में वार्ड प्रवेश, डिस्चार्ज और बिस्तर अधिभोग स्तरों को ट्रैक करें।'}
          </p>
        </div>
        <div className="flex items-center space-x-2 text-xs font-mono font-bold uppercase shrink-0">
          <span className="flex items-center text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
            {freeBeds.length} {lang === 'en' ? 'Beds Available' : 'बिस्तर खाली'}
          </span>
          <span className="flex items-center text-rose-600 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-100">
            {occupiedBeds.length} {lang === 'en' ? 'Beds Occupied' : 'भरे बिस्तर'}
          </span>
        </div>
      </div>

      {/* Ward breakdown and listing */}
      <div className="bg-white border border-slate-200/80 rounded-xl p-5 space-y-5">
        {/* Ward filter tabs */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 flex-wrap gap-2">
          <div className="flex space-x-2">
            {wardTypes.map((ward) => (
              <button
                key={ward}
                onClick={() => setFilterWard(ward)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-colors ${
                  filterWard === ward 
                    ? 'bg-teal-600 text-white' 
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                }`}
              >
                {ward === 'All' 
                  ? (lang === 'en' ? 'All Wards' : 'सभी वार्ड') 
                  : ward === 'General Ward' 
                  ? (lang === 'en' ? 'General Ward' : 'सामान्य वार्ड')
                  : ward === 'Maternity Ward' 
                  ? (lang === 'en' ? 'Maternity Ward' : 'प्रसूति वार्ड')
                  : ward === 'Emergency Ward' 
                  ? (lang === 'en' ? 'Emergency Ward' : 'आपातकालीन वार्ड')
                  : (lang === 'en' ? 'Isolation Ward' : 'आइसोलेशन वार्ड')}
              </button>
            ))}
          </div>

          <span className="text-xs text-slate-400 font-bold font-mono uppercase">
            {lang === 'en' ? 'REGIONAL HEALTH NETWORK ACTIVE' : 'स्वास्थ्य नेटवर्क सक्रिय है'}
          </span>
        </div>

        {/* Beds layout grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredBeds.map((bed) => (
            <div 
              key={bed.id}
              className={`border rounded-xl p-4 space-y-3 transition-all duration-200 ${
                bed.isOccupied 
                  ? 'border-rose-100 bg-rose-50/20' 
                  : 'border-slate-200 bg-white hover:border-teal-500 hover:shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-xs text-slate-400">BED {bed.bedNumber}</span>
                <span className={`px-2 py-0.5 rounded-md text-[9px] font-extrabold uppercase tracking-wide border ${
                  bed.isOccupied 
                    ? 'bg-rose-100/50 text-rose-700 border-rose-200/50' 
                    : 'bg-teal-50 text-teal-700 border-teal-100'
                }`}>
                  {bed.isOccupied ? (lang === 'en' ? 'Occupied' : 'भरा हुआ') : (lang === 'en' ? 'Available' : 'खाली')}
                </span>
              </div>

              <div className="flex items-center space-x-3 py-1">
                <div className={`p-2 rounded-lg ${bed.isOccupied ? 'bg-rose-100 text-rose-600' : 'bg-teal-50 text-teal-600'}`}>
                  <BedIcon className="w-5 h-5" />
                </div>
                <div className="text-xs">
                  <span className="block font-bold text-slate-800 text-sm">
                    {bed.isOccupied ? bed.patientName : (lang === 'en' ? 'Empty Bed' : 'खाली बिस्तर')}
                  </span>
                  <span className="block text-[10px] text-slate-400 font-medium">
                    {bed.ward}
                  </span>
                </div>
              </div>

              {/* Occupant timeline & Action buttons */}
              {bed.isOccupied ? (
                <div className="pt-2 border-t border-slate-100/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs font-semibold">
                  <span className="text-[10px] text-slate-400 font-mono flex items-center font-medium">
                    <Clock className="w-3.5 h-3.5 mr-1" />
                    Admitted: {bed.admissionDate}
                  </span>
                  <button
                    onClick={() => onDischargePatient(bed.id)}
                    className="bg-rose-100 hover:bg-rose-200 text-rose-800 text-[10px] font-bold px-2.5 py-1 rounded flex items-center shadow-xs transition-colors cursor-pointer"
                  >
                    <LogOut className="w-3 h-3 mr-1" />
                    {t.discharge}
                  </button>
                </div>
              ) : (
                <div className="pt-2 border-t border-slate-100/50 flex justify-end">
                  <button
                    onClick={() => handleTriggerAdmit(bed.id)}
                    className="bg-teal-600 hover:bg-teal-700 text-white text-[10px] font-bold px-2.5 py-1 rounded flex items-center shadow-xs transition-colors cursor-pointer"
                  >
                    <UserPlus className="w-3 h-3 mr-1" />
                    {lang === 'en' ? 'Admit Patient' : 'भर्ती करें'}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* MODAL: Admit Patient */}
      {showAdmitForm && selectedBedId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in-50 zoom-in-95 duration-200">
            <div className="p-5 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-base">{lang === 'en' ? 'Admit Patient to Ward' : 'मरीज को वार्ड में भर्ती करें'}</h3>
              <button onClick={() => setShowAdmitForm(false)} className="p-1 rounded-full hover:bg-slate-200 text-slate-400 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAdmitSubmit} className="p-6 space-y-4 text-xs font-semibold">
              <div className="p-3 bg-slate-50 rounded-lg font-mono">
                <div className="flex justify-between">
                  <span className="text-slate-400 font-bold uppercase tracking-wide">Assigning Bed:</span>
                  <span className="text-teal-700 font-bold font-mono">BED {beds.find(b => b.id === selectedBedId)?.bedNumber}</span>
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-slate-400 font-bold uppercase tracking-wide">Target Ward:</span>
                  <span className="text-slate-700 font-bold">{beds.find(b => b.id === selectedBedId)?.ward}</span>
                </div>
              </div>

              <div>
                <label className="block text-slate-500 mb-1">Select Registered Patient *</label>
                <select
                  required
                  value={selectedPatientId}
                  onChange={(e) => setSelectedPatientId(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none"
                >
                  <option value="">-- Choose Registered Patient --</option>
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>{p.name} (ABHA: {p.abhaId})</option>
                  ))}
                </select>
                <p className="text-[10px] text-slate-400 mt-1">If the patient is not in the list, please register them under Patient Management first.</p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end space-x-3 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setShowAdmitForm(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2.5 rounded-lg"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-lg"
                >
                  Confirm Bed Admission
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
