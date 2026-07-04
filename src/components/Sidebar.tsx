import React from 'react';
import { 
  Activity, 
  Users, 
  Ticket, 
  Bed, 
  FolderPlus, 
  Clock, 
  ShieldCheck, 
  Compass, 
  Syringe, 
  Globe2 
} from 'lucide-react';
import { Language, translations } from '../locales/translations';

interface SidebarProps {
  lang: Language;
  onLangChange: (lang: Language) => void;
  activeModule: string;
  onModuleChange: (module: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  lang,
  onLangChange,
  activeModule,
  onModuleChange,
}) => {
  const t = translations[lang];

  const menuItems = [
    { id: 'dashboard', label: t.dashboard, icon: Activity },
    { id: 'patients', label: t.patients, icon: Users },
    { id: 'tokens', label: t.tokens, icon: Ticket },
    { id: 'beds', label: t.beds, icon: Bed },
    { id: 'pharmacy', label: t.pharmacy, icon: FolderPlus },
    { id: 'attendance', label: t.attendance, icon: Clock },
    { id: 'immunization', label: t.immunization, icon: Syringe },
    { id: 'referrals', label: t.referrals, icon: Compass },
    { id: 'claims', label: t.claims, icon: ShieldCheck },
  ];

  return (
    <aside className="w-full lg:w-72 bg-white border-r border-slate-200 text-slate-600 flex flex-col justify-between shrink-0">
      <div className="p-5 space-y-6">
        
        {/* National Health Mission Government Logo header */}
        <div className="flex items-center space-x-3.5 border-b border-slate-150 pb-5">
          <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold font-sans text-lg shadow-sm">
            NHM
          </div>
          <div>
            <span className="text-[10px] font-extrabold tracking-widest text-blue-600 uppercase font-mono block">
              {lang === 'en' ? 'GOVERNMENT OF INDIA' : 'भारत सरकार'}
            </span>
            <span className="text-sm font-black text-slate-800 tracking-tight uppercase leading-none block mt-1.5">
              {lang === 'en' ? 'Primary Health Center' : 'प्राथमिक स्वास्थ्य केंद्र'}
            </span>
          </div>
        </div>

        {/* Navigation items */}
        <nav className="space-y-1">
          <div className="px-4 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
            {lang === 'en' ? 'Main Menu' : 'मुख्य सूची'}
          </div>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeModule === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onModuleChange(item.id)}
                className={`w-full flex items-center space-x-3.5 px-4 py-3 rounded-xl text-xs font-bold tracking-wide transition-all group ${
                  isActive 
                    ? 'bg-blue-50 text-blue-700 font-extrabold shadow-xs' 
                    : 'hover:bg-slate-50 hover:text-slate-900 text-slate-600'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 transition-transform ${isActive ? 'scale-110 text-blue-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Language Switcher and details footer */}
      <div className="p-5 border-t border-slate-150 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono font-bold uppercase text-slate-400 tracking-wider flex items-center">
            <Globe2 className="w-3.5 h-3.5 mr-1.5 text-slate-400" />
            {t.language}
          </span>
          <div className="flex space-x-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
            <button
              onClick={() => onLangChange('en')}
              className={`px-2.5 py-1 rounded-md text-[10px] font-bold transition-all ${
                lang === 'en' ? 'bg-blue-600 text-white font-extrabold shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => onLangChange('hi')}
              className={`px-2.5 py-1 rounded-md text-[10px] font-bold transition-all ${
                lang === 'hi' ? 'bg-blue-600 text-white font-extrabold shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              हिन्दी
            </button>
          </div>
        </div>

        <div className="text-[10px] text-slate-400 leading-relaxed font-mono">
          © {new Date().getFullYear()} {lang === 'en' ? 'MoHFW Central Server v2.4.0' : 'स्वास्थ्य मंत्रालय सर्वर v2.4.0'}
        </div>
      </div>
    </aside>
  );
};
