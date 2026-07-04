import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Search, 
  Plus, 
  CheckCircle, 
  X, 
  HelpCircle, 
  FileCheck, 
  Sparkles, 
  Check, 
  Info,
  Building
} from 'lucide-react';
import { Claim, Patient } from '../types';
import { translations, Language } from '../locales/translations';

interface AyushmanClaimsProps {
  lang: Language;
  claims: Claim[];
  patients: Patient[];
  onAddClaim: (claim: Claim) => void;
  onUpdateClaimStatus: (claimId: string, status: Claim['claimStatus']) => void;
}

export const AyushmanClaims: React.FC<AyushmanClaimsProps> = ({
  lang,
  claims,
  patients,
  onAddClaim,
  onUpdateClaimStatus,
}) => {
  const t = translations[lang];

  // UI States
  const [showAddForm, setShowAddForm] = useState(false);
  const [eligibilityAbha, setEligibilityAbha] = useState('');
  const [eligibilityResult, setEligibilityResult] = useState<{ eligible: boolean; name: string; remarks: string } | null>(null);

  // Form States
  const [claimPatId, setClaimPatId] = useState('');
  const [claimTreatment, setClaimTreatment] = useState('Severe Viral Fever Management (IPD Ward)');
  const [claimAmount, setClaimAmount] = useState<number | ''>('');

  const handleEligibilityCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eligibilityAbha) return;

    const matchedPat = patients.find(p => p.abhaId === eligibilityAbha || p.phone === eligibilityAbha);

    if (matchedPat) {
      // Mock criteria: SC, ST, OBC are eligible for free cover by default, others under central criteria
      const isEligible = matchedPat.category !== 'Gen' || matchedPat.age > 30;
      setEligibilityResult({
        eligible: isEligible,
        name: matchedPat.name,
        remarks: isEligible 
          ? `Verified via SECC Census Database. Eligible for free ₹5,00,000 cashless card cover. Active PMJAY Gold Card detected.`
          : `Not listed under socio-economic census criteria. Require secondary income certificate validation for Ayushman registration.`
      });
    } else {
      setEligibilityResult({
        eligible: false,
        name: "Citizen Not Registered",
        remarks: "Provided ABHA ID or phone number not indexed in PHC patient records. Please register the patient demographically first."
      });
    }
  };

  const handleClaimSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!claimPatId || !claimAmount) return;

    const pat = patients.find(p => p.id === claimPatId);
    if (!pat) return;

    const newClaim: Claim = {
      id: `CLM${Math.floor(100 + Math.random() * 900)}`,
      patientName: pat.name,
      abhaId: pat.abhaId,
      treatmentName: claimTreatment,
      amount: Number(claimAmount),
      preAuthStatus: 'Approved',
      claimStatus: 'Submitted',
      submissionDate: new Date().toISOString().split('T')[0]
    };

    onAddClaim(newClaim);
    setShowAddForm(false);
    
    // Reset Form
    setClaimPatId('');
    setClaimAmount('');
  };

  // Calculations
  const approvedTotal = claims
    .filter(c => c.claimStatus === 'Approved' || c.claimStatus === 'Settled')
    .reduce((sum, c) => sum + c.amount, 0);

  const pendingClaims = claims.filter(c => c.claimStatus === 'Submitted');

  return (
    <div id="ayushman-claims-view" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{t.claims}</h1>
          <p className="text-sm text-slate-500">
            {lang === 'en' ? 'Verify patient PM-JAY eligibility and track insurance pre-auth claims.' : 'मरीज की PM-JAY पात्रता की पुष्टि करें और बीमा पूर्व-प्राधिकरण दावों को ट्रैक करें।'}
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center justify-center space-x-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs py-2.5 px-4 rounded-lg tracking-wide shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>{lang === 'en' ? 'File New PM-JAY Claim' : 'नया PM-JAY दावा दायर करें'}</span>
        </button>
      </div>

      {/* Stats header bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Approved and Settled funds received */}
        <div className="bg-white border border-slate-200/80 rounded-xl p-4 flex items-center space-x-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="text-slate-400 text-[10px] font-bold block uppercase tracking-wider">{lang === 'en' ? 'Settled Claim Funds' : 'निपटाई गई दावा राशि'}</span>
            <span className="text-2xl font-extrabold text-slate-900 font-mono">₹{approvedTotal.toLocaleString('en-IN')}</span>
          </div>
        </div>

        {/* Pending Claim count */}
        <div className="bg-white border border-slate-200/80 rounded-xl p-4 flex items-center space-x-4">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-lg">
            <FileCheck className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <span className="text-slate-400 text-[10px] font-bold block uppercase tracking-wider">{lang === 'en' ? 'Submitted Claims' : 'प्रस्तुत दावे'}</span>
            <span className="text-2xl font-extrabold text-slate-900 font-mono">{pendingClaims.length} <span className="text-xs font-normal text-slate-400">{lang === 'en' ? 'Claims pending' : 'दावे लंबित'}</span></span>
          </div>
        </div>

        {/* PMJAY Hospital active channel code */}
        <div className="bg-slate-950 text-white border border-slate-850 rounded-xl p-4 flex items-center space-x-4">
          <div className="p-3 bg-teal-500/10 text-teal-400 rounded-lg border border-teal-500/20">
            <Building className="w-5 h-5" />
          </div>
          <div>
            <span className="text-slate-400 text-[10px] font-bold block uppercase tracking-wider">{lang === 'en' ? 'Ayushman Empanelled Code' : 'आयुष्मान सूचीबद्ध कोड'}</span>
            <span className="text-lg font-bold text-teal-400 font-mono">HOSP-BIH-78902</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Live eligibility checker */}
        <div className="bg-white border border-slate-200/80 rounded-xl p-5 h-fit space-y-4">
          <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
            <Sparkles className="w-5 h-5 text-teal-600" />
            <h3 className="font-semibold text-slate-900 text-sm">{t.eligiblePMJAY}</h3>
          </div>

          <form onSubmit={handleEligibilityCheck} className="space-y-3 text-xs font-semibold">
            <div>
              <label className="block text-slate-500 mb-1">{lang === 'en' ? 'Enter ABHA ID or Phone' : 'आभा आईडी या फोन नंबर दर्ज करें'}</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  required
                  placeholder="E.g. 91-4820-1947-3829"
                  value={eligibilityAbha}
                  onChange={(e) => setEligibilityAbha(e.target.value)}
                  className="bg-white border border-slate-200 rounded-lg p-2.5 flex-grow text-xs font-mono font-bold"
                />
                <button
                  type="submit"
                  className="bg-teal-600 hover:bg-teal-700 text-slate-950 font-bold px-4 rounded-lg flex items-center shrink-0 cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                </button>
              </div>
            </div>
          </form>

          {/* Checker Result card */}
          {eligibilityResult && (
            <div className={`p-4 rounded-xl border ${
              eligibilityResult.eligible 
                ? 'bg-emerald-50 border-emerald-100 text-emerald-950' 
                : 'bg-rose-50 border-rose-100 text-rose-950'
            } text-xs font-semibold space-y-2`}>
              <div className="flex items-center justify-between border-b border-slate-100/50 pb-1.5">
                <span className="font-bold text-slate-800">{eligibilityResult.name}</span>
                <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                  eligibilityResult.eligible ? 'bg-emerald-200 text-emerald-800' : 'bg-rose-200 text-rose-800'
                }`}>
                  {eligibilityResult.eligible ? 'ELIGIBLE' : 'NOT ELIGIBLE'}
                </span>
              </div>
              <p className="text-slate-600 leading-relaxed font-mono text-[10px]">
                {eligibilityResult.remarks}
              </p>
            </div>
          )}

          <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg flex items-start space-x-2 text-[10px] text-slate-500 leading-relaxed">
            <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
            <span>{lang === 'en' ? 'Under the National PM-JAY scheme, eligible households receive a golden card covering secondary treatment costs. Verification connects to national SECC server data.' : 'राष्ट्रीय PM-JAY योजना के तहत, पात्र परिवारों को माध्यमिक उपचार लागत को कवर करने वाला स्वर्ण कार्ड प्राप्त होता है।'}</span>
          </div>
        </div>

        {/* Right Side: Active Claims logs */}
        <div className="lg:col-span-2 bg-white border border-slate-200/80 rounded-xl p-5 space-y-4">
          <h3 className="font-semibold text-slate-900 text-sm border-b border-slate-100 pb-3">
            {t.claimFiling}
          </h3>

          <div className="space-y-3">
            {claims.map((claim) => (
              <div 
                key={claim.id} 
                className="p-4 rounded-xl border border-slate-100 bg-slate-50/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-semibold"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center space-x-2.5">
                    <span className="font-bold text-slate-900 text-sm">{claim.patientName}</span>
                    <span className="text-[10px] text-slate-400 font-mono">ID: {claim.id}</span>
                  </div>
                  <div className="text-slate-500 font-medium space-y-1">
                    <p className="text-slate-700"><b>Treatment:</b> {claim.treatmentName}</p>
                    <p className="font-mono text-[10px]">ABHA: {claim.abhaId} {claim.submissionDate && `• Submitted on ${claim.submissionDate}`}</p>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2 text-right shrink-0">
                  <span className="font-bold text-base font-mono text-slate-950">₹{claim.amount.toLocaleString('en-IN')}</span>
                  
                  <div className="flex gap-1">
                    <span className="bg-indigo-50 text-indigo-700 border border-indigo-100 text-[9px] font-bold px-2 py-0.5 rounded">
                      Pre-Auth: {claim.preAuthStatus}
                    </span>
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded uppercase border ${
                      claim.claimStatus === 'Approved' || claim.claimStatus === 'Settled'
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : claim.claimStatus === 'Rejected'
                        ? 'bg-rose-50 text-rose-800 border-rose-200'
                        : 'bg-amber-50 text-amber-800 border-amber-200 animate-pulse'
                    }`}>
                      {claim.claimStatus}
                    </span>
                  </div>

                  {claim.claimStatus === 'Submitted' && (
                    <div className="flex gap-1 mt-1.5">
                      <button
                        onClick={() => onUpdateClaimStatus(claim.id, 'Rejected')}
                        className="bg-rose-100 hover:bg-rose-200 text-rose-800 text-[9px] font-bold px-2 py-0.5 rounded transition-colors cursor-pointer"
                      >
                        Reject
                      </button>
                      <button
                        onClick={() => onUpdateClaimStatus(claim.id, 'Approved')}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white text-[9px] font-bold px-2 py-0.5 rounded transition-colors cursor-pointer"
                      >
                        Approve Claim
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* MODAL: Submit New Insurance Claim */}
      {showAddForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in-50 zoom-in-95 duration-200">
            <div className="p-5 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-base">{lang === 'en' ? 'File New PM-JAY Cashless Claim' : 'नया PM-JAY कैशलेस दावा दायर करें'}</h3>
              <button onClick={() => setShowAddForm(false)} className="p-1 rounded-full hover:bg-slate-200 text-slate-400 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleClaimSubmit} className="p-6 space-y-4 text-xs font-semibold">
              <div>
                <label className="block text-slate-500 mb-1">Select Patient *</label>
                <select
                  required
                  value={claimPatId}
                  onChange={(e) => setClaimPatId(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none"
                >
                  <option value="">-- Choose Patient --</option>
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>{p.name} (ABHA: {p.abhaId})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-500 mb-1">Select Registered Package / Treatment *</label>
                <select
                  value={claimTreatment}
                  onChange={(e) => setClaimTreatment(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none"
                >
                  <option value="Severe Viral Fever Management (IPD Ward)">Severe Viral Fever Management (IPD Ward)</option>
                  <option value="Maternity Pre-Eclampsia Stabilisation">Maternity Pre-Eclampsia Stabilisation</option>
                  <option value="Surgical Hernia Repair">Surgical Hernia Repair</option>
                  <option value="Pediatric Asthma Management">Pediatric Asthma Management</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-500 mb-1">Claim Amount (INR) *</label>
                <input
                  type="number"
                  required
                  placeholder="E.g. 10000"
                  value={claimAmount}
                  onChange={(e) => setClaimAmount(e.target.value !== '' ? Number(e.target.value) : '')}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs font-mono font-bold focus:outline-none"
                />
              </div>

              <div className="p-3 bg-teal-50 border border-teal-100 rounded-lg text-[10px] text-teal-900 leading-relaxed font-mono">
                * Pre-authorization: Submitting a claim auto-generates a pre-auth token approved within 15 minutes by the district health coordinator.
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
                  Submit Cashless Claim
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
