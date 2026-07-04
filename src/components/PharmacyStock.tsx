import React, { useState } from 'react';
import { 
  Plus, 
  AlertTriangle, 
  Calendar, 
  Minus, 
  Layers, 
  ChevronDown, 
  Search,
  ShoppingCart,
  CheckCircle,
  TrendingDown,
  Clock,
  X
} from 'lucide-react';
import { Medicine, MedicineBatch } from '../types';
import { translations, Language } from '../locales/translations';

interface PharmacyStockProps {
  lang: Language;
  medicines: Medicine[];
  onAddMedicine: (med: Medicine) => void;
  onDispenseMedicine: (medicineId: string, quantity: number) => boolean;
}

export const PharmacyStock: React.FC<PharmacyStockProps> = ({
  lang,
  medicines,
  onAddMedicine,
  onDispenseMedicine,
}) => {
  const t = translations[lang];

  // UI States
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [expandedMedId, setExpandedMedId] = useState<string | null>(null);

  // Dispenser state
  const [dispenseMedId, setDispenseMedId] = useState('');
  const [dispenseQty, setDispenseQty] = useState<number | ''>('');
  const [dispenseSuccess, setDispenseSuccess] = useState<string | null>(null);
  const [dispenseError, setDispenseError] = useState<string | null>(null);

  // Form states
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState('Analgesics & Antipyretics');
  const [newUnit, setNewUnit] = useState('Tablets');
  const [newReorder, setNewReorder] = useState<number | ''>('');
  const [newBatchNo, setNewBatchNo] = useState('');
  const [newBatchQty, setNewBatchQty] = useState<number | ''>('');
  const [newBatchExpiry, setNewBatchExpiry] = useState('');

  const handleAddMedicineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newReorder || !newBatchNo || !newBatchQty || !newBatchExpiry) return;

    const batches: MedicineBatch[] = [{
      batchNumber: newBatchNo,
      expiryDate: newBatchExpiry,
      quantity: Number(newBatchQty)
    }];

    const newMed: Medicine = {
      id: `M${Math.floor(100 + Math.random() * 900)}`,
      name: newName,
      category: newCategory,
      stock: Number(newBatchQty),
      unit: newUnit,
      reorderLevel: Number(newReorder),
      batches
    };

    onAddMedicine(newMed);
    setShowAddForm(false);

    // Reset Form
    setNewName('');
    setNewReorder('');
    setNewBatchNo('');
    setNewBatchQty('');
    setNewBatchExpiry('');
  };

  const handleDispenseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dispenseMedId || !dispenseQty) return;

    const success = onDispenseMedicine(dispenseMedId, Number(dispenseQty));
    if (success) {
      const med = medicines.find(m => m.id === dispenseMedId);
      setDispenseSuccess(`Successfully dispensed ${dispenseQty} units of ${med?.name}`);
      setDispenseError(null);
      setDispenseQty('');
      setDispenseMedId('');
      setTimeout(() => setDispenseSuccess(null), 4000);
    } else {
      setDispenseError("Insufficient stock or medicine not found.");
      setDispenseSuccess(null);
      setTimeout(() => setDispenseError(null), 4000);
    }
  };

  const filteredMedicines = medicines.filter(m => 
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div id="pharmacy-stock-view" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{t.pharmacy}</h1>
          <p className="text-sm text-slate-500">
            {lang === 'en' ? 'Track real-time drug stocks, batch expirations and dispense prescriptions.' : 'वास्तविक समय में दवाओं के स्टॉक, बैच की समाप्ति को ट्रैक करें और नुस्खे वितरित करें।'}
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center justify-center space-x-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs py-2.5 px-4 rounded-lg tracking-wide shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>{lang === 'en' ? 'Add New Medicine Stock' : 'नया दवा स्टॉक जोड़ें'}</span>
        </button>
      </div>

      {/* Main split view: dispensing console & listing */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Dispensing prescription console */}
        <div className="bg-slate-950 border border-slate-800 text-slate-200 rounded-xl p-5 h-fit space-y-4 shadow-md">
          <div className="flex items-center space-x-2.5 border-b border-slate-800 pb-3">
            <ShoppingCart className="w-5 h-5 text-teal-400" />
            <h3 className="font-bold text-white text-sm">{lang === 'en' ? 'Prescription Dispenser Console' : 'दवा वितरण कंसोल'}</h3>
          </div>

          <form onSubmit={handleDispenseSubmit} className="space-y-3.5 text-xs font-semibold">
            <div>
              <label className="block text-slate-400 mb-1">{lang === 'en' ? 'Select Drug to Dispense' : 'वितरित करने के लिए दवा चुनें'}</label>
              <select
                required
                value={dispenseMedId}
                onChange={(e) => setDispenseMedId(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-teal-500"
              >
                <option value="">-- Choose Stock --</option>
                {medicines.map(m => (
                  <option key={m.id} value={m.id}>
                    {m.name} ({m.stock} {m.unit} in stock)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-slate-400 mb-1">{lang === 'en' ? 'Dispensing Quantity' : 'वितरण मात्रा'}</label>
              <input
                type="number"
                required
                min={1}
                placeholder="E.g. 10"
                value={dispenseQty}
                onChange={(e) => setDispenseQty(e.target.value !== '' ? Number(e.target.value) : '')}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none font-mono"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-teal-600 hover:bg-teal-700 text-slate-950 font-bold py-2.5 rounded-lg transition-colors cursor-pointer text-center"
            >
              {t.dispense}
            </button>
          </form>

          {dispenseSuccess && (
            <div className="bg-emerald-950/50 border border-emerald-900/60 p-3 rounded-lg flex items-start space-x-2 text-xs text-emerald-300">
              <CheckCircle className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400 animate-bounce" />
              <span>{dispenseSuccess}</span>
            </div>
          )}

          {dispenseError && (
            <div className="bg-rose-950/50 border border-rose-900/60 p-3 rounded-lg flex items-start space-x-2 text-xs text-rose-300">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400 animate-pulse" />
              <span>{dispenseError}</span>
            </div>
          )}

          <div className="p-3 bg-slate-900/60 border border-slate-850 rounded-lg text-[10px] text-slate-400 leading-relaxed font-mono">
            * {lang === 'en' ? 'Automated Prescription Loop: Dispensing directly decrements medicine batch stocks from oldest batch (FIFO) to ensure precise inventory and compliance.' : 'ऑटोमेटेड प्रेस्क्रिप्शन लूप: दवा वितरित करने पर सबसे पुराने बैच (FIFO) से स्टॉक स्वतः ही घट जाता है जिससे सटीक इन्वेंटरी बनी रहे।'}
          </div>
        </div>

        {/* Medicines Stock Listing */}
        <div className="lg:col-span-2 bg-white border border-slate-200/80 rounded-xl p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div className="relative flex-grow max-w-sm">
              <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400" />
              <input
                type="text"
                placeholder={lang === 'en' ? 'Search medicines by name/category...' : 'दवा खोजें...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-lg pl-8 pr-4 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-teal-500 placeholder-slate-400 font-semibold"
              />
            </div>
            <span className="text-xs text-slate-400 font-bold font-mono">
              {lang === 'en' ? 'REAL-TIME SHELF COUNTS' : 'रीयल-टाइम गणना'}
            </span>
          </div>

          <div className="space-y-3">
            {filteredMedicines.map((med) => {
              const isLowStock = med.stock <= med.reorderLevel;
              const isExpanded = expandedMedId === med.id;

              return (
                <div 
                  key={med.id}
                  className={`border rounded-xl overflow-hidden transition-all duration-200 ${
                    isExpanded ? 'border-teal-500 ring-2 ring-teal-500/5' : 'border-slate-100 bg-slate-50/20'
                  }`}
                >
                  <div 
                    onClick={() => setExpandedMedId(isExpanded ? null : med.id)}
                    className="p-4 flex items-center justify-between cursor-pointer select-none"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-sm text-slate-900">{med.name}</span>
                        {isLowStock && (
                          <span className="inline-flex items-center bg-amber-50 text-amber-700 border border-amber-200 text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
                            <AlertTriangle className="w-2.5 h-2.5 mr-1" /> Low Stock
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-slate-400 font-medium">{med.category}</span>
                    </div>

                    <div className="flex items-center space-x-6 text-right font-semibold">
                      <div>
                        <span className="block text-base font-extrabold font-mono text-slate-950">
                          {med.stock} <span className="text-[10px] text-slate-400 font-normal">{med.unit}</span>
                        </span>
                        <span className="block text-[10px] text-slate-400 font-medium">Reorder: {med.reorderLevel}</span>
                      </div>
                      <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                    </div>
                  </div>

                  {/* Expanded: Batches and Expirations list */}
                  {isExpanded && (
                    <div className="bg-slate-50 border-t border-slate-100 p-4 space-y-2 text-xs">
                      <span className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-2">
                        <Layers className="w-3.5 h-3.5 inline mr-1 text-slate-400" />
                        Shelf Batches & Expiry Dates
                      </span>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {med.batches.map((batch, bIdx) => {
                          const today = new Date("2026-07-04");
                          const exp = new Date(batch.expiryDate);
                          const isExpired = exp <= today;
                          const isNearExpiry = !isExpired && (exp.getTime() - today.getTime()) < (30 * 24 * 60 * 60 * 1000); // 30 days

                          return (
                            <div 
                              key={bIdx} 
                              className={`p-3 rounded-lg border ${
                                isExpired 
                                  ? 'bg-rose-50 border-rose-100 text-rose-950' 
                                  : isNearExpiry 
                                  ? 'bg-amber-50 border-amber-100 text-amber-950' 
                                  : 'bg-white border-slate-100 text-slate-800'
                              } font-semibold`}
                            >
                              <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider mb-1">
                                <span className="font-mono text-slate-400">{t.batch}: {batch.batchNumber}</span>
                                {isExpired && <span className="text-rose-600">Expired</span>}
                                {isNearExpiry && <span className="text-amber-600 animate-pulse">Near Expiry</span>}
                              </div>
                              <span className="block font-extrabold text-sm font-mono mt-1">{batch.quantity} {med.unit}</span>
                              <span className="block text-[10px] text-slate-400 font-medium mt-1 flex items-center">
                                <Calendar className="w-3.5 h-3.5 mr-1 text-slate-400" />
                                Expires: {batch.expiryDate}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* MODAL: Add New Medicine */}
      {showAddForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in-50 zoom-in-95 duration-200">
            <div className="p-5 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-base">{lang === 'en' ? 'Add New Medicine Stock' : 'नया दवा स्टॉक जोड़ें'}</h3>
              <button onClick={() => setShowAddForm(false)} className="p-1 rounded-full hover:bg-slate-200 text-slate-400 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddMedicineSubmit} className="p-6 space-y-4 text-xs font-semibold">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-slate-500 mb-1">{lang === 'en' ? 'Medicine / Item Name' : 'दवा / सामग्री का नाम'} *</label>
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none"
                    placeholder="E.g. Metformin 500mg"
                  />
                </div>
                <div>
                  <label className="block text-slate-500 mb-1">Category *</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs"
                  >
                    <option value="Analgesics & Antipyretics">Analgesics & Antipyretics</option>
                    <option value="Antibiotics">Antibiotics</option>
                    <option value="Electrolytes">Electrolytes</option>
                    <option value="Maternal Health Supplies">Maternal Health Supplies</option>
                    <option value="Vaccines">Vaccines</option>
                    <option value="Antihypertensives">Antihypertensives</option>
                    <option value="Antimalarials">Antimalarials</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-500 mb-1">Unit *</label>
                  <select
                    value={newUnit}
                    onChange={(e) => setNewUnit(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs"
                  >
                    <option value="Tablets">Tablets</option>
                    <option value="Sachets">Sachets</option>
                    <option value="Vials">Vials</option>
                    <option value="Bottles">Bottles</option>
                    <option value="Kits">Kits</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-500 mb-1">Reorder Level *</label>
                  <input
                    type="number"
                    required
                    value={newReorder}
                    onChange={(e) => setNewReorder(e.target.value !== '' ? Number(e.target.value) : '')}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none"
                    placeholder="E.g. 500"
                  />
                </div>
              </div>

              {/* Initial Batch Information */}
              <div className="p-3.5 bg-slate-50 rounded-xl space-y-3">
                <span className="block text-xs font-bold text-slate-600 uppercase tracking-wide">Initial Batch Info</span>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 text-[10px] mb-1">Batch Number *</label>
                    <input
                      type="text"
                      required
                      placeholder="E.g. BAT-901"
                      value={newBatchNo}
                      onChange={(e) => setNewBatchNo(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 text-[10px] mb-1">Quantity *</label>
                    <input
                      type="number"
                      required
                      placeholder="E.g. 1000"
                      value={newBatchQty}
                      onChange={(e) => setNewBatchQty(e.target.value !== '' ? Number(e.target.value) : '')}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs font-mono font-bold"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-slate-400 text-[10px] mb-1">Expiration Date *</label>
                    <input
                      type="date"
                      required
                      value={newBatchExpiry}
                      onChange={(e) => setNewBatchExpiry(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs font-mono font-bold"
                    />
                  </div>
                </div>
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
                  Save Stock Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
