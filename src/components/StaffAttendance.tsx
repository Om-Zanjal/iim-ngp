import React, { useState } from 'react';
import { 
  Users, 
  Clock, 
  Calendar, 
  CheckCircle, 
  X, 
  LogIn, 
  LogOut, 
  Phone, 
  Mail, 
  Activity,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { Staff } from '../types';
import { translations, Language } from '../locales/translations';

interface StaffAttendanceProps {
  lang: Language;
  staff: Staff[];
  onStaffCheckIn: (staffId: string, checkInTime: string) => void;
  onStaffCheckOut: (staffId: string, checkOutTime: string) => void;
}

export const StaffAttendance: React.FC<StaffAttendanceProps> = ({
  lang,
  staff,
  onStaffCheckIn,
  onStaffCheckOut,
}) => {
  const t = translations[lang];
  const today = "2026-07-04";

  // UI States
  const [selectedStaffId, setSelectedStaffId] = useState('');
  const [consoleMsg, setConsoleMsg] = useState<string | null>(null);

  // Roster day selection
  const [rosterDay, setRosterDay] = useState<string>('Monday');

  // Interactive mock leave requests
  const [leaveRequests, setLeaveRequests] = useState([
    { id: "LR01", staffId: "S003", staffName: "Sister Meena Oonchan", role: "Nurse", dates: "2026-07-10 to 2026-07-12", reason: "Personal family emergency", status: "Pending" },
    { id: "LR02", staffId: "S005", staffName: "Kiran Devi", role: "ANM", dates: "2026-07-15 to 2026-07-15", reason: "Medical dental appointment", status: "Pending" }
  ]);

  const handleCheckInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStaffId) return;

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    onStaffCheckIn(selectedStaffId, time);

    const emp = staff.find(s => s.id === selectedStaffId);
    setConsoleMsg(`Checked in ${emp?.name} at ${time}`);
    setSelectedStaffId('');
    setTimeout(() => setConsoleMsg(null), 3000);
  };

  const handleCheckOutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStaffId) return;

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    onStaffCheckOut(selectedStaffId, time);

    const emp = staff.find(s => s.id === selectedStaffId);
    setConsoleMsg(`Checked out ${emp?.name} at ${time}`);
    setSelectedStaffId('');
    setTimeout(() => setConsoleMsg(null), 3000);
  };

  const handleApproveLeave = (reqId: string, approved: boolean) => {
    setLeaveRequests(leaveRequests.map(lr => {
      if (lr.id === reqId) {
        return { ...lr, status: approved ? 'Approved' : 'Rejected' };
      }
      return lr;
    }));
  };

  // Calculations
  const presentCount = staff.filter(s => s.attendance[today]?.status === 'Present').length;
  const absentCount = staff.filter(s => s.attendance[today]?.status === 'Absent').length;
  const leaveCount = staff.filter(s => s.attendance[today]?.status === 'On Leave').length;

  return (
    <div id="attendance-view" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{t.attendance}</h1>
          <p className="text-sm text-slate-500">
            {lang === 'en' ? 'Track real-time biometric staff rosters, duty allocations and leave records.' : 'वास्तविक समय में बायोमेट्रिक कर्मचारी रोस्टर, कर्तव्य आवंटन और छुट्टी के रिकॉर्ड को ट्रैक करें।'}
          </p>
        </div>
        <div className="flex items-center space-x-2 text-xs font-mono font-bold shrink-0">
          <span className="bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full border border-emerald-100">
            {presentCount} {lang === 'en' ? 'Active Staff' : 'सक्रिय कर्मचारी'}
          </span>
          <span className="bg-slate-100 text-slate-600 px-3 py-1.5 rounded-full">
            {lang === 'en' ? `Attendance Rate: ${Math.round((presentCount / staff.length) * 100)}%` : `उपस्थिति दर: ${Math.round((presentCount / staff.length) * 100)}%`}
          </span>
        </div>
      </div>

      {/* Main split: Daily check-in panel & duty rosters */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-xs font-semibold">
        
        {/* Biometric Simulation check-in box */}
        <div className="bg-slate-950 border border-slate-800 text-slate-200 rounded-xl p-5 h-fit space-y-4 shadow-md">
          <div className="flex items-center space-x-2.5 border-b border-slate-800 pb-3">
            <Clock className="w-5 h-5 text-teal-400" />
            <h3 className="font-bold text-white text-sm">{lang === 'en' ? 'Biometric Check-In/Out Desk' : 'बायोमेट्रिक चेक-इन/आउट डेस्क'}</h3>
          </div>

          <form className="space-y-3.5">
            <div>
              <label className="block text-slate-400 mb-1">{lang === 'en' ? 'Select Employee Profile' : 'कर्मचारी प्रोफाइल चुनें'}</label>
              <select
                required
                value={selectedStaffId}
                onChange={(e) => setSelectedStaffId(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none"
              >
                <option value="">-- Choose Employee --</option>
                {staff.map(s => {
                  const hasCheckedIn = !!s.attendance[today]?.checkIn;
                  const hasCheckedOut = !!s.attendance[today]?.checkOut;
                  return (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.role}) {hasCheckedIn ? (hasCheckedOut ? '• Out' : '• Checked-In') : '• Not Check-In'}
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleCheckInSubmit}
                disabled={!selectedStaffId || !!staff.find(s => s.id === selectedStaffId)?.attendance[today]?.checkIn}
                className="bg-teal-600 hover:bg-teal-700 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-bold py-2.5 rounded-lg flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>{t.checkIn}</span>
              </button>
              <button
                type="button"
                onClick={handleCheckOutSubmit}
                disabled={!selectedStaffId || !staff.find(s => s.id === selectedStaffId)?.attendance[today]?.checkIn || !!staff.find(s => s.id === selectedStaffId)?.attendance[today]?.checkOut}
                className="bg-slate-800 hover:bg-slate-750 disabled:opacity-40 disabled:cursor-not-allowed text-rose-400 font-bold py-2.5 rounded-lg flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>{t.checkOut}</span>
              </button>
            </div>
          </form>

          {consoleMsg && (
            <div className="bg-emerald-950/50 border border-emerald-900/60 p-3 rounded-lg flex items-start space-x-2 text-xs text-emerald-300">
              <CheckCircle className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
              <span>{consoleMsg}</span>
            </div>
          )}

          <div className="p-3 bg-slate-900/60 border border-slate-850 rounded-lg text-[10px] text-slate-400 leading-relaxed font-mono">
            * {lang === 'en' ? 'Biometric Sync: Recording attendance logs GPS tags and matches security parameters with the Patna Rural Health Registry.' : 'बायोमेट्रिक सिंक: उपस्थिति दर्ज करने पर जीपीएस टैग और राष्ट्रीय स्वास्थ्य रजिस्ट्री मिलान होता है।'}
          </div>
        </div>

        {/* Staff active roster and status list */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-slate-200/80 rounded-xl p-5">
            <h3 className="font-semibold text-slate-900 text-sm mb-4">{lang === 'en' ? 'Today\'s Attendance Registry' : 'आज की उपस्थिति पंजिका'}</h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 uppercase tracking-wider font-bold">
                    <th className="p-3">Employee</th>
                    <th className="p-3">Role</th>
                    <th className="p-3">{t.checkIn}</th>
                    <th className="p-3">{t.checkOut}</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-semibold">
                  {staff.map((emp) => {
                    const record = emp.attendance[today];
                    return (
                      <tr key={emp.id} className="hover:bg-slate-50/40 transition-colors">
                        <td className="p-3">
                          <span className="font-bold text-slate-900 block">{emp.name}</span>
                          <span className="text-[10px] text-slate-400 font-mono font-medium block">ID: {emp.id}</span>
                        </td>
                        <td className="p-3 text-slate-600">{emp.role}</td>
                        <td className="p-3 font-mono text-slate-500">{record?.checkIn || '--:--'}</td>
                        <td className="p-3 font-mono text-slate-500">{record?.checkOut || '--:--'}</td>
                        <td className="p-3">
                          <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                            record?.status === 'Present' 
                              ? 'bg-emerald-100 text-emerald-800' 
                              : 'bg-rose-100 text-rose-800'
                          }`}>
                            {record?.status === 'Present' ? (lang === 'en' ? 'Present' : 'उपस्थित') : (lang === 'en' ? 'Absent' : 'अनुपस्थित')}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Duty Roster list and leave approvals */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Weekly duty rosters */}
            <div className="bg-white border border-slate-200/80 rounded-xl p-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
                <h3 className="font-semibold text-slate-900 text-sm">Weekly Roster Shifts</h3>
                <select
                  value={rosterDay}
                  onChange={(e) => setRosterDay(e.target.value)}
                  className="bg-slate-100 border border-slate-200 rounded p-1 text-[11px]"
                >
                  {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(day => (
                    <option key={day} value={day}>{day}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2.5">
                {staff.map(emp => (
                  <div key={emp.id} className="p-2.5 bg-slate-50/50 border border-slate-100 rounded-lg flex justify-between items-center">
                    <div>
                      <span className="font-bold text-slate-800 block text-[11px]">{emp.name}</span>
                      <span className="text-[9px] text-slate-400 uppercase tracking-wide font-bold">{emp.role}</span>
                    </div>
                    <span className="text-[10px] font-mono text-teal-800 bg-teal-50 px-2 py-0.5 rounded border border-teal-100 max-w-[150px] truncate text-right">
                      {emp.roster[rosterDay] || 'Off Duty'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* HR Leave Requests Approval panel */}
            <div className="bg-white border border-slate-200/80 rounded-xl p-5">
              <h3 className="font-semibold text-slate-900 text-sm border-b border-slate-100 pb-3 mb-3">Leave Requests Approval</h3>
              
              <div className="space-y-3">
                {leaveRequests.map(req => (
                  <div key={req.id} className="p-3 border border-slate-100 bg-slate-50/40 rounded-xl space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="font-bold text-slate-850 block">{req.staffName}</span>
                        <span className="text-[9px] text-slate-400 font-bold uppercase">{req.role}</span>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                        req.status === 'Approved' 
                          ? 'bg-emerald-100 text-emerald-800' 
                          : req.status === 'Rejected' 
                          ? 'bg-rose-100 text-rose-800' 
                          : 'bg-amber-100 text-amber-800 animate-pulse'
                      }`}>
                        {req.status}
                      </span>
                    </div>
                    <div className="text-slate-500 font-mono text-[10px] leading-relaxed">
                      <p><b>Dates:</b> {req.dates}</p>
                      <p><b>Reason:</b> "{req.reason}"</p>
                    </div>

                    {req.status === 'Pending' && (
                      <div className="pt-2 flex justify-end space-x-1.5">
                        <button
                          onClick={() => handleApproveLeave(req.id, false)}
                          className="bg-rose-100 hover:bg-rose-200 text-rose-800 font-bold px-2.5 py-1 rounded text-[10px] flex items-center transition-colors cursor-pointer"
                        >
                          <X className="w-3 h-3 mr-1" /> Deny
                        </button>
                        <button
                          onClick={() => handleApproveLeave(req.id, true)}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-2.5 py-1 rounded text-[10px] flex items-center transition-colors cursor-pointer"
                        >
                          <CheckCircle2 className="w-3 h-3 mr-1" /> Approve
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
