import React, { useState } from 'react';
import { 
  Home,
  LayoutGrid, 
  Users, 
  Repeat, 
  Settings, 
  FolderOpen, 
  ChevronDown, 
  ChevronUp, 
  Bell, 
  User, 
  Calendar as CalendarIcon, 
  Search, 
  SlidersHorizontal, 
  Filter, 
  Check, 
  PhoneCall, 
  ArrowUpRight, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  Plus, 
  X, 
  FileText, 
  Download, 
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Layers,
  Phone,
  Globe,
  PieChart,
  ArrowRight,
  ShieldCheck,
  Zap,
  Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Mint360 Brand Logo Component Matching Image 100%
const Mint360Logo = () => (
  <div className="flex items-center gap-2 select-none">
    {/* Yellow/Amber Star Diamond Icon */}
    <div className="relative w-8 h-8 flex items-center justify-center shrink-0">
      <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
        <path d="M12 2L15.5 8.5L22 12L15.5 15.5L12 22L8.5 15.5L2 12L8.5 8.5L12 2Z" fill="#F59E0B" />
        <path d="M12 6L14 10.5L18 12L14 13.5L12 18L10 13.5L6 12L10 10.5L12 6Z" fill="#FBBF24" />
      </svg>
    </div>
    <span className="text-[22px] font-black text-slate-900 tracking-tight leading-none">
      MINT<span className="text-[#D97706] font-bold">360</span>
    </span>
  </div>
);

interface Mint360ViewProps {
  onSwitchWorkspace?: (workspace: string) => void;
}

export function Mint360View({ onSwitchWorkspace }: Mint360ViewProps) {
  // Navigation State matching Image Side Navigation
  const [activeNav, setActiveNav] = useState<'dashboard' | 'leads' | 'followups' | 'settings' | 'lead-listing' | 'open-leads'>('dashboard');
  const [isSettingsOpen, setIsSettingsOpen] = useState(true);
  const [isPlatformDropdownOpen, setIsPlatformDropdownOpen] = useState(false);

  // Filters State matching Socionix Design System
  const [filters, setFilters] = useState<{
    category: string[];
    zone: string[];
    region: string[];
    dealer: string[];
    source: string[];
  }>({
    category: [],
    zone: [],
    region: [],
    dealer: [],
    source: []
  });

  const filterOptions = {
    category: ['Dealership', 'Pre-Owned', 'Service Center', 'Corporate'],
    zone: ['NORTH', 'SOUTH', 'EAST', 'WEST'],
    region: ['DELHI NCR', 'MAHARASHTRA', 'KARNATAKA', 'WEST BENGAL'],
    dealer: ['JSB Bajaj', 'Sai Service', 'Triumph Imphal', 'Malpani Bajaj'],
    source: ['Hyperlocal', 'Facebook', 'Website', 'Online Booking']
  };

  const filterLabels = {
    category: 'Categories',
    zone: 'Zone',
    region: 'Regions',
    dealer: 'Dealers',
    source: 'Sources'
  };

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  // Interactive States
  const [dateRange, setDateRange] = useState('31 Aug 2026 - 29 Sep 2026');
  const [showMoreSources, setShowMoreSources] = useState(false);
  const [showDateModal, setShowDateModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [tableSearch, setTableSearch] = useState('');

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const activeFilterCount = Object.values(filters).reduce((acc, curr) => acc + curr.length, 0);

  // Mock Platforms for Switcher
  const platforms = [
    { id: 'mint-360', name: 'Mint360' },
    { id: 'socionix', name: 'Socionix' },
    { id: 'geo-biz', name: 'GeoBiz' },
    { id: 'trend-vizor', name: 'TrendVizor' },
    { id: 'bam', name: 'BAM' }
  ];

  // Lead Directory Data
  const leadData = [
    { id: 'L-1092', name: 'Rahul Sharma', phone: '+91 98765 43210', source: 'Hyperlocal', type: 'Shop pre owned', status: 'Closed', assignedTo: 'Amit Kumar', date: '28 Sep 2026' },
    { id: 'L-1093', name: 'Priya Verma', phone: '+91 98123 56789', source: 'Facebook', type: 'Service', status: 'New', assignedTo: 'Sneha Patel', date: '28 Sep 2026' },
    { id: 'L-1094', name: 'Vikram Malhotra', phone: '+91 99887 76655', source: 'Website', type: 'Finance', status: 'Open', assignedTo: 'Amit Kumar', date: '27 Sep 2026' },
    { id: 'L-1095', name: 'Ananya Gupta', phone: '+91 97654 32109', source: 'Online Booking', type: 'Sell pre owned', status: 'Qualified', assignedTo: 'Rohan Singh', date: '27 Sep 2026' },
    { id: 'L-1096', name: 'Karan Mehra', phone: '+91 95432 10987', source: 'Hyperlocal', type: 'Shop pre owned', status: 'Lost', assignedTo: 'Sneha Patel', date: '26 Sep 2026' },
  ];

  const filteredLeads = leadData.filter(l => 
    l.name.toLowerCase().includes(tableSearch.toLowerCase()) || 
    l.id.toLowerCase().includes(tableSearch.toLowerCase()) ||
    l.phone.includes(tableSearch)
  );

  return (
    <div className="flex-1 flex min-w-0 bg-[#F8FAFC] font-sans h-screen overflow-hidden text-slate-800 select-none relative">
      
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4.5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700 text-[13px] font-bold"
          >
            <CheckCircle2 size={16} className="text-emerald-400" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>




      {/* ========================================================================= */}
      {/* RIGHT MAIN CONTENT AREA                                                   */}
      {/* ========================================================================= */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        
        {/* TOP HEADER TOOLBAR */}
        <header className="h-[64px] bg-white border-b border-slate-200/80 px-8 flex items-center justify-end gap-5 shrink-0 z-10">
          <button 
            onClick={() => showToast('No new notifications')} 
            className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer relative"
          >
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-amber-500 rounded-full" />
          </button>
          <button 
            onClick={() => showToast('User profile settings')}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <User size={19} />
          </button>
        </header>

        {/* MAIN BODY AREA */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-8">
          
          {activeNav === 'dashboard' ? (
            /* ========================================================================= */
            /* REDESIGNED SOCIONIX-THEMED PERFORMANCE DASHBOARD                          */
            /* ========================================================================= */
            <div className="max-w-[1440px] mx-auto w-full flex flex-col gap-6 pb-16 animate-fade-in">
              
              {/* 1. HEADER BAR (SOCIONIX BRANDED TOOLBAR) */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#FF5A1F] to-amber-500 flex items-center justify-center text-white shadow-md shadow-orange-500/15">
                    <Zap size={22} className="animate-pulse" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h1 className="text-[22px] font-black text-slate-900 leading-tight tracking-tight">Mint360 Performance Dashboard</h1>
                      <span className="bg-orange-50 text-[#FF5A1F] border border-orange-200 text-[10.5px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                        Live Analytics
                      </span>
                    </div>
                    <p className="text-[12px] text-slate-500 font-semibold mt-0.5">Real-time dealership lead pipeline, acquisition channels, and conversion analytics.</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setShowDateModal(true)}
                    className="flex h-[40px] items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 text-[12.5px] font-bold text-slate-700 hover:border-slate-300 transition-all shadow-2xs cursor-pointer"
                  >
                    <CalendarIcon size={14} className="text-slate-400" />
                    <span>{dateRange}</span>
                    <ChevronDown size={14} className="text-slate-400 ml-1" />
                  </button>

                  <button
                    onClick={() => showToast('Exporting complete Mint360 Performance Report (CSV)...')}
                    className="flex h-[40px] items-center gap-2 rounded-xl bg-[#FF5A1F] px-4 text-[13px] font-extrabold text-white hover:brightness-110 active:scale-95 transition-all shadow-md shadow-orange-500/20 cursor-pointer uppercase tracking-wider"
                  >
                    <Download size={15} />
                    <span>Export Report</span>
                  </button>
                </div>
              </div>

              {/* 2. SOCIONIX 5-FILTER OUTER CARD BAR */}
              <div className="bg-white border border-slate-200/90 rounded-[22px] p-3 px-4 shadow-2xs">
                <div className="flex flex-wrap items-center gap-3">
                  {Object.keys(filterOptions).map((key) => {
                    const filterKey = key as keyof typeof filterOptions;
                    const label = filterLabels[filterKey] || key;
                    const selectedArr = filters[filterKey] || [];
                    const selectedCount = selectedArr.length;
                    const isDropdownOpen = openDropdown === filterKey;

                    return (
                      <div key={filterKey} className={`relative flex-1 min-w-[130px] ${isDropdownOpen ? 'z-50' : 'z-10'}`}>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenDropdown(isDropdownOpen ? null : filterKey);
                          }}
                          className={`w-full flex h-[40px] items-center justify-between gap-2 px-3.5 rounded-xl border socionix-filter-font transition-all cursor-pointer select-none ${
                            selectedCount > 0 
                              ? 'bg-orange-50/90 border-orange-300 text-[#FF5A1F] shadow-2xs' 
                              : 'bg-white border-slate-200/80 text-slate-800 hover:bg-slate-50/80 hover:border-slate-300'
                          }`}
                        >
                          <span className="truncate font-bold socionix-filter-font">{label}</span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {selectedCount > 0 && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-[#FF5A1F] text-white">
                                {selectedCount}
                              </span>
                            )}
                            <ChevronDown size={14} className={`text-slate-400 shrink-0 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180 text-[#FF5A1F]' : ''}`} />
                          </div>
                        </button>

                        {/* Dropdown Menu */}
                        {isDropdownOpen && (
                          <>
                            <div className="fixed inset-0 z-40" onClick={() => setOpenDropdown(null)} />
                            <div className="absolute left-0 top-full mt-2 bg-white border border-slate-200 shadow-2xl rounded-2xl p-2.5 z-50 w-64 max-h-64 overflow-y-auto custom-scrollbar animate-scale-in">
                              <div className="px-2 py-1.5 border-b border-slate-100 mb-1 flex items-center justify-between">
                                <span className="text-[11px] font-black uppercase text-slate-400">Select {label}</span>
                                {selectedCount > 0 && (
                                  <button
                                    type="button"
                                    onClick={() => setFilters(prev => ({ ...prev, [filterKey]: [] }))}
                                    className="text-[11px] font-black text-rose-600 hover:underline cursor-pointer"
                                  >
                                    Clear
                                  </button>
                                )}
                              </div>

                              {filterOptions[filterKey].map(opt => {
                                const isChecked = selectedArr.includes(opt);
                                return (
                                  <label
                                    key={opt}
                                    className={`w-full text-left px-3 py-2 text-[12px] font-bold rounded-xl transition-all flex items-center justify-between cursor-pointer select-none ${
                                      isChecked ? 'bg-orange-50 text-[#FF5A1F] font-extrabold' : 'text-slate-700 hover:bg-slate-50'
                                    }`}
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    <span className="truncate pr-2">{opt}</span>
                                    <input
                                      type="checkbox"
                                      checked={isChecked}
                                      onChange={() => {
                                        setFilters(prev => {
                                          const current = prev[filterKey] || [];
                                          const updated = current.includes(opt)
                                            ? current.filter(item => item !== opt)
                                            : [...current, opt];
                                          return { ...prev, [filterKey]: updated };
                                        });
                                      }}
                                      className="w-4 h-4 rounded border-slate-300 text-[#FF5A1F] focus:ring-[#FF5A1F] cursor-pointer"
                                    />
                                  </label>
                                );
                              })}
                            </div>
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 3. HERO KPI SUMMARY STRIP */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                
                {/* Hero 1: Total Leads */}
                <div className="bg-white border border-slate-200/90 rounded-[22px] p-5 shadow-2xs flex flex-col justify-between hover:shadow-md transition-all group">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-bold text-slate-500 uppercase tracking-wider">Total Leads</span>
                    <div className="w-9 h-9 rounded-xl bg-orange-50 text-[#FF5A1F] flex items-center justify-center border border-orange-100 group-hover:scale-110 transition-transform">
                      <Users size={18} />
                    </div>
                  </div>
                  <div className="my-3">
                    <div className="flex items-baseline gap-2">
                      <span className="text-[34px] font-black text-slate-900 leading-none tracking-tight">2,778</span>
                      <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        +14.2%
                      </span>
                    </div>
                    <div className="text-[12px] font-semibold text-slate-500 mt-2 flex items-center gap-3">
                      <span>Web: <strong className="text-slate-800">1,504</strong> (54%)</span>
                      <span>•</span>
                      <span>Call: <strong className="text-slate-800">1,274</strong> (46%)</span>
                    </div>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden flex">
                    <div className="h-full bg-[#FF5A1F]" style={{ width: '54.1%' }} title="Web: 1,504" />
                    <div className="h-full bg-sky-500" style={{ width: '45.9%' }} title="Call: 1,274" />
                  </div>
                </div>

                {/* Hero 2: Follow Ups Due */}
                <div className="bg-white border border-slate-200/90 rounded-[22px] p-5 shadow-2xs flex flex-col justify-between hover:shadow-md transition-all group">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-bold text-slate-500 uppercase tracking-wider">Follow Ups</span>
                    <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-100 group-hover:scale-110 transition-transform">
                      <Clock size={18} />
                    </div>
                  </div>
                  <div className="my-3">
                    <div className="flex items-baseline gap-2">
                      <span className="text-[34px] font-black text-slate-900 leading-none tracking-tight">2</span>
                      <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                        Action Needed
                      </span>
                    </div>
                    <div className="text-[12px] font-semibold text-slate-500 mt-2">
                      <span>Followup Due Today: <strong className="text-slate-800">2</strong> • Pending: <strong className="text-slate-800">0</strong></span>
                    </div>
                  </div>
                  <button
                    onClick={() => showToast('Opening today follow-ups queue...')}
                    className="w-full py-1.5 rounded-lg bg-amber-50 text-amber-700 text-[11.5px] font-extrabold hover:bg-amber-100 transition-colors text-center cursor-pointer"
                  >
                    View 2 Actionable Followups
                  </button>
                </div>

                {/* Hero 3: Closed & Qualified */}
                <div className="bg-white border border-slate-200/90 rounded-[22px] p-5 shadow-2xs flex flex-col justify-between hover:shadow-md transition-all group">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-bold text-slate-500 uppercase tracking-wider">Qualified & Closed</span>
                    <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 group-hover:scale-110 transition-transform">
                      <ShieldCheck size={18} />
                    </div>
                  </div>
                  <div className="my-3">
                    <div className="flex items-baseline gap-2">
                      <span className="text-[34px] font-black text-slate-900 leading-none tracking-tight">2,579</span>
                      <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        92.8% Conversion
                      </span>
                    </div>
                    <div className="text-[12px] font-semibold text-slate-500 mt-2">
                      <span>Assigned: <strong className="text-slate-800">2,435</strong> • Lost: <strong className="text-slate-800">140</strong></span>
                    </div>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: '92.8%' }} />
                  </div>
                </div>

                {/* Hero 4: Call Center Analytics */}
                <div className="bg-white border border-slate-200/90 rounded-[22px] p-5 shadow-2xs flex flex-col justify-between hover:shadow-md transition-all group">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-bold text-slate-500 uppercase tracking-wider">Call Response Rate</span>
                    <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100 group-hover:scale-110 transition-transform">
                      <PhoneCall size={18} />
                    </div>
                  </div>
                  <div className="my-3">
                    <div className="flex items-baseline gap-2">
                      <span className="text-[34px] font-black text-slate-900 leading-none tracking-tight">875</span>
                      <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                        68.9% Answered
                      </span>
                    </div>
                    <div className="text-[12px] font-semibold text-slate-500 mt-2">
                      <span>Missed Calls: <strong className="text-rose-600 font-bold">395</strong> • IVR Drop: <strong className="text-slate-800">2</strong></span>
                    </div>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden flex">
                    <div className="h-full bg-blue-500" style={{ width: '68.9%' }} title="Answered: 875" />
                    <div className="h-full bg-rose-400" style={{ width: '31.1%' }} title="Missed: 395" />
                  </div>
                </div>

              </div>

              {/* 4. SECTION 1: LEAD OVERVIEW & LEAD TYPE BREAKDOWN */}
              <div className="bg-[#F8FAFC] border border-slate-200/80 rounded-[26px] p-6 shadow-2xs flex flex-col gap-5">
                <div className="flex items-center justify-between border-b border-slate-200/80 pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <Layers className="w-5 h-5 text-[#FF5A1F]" />
                    <h2 className="text-[17px] font-black text-slate-900 tracking-tight">Lead Overview & Requirement Type</h2>
                  </div>
                  <span className="text-[12px] font-bold text-slate-500">Breakdown across customer inquiry categories</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                  
                  {/* Lead Overview Card */}
                  <div className="bg-white border border-slate-200/90 rounded-[22px] p-5 shadow-2xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-[15px] font-extrabold text-slate-900">Lead Overview</h3>
                        <span className="bg-slate-100 text-slate-700 text-[11px] font-black px-2.5 py-0.5 rounded-full">
                          2,778 Total
                        </span>
                      </div>

                      <div className="flex flex-col gap-4 text-[13px]">
                        <div>
                          <div className="flex items-center justify-between mb-1.5 font-bold">
                            <span className="text-slate-700">Total Leads</span>
                            <span className="text-[#FF5A1F] font-black text-[15px]">2,778</span>
                          </div>
                          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-[#FF5A1F]" style={{ width: '100%' }} />
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-1.5 font-bold">
                            <span className="text-slate-700">Web Inquiries</span>
                            <span className="text-blue-600 font-black text-[15px]">1,504</span>
                          </div>
                          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-500" style={{ width: '54.1%' }} />
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-1.5 font-bold">
                            <span className="text-slate-700">Call Inquiries</span>
                            <span className="text-sky-600 font-black text-[15px]">1,274</span>
                          </div>
                          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-sky-500" style={{ width: '45.9%' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Followups Card */}
                  <div className="bg-white border border-slate-200/90 rounded-[22px] p-5 shadow-2xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-[15px] font-extrabold text-slate-900">Follow Ups Summary</h3>
                        <span className="bg-amber-50 text-amber-700 border border-amber-200 text-[11px] font-black px-2.5 py-0.5 rounded-full">
                          2 Actionable
                        </span>
                      </div>

                      <div className="flex flex-col gap-4 text-[13px]">
                        <div className="p-3.5 bg-amber-50/60 border border-amber-200/80 rounded-xl flex items-center justify-between">
                          <div>
                            <span className="text-[12px] font-bold text-slate-500 block">Followup Due</span>
                            <span className="text-[24px] font-black text-amber-700 leading-none">2</span>
                          </div>
                          <Clock className="w-8 h-8 text-amber-500 opacity-80" />
                        </div>

                        <div className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-xl flex items-center justify-between">
                          <div>
                            <span className="text-[12px] font-bold text-slate-500 block">Followup Today</span>
                            <span className="text-[24px] font-black text-slate-700 leading-none">0</span>
                          </div>
                          <CheckCircle2 className="w-8 h-8 text-slate-400 opacity-60" />
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => showToast('Opening followups scheduler modal...')}
                      className="mt-4 w-full py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 text-[12px] font-extrabold hover:bg-slate-50 transition-all cursor-pointer text-center uppercase tracking-wider shadow-2xs"
                    >
                      Manage Action Items
                    </button>
                  </div>

                  {/* Lead Type Card */}
                  <div className="bg-white border border-slate-200/90 rounded-[22px] p-5 shadow-2xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-[15px] font-extrabold text-slate-900">Lead Type Distribution</h3>
                        <span className="bg-slate-100 text-slate-700 text-[11px] font-black px-2.5 py-0.5 rounded-full">
                          4 Categories
                        </span>
                      </div>

                      <div className="flex flex-col gap-3.5 text-[12.5px]">
                        <div>
                          <div className="flex items-center justify-between mb-1 font-bold">
                            <span className="text-slate-700">Shop pre owned</span>
                            <span className="text-[#FF5A1F] font-black">1,660 <span className="text-[11px] text-slate-400 font-semibold">(59.7%)</span></span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-[#FF5A1F]" style={{ width: '59.7%' }} />
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-1 font-bold">
                            <span className="text-slate-700">Sell pre owned</span>
                            <span className="text-blue-600 font-black">391 <span className="text-[11px] text-slate-400 font-semibold">(14.1%)</span></span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-500" style={{ width: '14.1%' }} />
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-1 font-bold">
                            <span className="text-slate-700">Finance</span>
                            <span className="text-indigo-600 font-black">373 <span className="text-[11px] text-slate-400 font-semibold">(13.4%)</span></span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-500" style={{ width: '13.4%' }} />
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-1 font-bold">
                            <span className="text-slate-700">Service</span>
                            <span className="text-emerald-600 font-black">352 <span className="text-[11px] text-slate-400 font-semibold">(12.7%)</span></span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500" style={{ width: '12.7%' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* 5. SECTION 2: DISTRIBUTION BY SOURCES */}
              <div className="bg-[#F1F5F9]/60 border border-slate-200/80 rounded-[26px] p-6 shadow-2xs flex flex-col gap-5">
                <div className="flex items-center justify-between border-b border-slate-200/80 pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <Globe className="w-5 h-5 text-[#FF5A1F]" />
                    <h2 className="text-[17px] font-black text-slate-900 tracking-tight">Distribution By Sources</h2>
                  </div>
                  <span className="bg-orange-50 text-[#FF5A1F] border border-orange-200 text-[11px] font-extrabold px-3 py-0.5 rounded-full">
                    All 10 Acquisition Channels
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  
                  {/* Card 1: Hyperlocal */}
                  <div className="bg-white border border-slate-200/90 rounded-[22px] p-5 shadow-2xs flex flex-col justify-between h-[240px]">
                    <div>
                      <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
                        <span className="text-[13.5px] font-extrabold text-slate-900">Hyperlocal Channels</span>
                        <span className="text-[12px] font-black text-[#FF5A1F]">1,773</span>
                      </div>
                      <div className="flex flex-col gap-2 text-[12.5px] max-h-[140px] overflow-y-auto custom-scrollbar pr-1">
                        <div className="flex items-center justify-between py-1 border-b border-slate-100/60">
                          <span className="text-slate-600 font-semibold">Hyperlocal</span>
                          <span className="text-[#FF5A1F] font-black">1,773</span>
                        </div>
                        <div className="flex items-center justify-between py-1 border-b border-slate-100/60">
                          <span className="text-slate-600 font-semibold">Uncategorized</span>
                          <span className="text-slate-800 font-bold">1,632</span>
                        </div>
                        <div className="flex items-center justify-between py-1 border-b border-slate-100/60">
                          <span className="text-slate-600 font-semibold">Sell Pre Owned Car</span>
                          <span className="text-slate-800 font-bold">20</span>
                        </div>
                        <div className="flex items-center justify-between py-1 border-b border-slate-100/60">
                          <span className="text-slate-600 font-semibold">Value Appraisal</span>
                          <span className="text-slate-800 font-bold">17</span>
                        </div>
                        <div className="flex items-center justify-between py-1">
                          <span className="text-slate-600 font-semibold">Call Enquiry</span>
                          <span className="text-slate-800 font-bold">8</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card 2: Facebook */}
                  <div className="bg-white border border-slate-200/90 rounded-[22px] p-5 shadow-2xs flex flex-col justify-between h-[240px]">
                    <div>
                      <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
                        <span className="text-[13.5px] font-extrabold text-slate-900">Social Acquisition</span>
                        <span className="text-[12px] font-black text-blue-600">337</span>
                      </div>
                      <div className="flex flex-col gap-2 text-[12.5px]">
                        <div className="flex items-center justify-between py-1.5 border-b border-slate-100/60">
                          <span className="text-slate-600 font-semibold">Facebook</span>
                          <span className="text-blue-600 font-black">337</span>
                        </div>
                        <div className="flex items-center justify-between py-1.5">
                          <span className="text-slate-600 font-semibold">Facebook Leadgen</span>
                          <span className="text-slate-800 font-bold">337</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card 3: Online Booking */}
                  <div className="bg-white border border-slate-200/90 rounded-[22px] p-5 shadow-2xs flex flex-col justify-between h-[240px]">
                    <div>
                      <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
                        <span className="text-[13.5px] font-extrabold text-slate-900">Digital Booking</span>
                        <span className="text-[12px] font-black text-emerald-600">1</span>
                      </div>
                      <div className="flex flex-col gap-2 text-[12.5px]">
                        <div className="flex items-center justify-between py-1.5 border-b border-slate-100/60">
                          <span className="text-slate-600 font-semibold">Online Booking</span>
                          <span className="text-emerald-600 font-black">1</span>
                        </div>
                        <div className="flex items-center justify-between py-1.5">
                          <span className="text-slate-600 font-semibold">Aggregators</span>
                          <span className="text-slate-800 font-bold">1</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card 4: Website Direct */}
                  <div className="bg-white border border-slate-200/90 rounded-[22px] p-5 shadow-2xs flex flex-col justify-between h-[240px]">
                    <div>
                      <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
                        <span className="text-[13.5px] font-extrabold text-slate-900">Direct Web & Portal</span>
                        <span className="text-[12px] font-black text-indigo-600">336</span>
                      </div>
                      <div className="flex flex-col gap-2 text-[12.5px]">
                        <div className="flex items-center justify-between py-1.5 border-b border-slate-100/60">
                          <span className="text-slate-600 font-semibold">Website</span>
                          <span className="text-indigo-600 font-black">336</span>
                        </div>
                        <div className="flex items-center justify-between py-1.5">
                          <span className="text-slate-600 font-semibold">Enquire Now</span>
                          <span className="text-slate-800 font-bold">336</span>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>

                <div className="flex justify-center pt-1">
                  <button
                    onClick={() => {
                      setShowMoreSources(!showMoreSources);
                      showToast(showMoreSources ? 'Collapsed sources view' : 'Expanded all acquisition channels');
                    }}
                    className="text-[#FF5A1F] font-black text-[13px] hover:underline cursor-pointer flex items-center gap-1 uppercase tracking-wider"
                  >
                    <span>{showMoreSources ? 'View Less Channels' : 'View More Channels'}</span>
                    <ChevronDown size={14} className={`transition-transform duration-200 ${showMoreSources ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              </div>

              {/* 6. SECTION 3: STAGES, LEAD AGE & CALL STATUS */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                
                {/* Panel 1: Distribution By Stages */}
                <div className="bg-white border border-slate-200/90 rounded-[24px] p-5 shadow-2xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
                      <h3 className="text-[16px] font-black text-slate-900">Distribution By Stages</h3>
                      <span className="bg-blue-50 text-blue-700 text-[11px] font-black px-2.5 py-0.5 rounded-full">
                        7 Pipeline Stages
                      </span>
                    </div>

                    <div className="flex flex-col gap-2.5 text-[13px]">
                      <div className="flex items-center justify-between py-1.5 border-b border-slate-100/80">
                        <span className="text-slate-600 font-bold">Closed</span>
                        <span className="text-[#FF5A1F] font-black text-[15px]">2,579</span>
                      </div>
                      <div className="flex items-center justify-between py-1.5 border-b border-slate-100/80">
                        <span className="text-slate-600 font-semibold">Qualified & Assigned</span>
                        <span className="text-slate-800 font-bold">2,435</span>
                      </div>
                      <div className="flex items-center justify-between py-1.5 border-b border-slate-100/80">
                        <span className="text-slate-600 font-semibold">New</span>
                        <span className="text-blue-600 font-bold">199</span>
                      </div>
                      <div className="flex items-center justify-between py-1.5 border-b border-slate-100/80">
                        <span className="text-slate-600 font-semibold">Open</span>
                        <span className="text-slate-800 font-bold">199</span>
                      </div>
                      <div className="flex items-center justify-between py-1.5 border-b border-slate-100/80">
                        <span className="text-slate-600 font-semibold">Lost</span>
                        <span className="text-rose-600 font-bold">140</span>
                      </div>
                      <div className="flex items-center justify-between py-1.5 border-b border-slate-100/80">
                        <span className="text-slate-600 font-semibold">Duplicate</span>
                        <span className="text-slate-800 font-bold">2</span>
                      </div>
                      <div className="flex items-center justify-between py-1.5">
                        <span className="text-slate-600 font-semibold">Junk</span>
                        <span className="text-slate-800 font-bold">2</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Panel 2: Distribution By Lead Age */}
                <div className="bg-white border border-slate-200/90 rounded-[24px] p-5 shadow-2xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
                      <h3 className="text-[16px] font-black text-slate-900">Distribution By Lead Age</h3>
                      <span className="bg-emerald-50 text-emerald-700 text-[11px] font-black px-2.5 py-0.5 rounded-full">
                        Aging Pipeline
                      </span>
                    </div>

                    <div className="flex flex-col gap-3 text-[13px]">
                      <div className="p-3 bg-slate-50 border border-slate-200/70 rounded-xl flex items-center justify-between">
                        <span className="text-slate-700 font-bold">1 day old</span>
                        <span className="text-[#FF5A1F] font-black text-[16px]">1</span>
                      </div>
                      <div className="p-3 bg-slate-50 border border-slate-200/70 rounded-xl flex items-center justify-between">
                        <span className="text-slate-700 font-bold">3 day old</span>
                        <span className="text-slate-800 font-bold text-[16px]">0</span>
                      </div>
                      <div className="p-3 bg-slate-50 border border-slate-200/70 rounded-xl flex items-center justify-between">
                        <span className="text-slate-700 font-bold">5 day old</span>
                        <span className="text-slate-800 font-bold text-[16px]">0</span>
                      </div>
                      <div className="p-3 bg-orange-50/60 border border-orange-200/80 rounded-xl flex items-center justify-between">
                        <span className="text-slate-800 font-extrabold">More than 7 days</span>
                        <span className="text-[#FF5A1F] font-black text-[18px]">788</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Panel 3: Call Status Breakdown */}
                <div className="bg-white border border-slate-200/90 rounded-[24px] p-5 shadow-2xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
                      <h3 className="text-[16px] font-black text-slate-900">Call Status Analytics</h3>
                      <span className="bg-sky-50 text-sky-700 text-[11px] font-black px-2.5 py-0.5 rounded-full">
                        1,274 Total Calls
                      </span>
                    </div>

                    <div className="flex flex-col gap-3 text-[13px]">
                      <div className="p-3 bg-emerald-50/60 border border-emerald-200/80 rounded-xl flex items-center justify-between">
                        <span className="text-emerald-900 font-bold">Answered</span>
                        <span className="text-emerald-700 font-black text-[18px]">875</span>
                      </div>
                      <div className="p-3 bg-rose-50/60 border border-rose-200/80 rounded-xl flex items-center justify-between">
                        <span className="text-rose-900 font-bold">Missed Calls</span>
                        <span className="text-rose-600 font-black text-[18px]">395</span>
                      </div>
                      <div className="p-3 bg-slate-50 border border-slate-200/70 rounded-xl flex items-center justify-between">
                        <span className="text-slate-700 font-bold">IVR Drop</span>
                        <span className="text-slate-800 font-bold text-[16px]">2</span>
                      </div>
                      <div className="p-3 bg-slate-50 border border-slate-200/70 rounded-xl flex items-center justify-between">
                        <span className="text-slate-700 font-bold">Uncategorized</span>
                        <span className="text-slate-800 font-bold text-[16px]">2</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* 7. SECTION 4: LEAD DIRECTORY TABLE SECTION */}
              <div className="bg-white border border-slate-200/90 rounded-[26px] p-6 shadow-2xs">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-5">
                  <div>
                    <h3 className="text-[17px] font-black text-slate-900 tracking-tight">Lead Pipeline Directory</h3>
                    <p className="text-[12px] text-slate-500 font-semibold mt-0.5">Filterable table of recent dealership lead records and allocations.</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="relative w-64">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Search leads by name, phone..."
                        value={tableSearch}
                        onChange={(e) => setTableSearch(e.target.value)}
                        className="w-full h-[36px] pl-9 pr-4 rounded-xl border border-slate-200 bg-slate-50/50 text-[12.5px] font-bold text-slate-800 outline-none focus:ring-2 focus:ring-[#FF5A1F]/20 focus:border-[#FF5A1F] transition-all"
                      />
                    </div>

                    <button
                      onClick={() => showToast('Exporting lead directory dataset...')}
                      className="flex h-[36px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-[12px] font-extrabold text-slate-700 hover:bg-slate-50 transition-all cursor-pointer shadow-2xs"
                    >
                      <Download size={14} />
                      <span>Export CSV</span>
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto custom-scrollbar border border-slate-200/80 rounded-xl">
                  <table className="w-full border-collapse text-left text-[12.5px]">
                    <thead>
                      <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-black text-slate-600 uppercase tracking-wider">
                        <th className="py-3.5 px-4">Lead ID</th>
                        <th className="py-3.5 px-4 font-black text-slate-800">Customer Name</th>
                        <th className="py-3.5 px-4 font-black text-slate-800">Phone Number</th>
                        <th className="py-3.5 px-4 font-black text-slate-800">Source</th>
                        <th className="py-3.5 px-4 font-black text-slate-800">Requirement</th>
                        <th className="py-3.5 px-4 font-black text-slate-800">Status</th>
                        <th className="py-3.5 px-4 font-black text-slate-800">Assigned Agent</th>
                        <th className="py-3.5 px-4 font-black text-slate-800 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-semibold text-slate-700">
                      {filteredLeads.map((lead) => (
                        <tr key={lead.id} className="hover:bg-slate-50/70 transition-colors">
                          <td className="py-3.5 px-4 font-bold text-slate-900">{lead.id}</td>
                          <td className="py-3.5 px-4 font-extrabold text-slate-900">{lead.name}</td>
                          <td className="py-3.5 px-4 font-medium text-slate-700">{lead.phone}</td>
                          <td className="py-3.5 px-4">
                            <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold">
                              {lead.source}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-slate-800 font-bold">{lead.type}</td>
                          <td className="py-3.5 px-4">
                            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${
                              lead.status === 'Closed' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                              lead.status === 'New' ? 'bg-sky-50 text-sky-700 border border-sky-200' :
                              lead.status === 'Open' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                              'bg-slate-100 text-slate-600'
                            }`}>
                              {lead.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-slate-700 font-medium">{lead.assignedTo}</td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              onClick={() => showToast(`Initiating call with ${lead.name}...`)}
                              className="p-1.5 text-[#FF5A1F] hover:bg-orange-50 rounded-lg transition-colors cursor-pointer"
                              title="Call Customer"
                            >
                              <PhoneCall size={15} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          ) : (
            /* ========================================================================= */
            /* MINT360 LEADS / FOLLOWUPS / LEAD LISTING / OPEN LEADS SUB-VIEWS            */
            /* ========================================================================= */
            <div className="flex flex-col gap-6 animate-fade-in max-w-[1440px] mx-auto pb-16">
              
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="text-[22px] font-black text-slate-900 capitalize">
                    {activeNav === 'lead-listing' ? 'Lead Listing' : activeNav.replace('-', ' ')}
                  </h1>
                  <p className="text-[12.5px] text-slate-500 font-semibold mt-0.5">
                    Manage and track incoming dealership inquiries and lead allocations.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="relative w-64">
                    <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search leads by name, phone..."
                      value={tableSearch}
                      onChange={(e) => setTableSearch(e.target.value)}
                      className="w-full h-9 pl-9 pr-3 rounded-xl border border-slate-200 bg-white text-[12.5px] font-semibold text-slate-800 outline-none focus:ring-2 focus:ring-[#FF5A1F]/20 focus:border-[#FF5A1F] transition-all"
                    />
                  </div>

                  <button
                    onClick={() => showToast('Exported lead dataset (CSV).')}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FF5A1F] text-white text-[12.5px] font-extrabold hover:brightness-110 active:scale-95 transition-all shadow-xs cursor-pointer"
                  >
                    <Download size={14} />
                    <span>Export CSV</span>
                  </button>
                </div>
              </div>

              {/* Data Table */}
              <div className="bg-white border border-slate-200/90 rounded-[22px] overflow-hidden shadow-2xs p-4">
                <table className="w-full border-collapse text-left text-[12.5px]">
                  <thead>
                    <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-black text-slate-600 uppercase tracking-wider">
                      <th className="py-3.5 px-4">Lead ID</th>
                      <th className="py-3.5 px-4 font-black text-slate-800">Customer Name</th>
                      <th className="py-3.5 px-4 font-black text-slate-800">Phone Number</th>
                      <th className="py-3.5 px-4 font-black text-slate-800">Source</th>
                      <th className="py-3.5 px-4 font-black text-slate-800">Lead Type</th>
                      <th className="py-3.5 px-4 font-black text-slate-800">Status</th>
                      <th className="py-3.5 px-4 font-black text-slate-800">Assigned Agent</th>
                      <th className="py-3.5 px-4 font-black text-slate-800 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-semibold text-slate-700">
                    {filteredLeads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-3.5 px-4 font-bold text-slate-900">{lead.id}</td>
                        <td className="py-3.5 px-4 font-extrabold text-slate-900">{lead.name}</td>
                        <td className="py-3.5 px-4 font-medium text-slate-700">{lead.phone}</td>
                        <td className="py-3.5 px-4">
                          <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold">
                            {lead.source}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-slate-800 font-bold">{lead.type}</td>
                        <td className="py-3.5 px-4">
                          <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${
                            lead.status === 'Closed' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                            lead.status === 'New' ? 'bg-sky-50 text-sky-700 border border-sky-200' :
                            lead.status === 'Open' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                            'bg-slate-100 text-slate-600'
                          }`}>
                            {lead.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-slate-700 font-medium">{lead.assignedTo}</td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            onClick={() => showToast(`Initiating call with ${lead.name}...`)}
                            className="p-1.5 text-[#FF5A1F] hover:bg-orange-50 rounded-lg transition-colors cursor-pointer"
                            title="Call Customer"
                          >
                            <PhoneCall size={15} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </div>
          )}

        </div>

      </div>

      {/* DATE RANGE SELECTION MODAL */}
      {showDateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 animate-fade-in">
          <div className="bg-white border border-slate-200 shadow-2xl rounded-2xl w-full max-w-sm overflow-hidden p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-[15px] font-bold text-slate-900">Select Date Range</h3>
              <button onClick={() => setShowDateModal(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                <X size={16} />
              </button>
            </div>

            <div className="flex flex-col gap-2 text-[13px] font-semibold text-slate-700">
              {['Today', 'Yesterday', 'Last 7 Days', '31 Aug 2026 - 29 Sep 2026', 'This Month', 'Custom Date Range'].map((preset) => (
                <button
                  key={preset}
                  onClick={() => {
                    setDateRange(preset);
                    setShowDateModal(false);
                    showToast(`Date range set to ${preset}`);
                  }}
                  className={`py-2.5 px-3.5 rounded-xl text-left transition-colors cursor-pointer flex items-center justify-between ${
                    dateRange === preset ? 'bg-orange-50 text-[#FF5A1F] font-bold' : 'hover:bg-slate-50'
                  }`}
                >
                  <span>{preset}</span>
                  {dateRange === preset && <Check size={15} className="text-[#FF5A1F]" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
