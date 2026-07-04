import React, { useState } from 'react';
import { 
  Users, 
  UserCheck, 
  Volume2, 
  Clock, 
  AlertCircle, 
  Plus,
  Play,
  Check,
  X,
  Ticket
} from 'lucide-react';
import { TokenItem, Patient } from '../types';
import { translations, Language } from '../locales/translations';

interface AppointmentsQueueProps {
  lang: Language;
  tokens: TokenItem[];
  patients: Patient[];
  onAddToken: (token: TokenItem) => void;
  onUpdateTokenStatus: (tokenId: string, status: TokenItem['status']) => void;
}

export const AppointmentsQueue: React.FC<AppointmentsQueueProps> = ({
  lang,
  tokens,
  patients,
  onAddToken,
  onUpdateTokenStatus,
}) => {
  const t = translations[lang];

  // Token Generator states
  const [selectedPatientId, setSelectedPatientId] = useState('');
  const [selectedDept, setSelectedDept] = useState('General Medicine');
  const [selectedDoc, setSelectedDoc] = useState('Dr. Alok Nath');
  const [showGenTokenForm, setShowGenTokenForm] = useState(false);

  // Active filter
  const [filterDept, setFilterDept] = useState<string>('All');

  // Stats
  const waitingCount = tokens.filter(tok => tok.status === 'Waiting').length;
  const activeCount = tokens.filter(tok => tok.status === 'In-Consultation').length;
  const completedCount = tokens.filter(tok => tok.status === 'Completed').length;

  const handleGenerateTokenSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatientId) return;

    const patient = patients.find(p => p.id === selectedPatientId);
    if (!patient) return;

    // Generate token prefix
    const prefix = 
      selectedDept === 'General Medicine' ? 'MED' : 
      selectedDept === 'Pediatrics' ? 'PED' : 
      selectedDept === 'Obstetrics & Gynecology' ? 'OBG' : 'DEN';

    const count = tokens.filter(t => t.department === selectedDept).length + 1;
    const padNum = String(count).padStart(3, '0');
    const tokenNumber = `${prefix}-${padNum}`;

    const newToken: TokenItem = {
      id: `T${Math.floor(100 + Math.random() * 900)}`,
      tokenNumber,
      patientId: patient.id,
      patientName: patient.name,
      department: selectedDept,
      status: 'Waiting',
      timeGenerated: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      doctorName: selectedDoc
    };

    onAddToken(newToken);
    setShowGenTokenForm(false);
    setSelectedPatientId('');
  };

  // Automatic Call Next queue helper
  const handleCallNext = (dept: string) => {
    // Find first 'Waiting' token for that department
    const waitingTokens = tokens.filter(t => t.status === 'Waiting' && (dept === 'All' || t.department === dept));
    if (waitingTokens.length === 0) return;

    const nextToken = waitingTokens[0];

    // Mark current 'In-Consultation' tokens in that department as 'Completed'
    tokens.forEach(tok => {
      if (tok.status === 'In-Consultation' && (dept === 'All' || tok.department === dept)) {
        onUpdateTokenStatus(tok.id, 'Completed');
      }
    });

    // Mark next token as In-Consultation
    onUpdateTokenStatus(nextToken.id, 'In-Consultation');

    // Simulate audio call-out sound using Web Speech synthesis!
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(
        `Token number ${nextToken.tokenNumber.replace('-', ' ')}, please proceed to ${nextToken.department} with ${nextToken.doctorName}`
      );
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    }
  };

  const filteredTokens = tokens.filter(tok => filterDept === 'All' || tok.department === filterDept);

  return (
    <div id="appointments-view" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{t.tokens}</h1>
          <p className="text-sm text-slate-500">
            {lang === 'en' ? 'Live OPD queue manager, patient routing and bilingual audio calling.' : 'लाइव ओपीडी कतार प्रबंधक, मरीज रूटिंग और द्विभाषी ऑडियो कॉलिंग।'}
          </p>
        </div>
        <button
          onClick={() => setShowGenTokenForm(true)}
          className="flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs py-2.5 px-4 rounded-lg tracking-wide shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>{t.generateToken}</span>
        </button>
      </div>

      {/* OPD Calling dashboard & statistics banner */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Waiting box */}
        <div className="bg-white border border-slate-200/80 rounded-xl p-4 flex items-center space-x-4">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-lg">
            <Clock className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <span className="text-slate-400 text-[10px] font-bold block uppercase tracking-wider">{lang === 'en' ? 'Waiting in Line' : 'प्रतीक्षारत मरीज'}</span>
            <span className="text-2xl font-extrabold text-slate-900 font-mono">{waitingCount}</span>
          </div>
        </div>

        {/* Consulting box */}
        <div className="bg-white border border-slate-200/80 rounded-xl p-4 flex items-center space-x-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <span className="text-slate-400 text-[10px] font-bold block uppercase tracking-wider">{lang === 'en' ? 'In consultation' : 'परामर्श जारी'}</span>
            <span className="text-2xl font-extrabold text-slate-900 font-mono">{activeCount}</span>
          </div>
        </div>

        {/* Completed box */}
        <div className="bg-white border border-slate-200/80 rounded-xl p-4 flex items-center space-x-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="text-slate-400 text-[10px] font-bold block uppercase tracking-wider">{lang === 'en' ? 'Treated Today' : 'उपचार पूरा हुआ'}</span>
            <span className="text-2xl font-extrabold text-slate-900 font-mono">{completedCount}</span>
          </div>
        </div>

        {/* Call next action */}
        <button
          onClick={() => handleCallNext(filterDept)}
          disabled={waitingCount === 0}
          className="bg-slate-950 hover:bg-slate-900 text-white border border-slate-850 rounded-xl p-4 flex items-center justify-center space-x-3 transition-colors disabled:opacity-50 disabled:cursor-not-allowed group shadow-sm cursor-pointer"
        >
          <Volume2 className="w-6 h-6 text-blue-400 group-hover:scale-110 transition-transform" />
          <div className="text-left">
            <span className="block text-xs font-extrabold text-white uppercase tracking-wider">{t.callNext}</span>
            <span className="block text-[10px] text-blue-400 font-mono">{lang === 'en' ? 'TRIGGERS AUDIO BROADCAST' : 'ऑडियो ब्रॉडकास्ट ट्रिगर'}</span>
          </div>
        </button>
      </div>

      {/* OPD List and Department controls */}
      <div className="bg-white border border-slate-200/80 rounded-xl p-5 space-y-4">
        {/* Department tabs */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 flex-wrap gap-2">
          <div className="flex space-x-2">
            {['All', 'General Medicine', 'Pediatrics', 'Obstetrics & Gynecology'].map((dept) => (
              <button
                key={dept}
                onClick={() => setFilterDept(dept)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-colors ${
                  filterDept === dept 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                }`}
              >
                {dept === 'All' 
                  ? (lang === 'en' ? 'All Departments' : 'सभी विभाग') 
                  : dept === 'General Medicine' 
                  ? (lang === 'en' ? 'General Medicine' : 'सामान्य मेडिसिन')
                  : dept === 'Pediatrics' 
                  ? (lang === 'en' ? 'Pediatrics' : 'बाल रोग') 
                  : (lang === 'en' ? 'OBGYN' : 'स्त्री रोग')}
              </button>
            ))}
          </div>

          <span className="text-xs text-slate-400 font-bold font-mono uppercase">
            {lang === 'en' ? 'REFRESHES DYNAMICALLY' : 'स्वचालित अपडेट'}
          </span>
        </div>

        {/* Queue Grid Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-semibold">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 uppercase tracking-wider">
                <th className="p-3 font-bold">{lang === 'en' ? 'Token No' : 'टोकन संख्या'}</th>
                <th className="p-3 font-bold">{lang === 'en' ? 'Patient Name' : 'मरीज का नाम'}</th>
                <th className="p-3 font-bold">{t.department}</th>
                <th className="p-3 font-bold">{t.doctor}</th>
                <th className="p-3 font-bold">{lang === 'en' ? 'Generated Time' : 'बनाया गया समय'}</th>
                <th className="p-3 font-bold">{t.status}</th>
                <th className="p-3 font-bold text-center">{t.actions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTokens.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-6 text-center text-slate-400 font-medium">
                    {lang === 'en' ? 'No active tokens in queue for this department.' : 'इस विभाग के लिए कतार में कोई सक्रिय टोकन नहीं है।'}
                  </td>
                </tr>
              ) : (
                filteredTokens.map((token) => (
                  <tr key={token.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-3">
                      <span className="font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded border border-blue-100 font-mono text-sm inline-block">
                        {token.tokenNumber}
                      </span>
                    </td>
                    <td className="p-3 text-slate-900 font-bold text-sm">{token.patientName}</td>
                    <td className="p-3 text-slate-600">{token.department}</td>
                    <td className="p-3 text-slate-500 font-bold">{token.doctorName}</td>
                    <td className="p-3 text-slate-400 font-mono">{token.timeGenerated}</td>
                    <td className="p-3">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        token.status === 'Waiting' 
                          ? 'bg-amber-100 text-amber-800' 
                          : token.status === 'In-Consultation' 
                          ? 'bg-blue-100 text-blue-800 animate-pulse' 
                          : token.status === 'Completed' 
                          ? 'bg-emerald-100 text-emerald-800' 
                          : 'bg-rose-100 text-rose-800'
                      }`}>
                        {token.status === 'Waiting' ? t.waiting : token.status === 'In-Consultation' ? t.inConsultation : token.status === 'Completed' ? t.completed : t.missed}
                      </span>
                    </td>
                    <td className="p-3">
                      <div className="flex items-center justify-center space-x-1.5">
                        {token.status === 'Waiting' && (
                          <button
                            onClick={() => onUpdateTokenStatus(token.id, 'In-Consultation')}
                            className="bg-slate-950 hover:bg-slate-900 text-white p-1.5 rounded transition-colors"
                            title="Call Consultation"
                          >
                            <Play className="w-3.5 h-3.5 text-blue-400" />
                          </button>
                        )}
                        {token.status === 'In-Consultation' && (
                          <button
                            onClick={() => onUpdateTokenStatus(token.id, 'Completed')}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white p-1.5 rounded transition-colors"
                            title="Mark Completed"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                        )}
                        {(token.status === 'Waiting' || token.status === 'In-Consultation') && (
                          <button
                            onClick={() => onUpdateTokenStatus(token.id, 'Missed')}
                            className="bg-rose-100 hover:bg-rose-200 text-rose-800 p-1.5 rounded transition-colors"
                            title="Mark Missed"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* OPD Token Generation form block modal */}
      {showGenTokenForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in-50 zoom-in-95 duration-200">
            <div className="p-5 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-base flex items-center">
                <Ticket className="w-5 h-5 text-blue-600 mr-2" />
                {t.generateToken}
              </h3>
              <button onClick={() => setShowGenTokenForm(false)} className="p-1 rounded-full hover:bg-slate-200 text-slate-400 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleGenerateTokenSubmit} className="p-6 space-y-4 text-xs font-semibold">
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

              <div>
                <label className="block text-slate-500 mb-1">OPD Department *</label>
                <select
                  value={selectedDept}
                  onChange={(e) => setSelectedDept(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none"
                >
                  <option value="General Medicine">General Medicine</option>
                  <option value="Obstetrics & Gynecology">Obstetrics & Gynecology</option>
                  <option value="Pediatrics">Pediatrics</option>
                  <option value="Dental">Dental</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-500 mb-1">Assigned Consulting Doctor *</label>
                <select
                  value={selectedDoc}
                  onChange={(e) => setSelectedDoc(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none"
                >
                  <option value="Dr. Alok Nath">Dr. Alok Nath (M.O.)</option>
                  <option value="Dr. Priya Sharma">Dr. Priya Sharma</option>
                </select>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end space-x-3 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setShowGenTokenForm(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2.5 rounded-lg"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg"
                >
                  Generate Token
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
