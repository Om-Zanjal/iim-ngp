import React from 'react';
import { 
  Users, 
  Bed, 
  AlertTriangle, 
  Activity, 
  TrendingUp, 
  ThermometerSnowflake, 
  ShieldAlert, 
  Calendar,
  CheckCircle,
  MapPin
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  BarChart, 
  Bar, 
  Cell, 
  PieChart, 
  Pie, 
  Legend 
} from 'recharts';
import { Patient, TokenItem, Medicine, Bed as BedType, Staff, OutbreakAlert, ColdChainLog } from '../types';
import { translations, Language } from '../locales/translations';

interface DashboardProps {
  lang: Language;
  patients: Patient[];
  tokens: TokenItem[];
  medicines: Medicine[];
  beds: BedType[];
  staff: Staff[];
  outbreaks: OutbreakAlert[];
  coldChain: ColdChainLog[];
  onNavigate: (module: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  lang,
  patients,
  tokens,
  medicines,
  beds,
  staff,
  outbreaks,
  coldChain,
  onNavigate,
}) => {
  const t = translations[lang];

  // Calculated Stats
  const opdTodayCount = tokens.filter(tok => tok.status === 'Completed' || tok.status === 'In-Consultation' || tok.status === 'Waiting').length;
  const occupiedBedsCount = beds.filter(b => b.isOccupied).length;
  const lowStockCount = medicines.filter(m => m.stock <= m.reorderLevel).length;
  const activeOutbreaksCount = outbreaks.filter(o => o.severity === 'Outbreak Alert').length;

  const totalStaff = staff.length;
  const activeStaff = staff.filter(s => {
    const today = "2026-07-04";
    return s.attendance[today]?.status === 'Present';
  }).length;
  const attendanceRate = totalStaff > 0 ? Math.round((activeStaff / totalStaff) * 100) : 0;

  // Recharts: Footfall Trends (Past 7 days simulation)
  const trendData = [
    { name: 'Mon', OPD: 42, IPD: 4 },
    { name: 'Tue', OPD: 58, IPD: 3 },
    { name: 'Wed', OPD: 65, IPD: 5 },
    { name: 'Thu', OPD: 48, IPD: 6 },
    { name: 'Fri', OPD: 72, IPD: 4 },
    { name: 'Sat', OPD: 35, IPD: 2 },
    { name: 'Sun', OPD: 12, IPD: 1 },
  ];

  // Recharts: Department Load (Distribution of patients today)
  const deptData = [
    { name: lang === 'en' ? 'General Med' : 'सामान्य मेडिसिन', value: tokens.filter(t => t.department === 'General Medicine').length + 8 },
    { name: lang === 'en' ? 'Pediatrics' : 'बाल रोग', value: tokens.filter(t => t.department === 'Pediatrics').length + 4 },
    { name: lang === 'en' ? 'OBGYN' : 'स्त्री रोग', value: tokens.filter(t => t.department === 'Obstetrics & Gynecology').length + 6 },
    { name: lang === 'en' ? 'Dental' : 'दंत रोग', value: 3 },
  ];

  const COLORS = ['#1e40af', '#2563eb', '#3b82f6', '#60a5fa'];

  return (
    <div id="dashboard-view" className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{t.dashboard}</h1>
          <p className="text-sm text-slate-500">
            {lang === 'en' ? 'Live public health metrics & operational overview.' : 'लाइव सार्वजनिक स्वास्थ्य मेट्रिक्स और परिचालन अवलोकन।'}
          </p>
        </div>
        <div className="flex items-center space-x-2 text-xs bg-blue-50 text-blue-700 font-mono px-3 py-1.5 rounded-full border border-blue-100 w-fit">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          <span>{lang === 'en' ? 'SYSTEM SYNCED WITH DISTRICT CHAIN' : 'सिस्टम जिला श्रृंखला के साथ सिंक है'}</span>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Stat 1: OPD Today */}
        <div 
          onClick={() => onNavigate('tokens')} 
          className="bg-white border border-slate-200/80 rounded-xl p-5 hover:border-blue-500 hover:shadow-sm cursor-pointer transition-all duration-200 group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-lg bg-blue-50 text-blue-600 group-hover:bg-blue-100 transition-colors">
              <Users className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              +15% {lang === 'en' ? 'vs yesterday' : 'कल से अधिक'}
            </span>
          </div>
          <span className="block text-xs font-medium text-slate-400 uppercase tracking-wider">{t.totalOpd}</span>
          <span className="block text-3xl font-extrabold text-slate-950 mt-1 font-mono">{opdTodayCount}</span>
        </div>

        {/* Stat 2: Bed Occupancy */}
        <div 
          onClick={() => onNavigate('beds')} 
          className="bg-white border border-slate-200/80 rounded-xl p-5 hover:border-indigo-500 hover:shadow-sm cursor-pointer transition-all duration-200 group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-lg bg-indigo-50 text-indigo-600 group-hover:bg-indigo-100 transition-colors">
              <Bed className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
              {beds.length - occupiedBedsCount} {lang === 'en' ? 'Free' : 'खाली'}
            </span>
          </div>
          <span className="block text-xs font-medium text-slate-400 uppercase tracking-wider">{t.activeIpd}</span>
          <span className="block text-3xl font-extrabold text-slate-950 mt-1 font-mono">
            {occupiedBedsCount}<span className="text-sm font-normal text-slate-400">/{beds.length} {lang === 'en' ? 'Beds' : 'बेड'}</span>
          </span>
        </div>

        {/* Stat 3: Pharmacy Low Stock */}
        <div 
          onClick={() => onNavigate('pharmacy')} 
          className="bg-white border border-slate-200/80 rounded-xl p-5 hover:border-amber-500 hover:shadow-sm cursor-pointer transition-all duration-200 group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className={`p-2.5 rounded-lg ${lowStockCount > 0 ? 'bg-amber-50 text-amber-600' : 'bg-slate-50 text-slate-600'} group-hover:bg-amber-100 transition-colors`}>
              <AlertTriangle className="w-5 h-5" />
            </div>
            {lowStockCount > 0 && (
              <span className="text-[11px] font-mono text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                {lang === 'en' ? 'Action Required' : 'कार्रवाई आवश्यक'}
              </span>
            )}
          </div>
          <span className="block text-xs font-medium text-slate-400 uppercase tracking-wider">{t.lowStockDrugs}</span>
          <span className="block text-3xl font-extrabold text-slate-950 mt-1 font-mono">
            {lowStockCount}
          </span>
        </div>

        {/* Stat 4: Disease Outbreak Warnings */}
        <div 
          onClick={() => onNavigate('referrals')} 
          className="bg-white border border-slate-200/80 rounded-xl p-5 hover:border-rose-500 hover:shadow-sm cursor-pointer transition-all duration-200 group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className={`p-2.5 rounded-lg ${activeOutbreaksCount > 0 ? 'bg-rose-50 text-rose-600 animate-pulse' : 'bg-slate-50 text-slate-600'} group-hover:bg-rose-100 transition-colors`}>
              <ShieldAlert className="w-5 h-5" />
            </div>
            {activeOutbreaksCount > 0 && (
              <span className="text-[11px] font-mono text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">
                {lang === 'en' ? 'CRITICAL' : 'गंभीर'}
              </span>
            )}
          </div>
          <span className="block text-xs font-medium text-slate-400 uppercase tracking-wider">{t.criticalOutbreaks}</span>
          <span className="block text-3xl font-extrabold text-slate-950 mt-1 font-mono text-rose-600">
            {activeOutbreaksCount}
          </span>
        </div>
      </div>

      {/* Visual Charts & Outbreak Surveillance Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Footfall Trend Chart */}
        <div className="bg-white border border-slate-200/80 rounded-xl p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-slate-900">{lang === 'en' ? 'Patient Footfall Trends' : 'मरीजों के आगमन की प्रवृत्ति'}</h3>
              <p className="text-xs text-slate-400">{lang === 'en' ? 'OPD vs IPD registrations over past week' : 'पिछले सप्ताह में ओपीडी बनाम आईपीडी पंजीकरण'}</p>
            </div>
            <div className="flex items-center space-x-3 text-xs">
              <span className="flex items-center text-blue-600"><span className="w-2.5 h-2.5 bg-blue-500 rounded-full mr-1.5" />OPD</span>
              <span className="flex items-center text-indigo-600"><span className="w-2.5 h-2.5 bg-indigo-500 rounded-full mr-1.5" />IPD</span>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorOpd" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorIpd" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="OPD" stroke="#2563eb" strokeWidth={2} fillOpacity={1} fill="url(#colorOpd)" />
                <Area type="monotone" dataKey="IPD" stroke="#4f46e5" strokeWidth={2} fillOpacity={1} fill="url(#colorIpd)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department-wise Load Chart */}
        <div className="bg-white border border-slate-200/80 rounded-xl p-5">
          <h3 className="font-semibold text-slate-900 mb-1">{lang === 'en' ? 'Department Load' : 'विभागवार मरीजों का भार'}</h3>
          <p className="text-xs text-slate-400 mb-6">{lang === 'en' ? 'Today\'s consultations distribution' : 'आज की परामर्श सेवा वितरण'}</p>
          <div className="h-56 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptData} layout="vertical" margin={{ top: 0, right: 10, left: 10, bottom: 0 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" stroke="#64748b" fontSize={11} axisLine={false} tickLine={false} width={80} />
                <Tooltip />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                  {deptData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Vaccine Cold Chain + Notifiable Outbreak Monitoring Panel */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Outbreak Surveillance Alerts */}
        <div className="bg-white border border-slate-200/80 rounded-xl p-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
            <div className="flex items-center space-x-2">
              <ShieldAlert className="w-5 h-5 text-rose-600" />
              <h3 className="font-semibold text-slate-900">{t.diseaseAlert}</h3>
            </div>
            <span className="text-[10px] bg-rose-50 text-rose-700 font-mono px-2.5 py-0.5 rounded-full border border-rose-100 font-bold uppercase">
              {lang === 'en' ? 'SURVEILLANCE ON' : 'निगरानी जारी'}
            </span>
          </div>
          
          <div className="space-y-3">
            {outbreaks.map((outbreak) => (
              <div 
                key={outbreak.id} 
                className={`p-3.5 rounded-lg border flex items-center justify-between transition-colors ${
                  outbreak.severity === 'Outbreak Alert' 
                    ? 'bg-rose-50/50 border-rose-100 text-rose-950' 
                    : outbreak.severity === 'Watch' 
                    ? 'bg-amber-50/50 border-amber-100 text-amber-950' 
                    : 'bg-slate-50/60 border-slate-100 text-slate-800'
                }`}
              >
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-sm">{outbreak.disease}</span>
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase ${
                      outbreak.severity === 'Outbreak Alert' 
                        ? 'bg-rose-200 text-rose-800 animate-pulse' 
                        : outbreak.severity === 'Watch' 
                        ? 'bg-amber-200 text-amber-800' 
                        : 'bg-slate-200 text-slate-700'
                    }`}>
                      {outbreak.severity === 'Outbreak Alert' ? t.outbreak : outbreak.severity === 'Watch' ? t.watch : t.normal}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 flex items-center mt-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 mr-1" />
                    {outbreak.villageArea}
                  </p>
                </div>
                <div className="text-right">
                  <span className="block text-lg font-extrabold font-mono">{outbreak.casesCount}</span>
                  <span className="block text-[10px] text-slate-400 font-medium">
                    {lang === 'en' ? `Threshold: ${outbreak.thresholdLevel}` : `सीमा स्तर: ${outbreak.thresholdLevel}`}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cold Chain Vaccine Fridge Log */}
        <div className="bg-white border border-slate-200/80 rounded-xl p-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
            <div className="flex items-center space-x-2">
              <ThermometerSnowflake className="w-5 h-5 text-blue-600 animate-spin" style={{ animationDuration: '6s' }} />
              <h3 className="font-semibold text-slate-900">{t.fridgeTemp}</h3>
            </div>
            <span className="text-[10px] bg-blue-50 text-blue-700 font-mono px-2.5 py-0.5 rounded-full border border-blue-100 font-bold uppercase">
              {lang === 'en' ? 'COLD CHAIN LOCK' : 'कोल्ड चेन लॉक'}
            </span>
          </div>

          <div className="space-y-3">
            {coldChain.map((fridge) => (
              <div 
                key={fridge.id} 
                className="p-3.5 rounded-lg border border-slate-100 bg-slate-50/40 flex items-center justify-between"
              >
                <div>
                  <span className="font-semibold text-sm text-slate-800 block">{fridge.fridgeName}</span>
                  <span className="text-[10px] text-slate-400 font-mono">{lang === 'en' ? 'Ideal Range: 2°C to 8°C' : 'आदर्श सीमा: 2°C से 8°C'}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="text-right">
                    <span className={`text-lg font-bold font-mono ${
                      fridge.status === 'Critical' 
                        ? 'text-rose-600' 
                        : fridge.status === 'Warning' 
                        ? 'text-amber-500' 
                        : 'text-blue-600'
                    }`}>
                      {fridge.temperature}°C
                    </span>
                    <span className="block text-[9px] text-slate-400">{fridge.timestamp}</span>
                  </div>
                  <span className={`w-2.5 h-2.5 rounded-full ${
                    fridge.status === 'Critical' 
                      ? 'bg-rose-500 animate-ping' 
                      : fridge.status === 'Warning' 
                      ? 'bg-amber-500' 
                      : 'bg-blue-500'
                  }`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Extra Multi-Facility and Audit Logs metrics */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 text-slate-100">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start space-x-3.5">
            <div className="p-2.5 bg-amber-500/10 text-amber-400 rounded-lg border border-amber-500/20 mt-0.5">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-white">{t.allFacilities}</h4>
              <p className="text-xs text-slate-400 max-w-lg mt-1">
                {lang === 'en' 
                  ? 'District medical coordinator portal. Real-time indicators of stock, vacancies and disease surveillance aggregated across Patna sub-districts.'
                  : 'जिला चिकित्सा समन्वयक पोर्टल। पटना उप-जिलों में एकत्रित स्टॉक, रिक्तियों और रोग निगरानी के वास्तविक समय के संकेतक।'}
              </p>
            </div>
          </div>
          <button 
            onClick={() => onNavigate('referrals')}
            className="bg-white hover:bg-slate-100 text-slate-950 font-semibold px-4.5 py-2 rounded-lg text-xs tracking-wide transition-colors shrink-0"
          >
            {lang === 'en' ? 'Launch Regional Map' : 'क्षेत्रीय मानचित्र लॉन्च करें'}
          </button>
        </div>
      </div>
    </div>
  );
};
