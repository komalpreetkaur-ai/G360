import React, { useState } from 'react';
import { 
  LayoutDashboard, 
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
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Mint360 Brand Logo Component
const Mint360Logo = () => (
  <div className="flex items-center gap-2 select-none">
    <div className="relative w-7 h-7 flex items-center justify-center">
      {/* Amber Star Diamond Icon */}
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7">
        <path d="M12 2L15.5 8.5L22 12L15.5 15.5L12 22L8.5 15.5L2 12L8.5 8.5L12 2Z" fill="#F59E0B" />
        <path d="M12 6L14 10.5L18 12L14 13.5L12 18L10 13.5L6 12L10 10.5L12 6Z" fill="#FBBF24" />
      </svg>
    </div>
    <span className="text-[20px] font-black text-slate-900 tracking-wider">
      MINT<span className="text-amber-500 font-extrabold">360</span>
    </span>
  </div>
);

interface Mint360ViewProps {
  onSwitchWorkspace?: (workspace: string) => void;
}

export function Mint360View({ onSwitchWorkspace }: Mint360ViewProps) {
  // Navigation & Sub-Tab State
  const [activeNav, setActiveNav] = useState<'dashboard' | 'leads' | 'followups' | 'settings' | 'lead-listing' | 'open-leads'>('dashboard');
  const [isSettingsOpen, setIsSettingsOpen] = useState(true);
  const [isPlatformDropdownOpen, setIsPlatformDropdownOpen] = useState(false);
  
  // Dashboard Interactive States
  const [dateRange, setDateRange] = useState('31 Aug 2026 - 29 Sep 2026');
  const [showMoreSources, setShowMoreSources] = useState(false);
  const [showDateModal, setShowDateModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Search & Filter State for Lead Listing sub-view
  const [leadSearchQuery, setLeadSearchQuery] = useState('');
  const [selectedLeadTypeFilter, setSelectedLeadTypeFilter] = useState('All');

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Mock Platforms for Switcher
  const platforms = [
    { id: 'mint-360', name: 'Mint360' },
    { id: 'socionix', name: 'Socionix' },
    { id: 'geo-biz', name: 'GeoBiz' },
    { id: 'trend-vizor', name: 'TrendVizor' },
    { id: 'bam', name: 'BAM' }
  ];

  // Lead Listing Mock Data
  const leadData = [
    { id: 'L-1092', name: 'Rahul Sharma', phone: '+91 98765 43210', source: 'Hyperlocal', type: 'Shop pre owned', status: 'Closed', assignedTo: 'Amit Kumar', date: '28 Sep 2026' },
    { id: 'L-1093', name: 'Priya Verma', phone: '+91 98123 56789', source: 'Facebook', type: 'Service', status: 'New', assignedTo: 'Sneha Patel', date: '28 Sep 2026' },
    { id: 'L-1094', name: 'Vikram Malhotra', phone: '+91 99887 76655', source: 'Website', type: 'Finance', status: 'Open', assignedTo: 'Amit Kumar', date: '27 Sep 2026' },
    { id: 'L-1095', name: 'Ananya Gupta', phone: '+91 97654 32109', source: 'Online Booking', type: 'Sell pre owned', status: 'Qualified', assignedTo: 'Rohan Singh', date: '27 Sep 2026' },
    { id: 'L-1096', name: 'Karan Mehra', phone: '+91 95432 10987', source: 'Hyperlocal', type: 'Shop pre owned', status: 'Lost', assignedTo: 'Sneha Patel', date: '26 Sep 2026' },
  ];

  return (
    <div className="flex-1 flex min-w-0 bg-[#F4F6F9] font-sans h-screen overflow-hidden select-none relative text-slate-800">
      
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

      {/* LEFT SIDEBAR NAVIGATION */}
      <aside className="w-[250px] bg-white border-r border-slate-200/80 flex flex-col h-full shrink-0 shadow-2xs z-20">
        
        {/* Brand Header */}
        <div className="h-[64px] px-5 flex items-center border-b border-slate-100">
          <Mint360Logo />
        </div>

        {/* Navigation Section */}
        <div className="p-3.5 flex flex-col gap-3 flex-1 overflow-y-auto custom-scrollbar">
          
          {/* Switch Platforms Button */}
          <div className="relative">
            <button
              onClick={() => setIsPlatformDropdownOpen(!isPlatformDropdownOpen)}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-[12.5px] font-bold hover:bg-slate-50 transition-all shadow-2xs cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <LayoutDashboard size={15} className="text-slate-500" />
                <span>Switch Platforms</span>
              </div>
              <ChevronDown size={14} className={`text-slate-400 transition-transform duration-200 ${isPlatformDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Platform Dropdown */}
            {isPlatformDropdownOpen && (
              <>
                <div className="fixed inset-0 z-30" onClick={() => setIsPlatformDropdownOpen(false)} />
                <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-xl shadow-xl py-1.5 z-40 animate-fade-in flex flex-col text-[12.5px] font-semibold">
                  {platforms.map(p => (
                    <button
                      key={p.id}
                      onClick={() => {
                        setIsPlatformDropdownOpen(false);
                        if (onSwitchWorkspace) onSwitchWorkspace(p.name);
                        showToast(`Switched platform to ${p.name}`);
                      }}
                      className="flex items-center justify-between px-3.5 py-2 hover:bg-amber-50 hover:text-amber-700 text-slate-700 text-left transition-colors cursor-pointer"
                    >
                      <span>{p.name}</span>
                      {p.id === 'mint-360' && <Check size={14} className="text-amber-500" />}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Main Navigation Links */}
          <div className="flex flex-col gap-1 mt-2">
            
            {/* Dashboard */}
            <button
              onClick={() => setActiveNav('dashboard')}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[13px] font-bold transition-all cursor-pointer relative ${
                activeNav === 'dashboard'
                  ? 'bg-[#E0F2FE] text-[#0284C7]'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <LayoutDashboard size={17} className={activeNav === 'dashboard' ? 'text-[#0284C7]' : 'text-slate-400'} />
                <span>Dashboard</span>
              </div>
              {activeNav === 'dashboard' && (
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-[#0284C7] rounded-l-md" />
              )}
            </button>

            {/* Leads */}
            <button
              onClick={() => setActiveNav('leads')}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[13px] font-bold transition-all cursor-pointer ${
                activeNav === 'leads'
                  ? 'bg-[#E0F2FE] text-[#0284C7]'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <FileText size={17} className={activeNav === 'leads' ? 'text-[#0284C7]' : 'text-slate-400'} />
                <span>Leads</span>
              </div>
            </button>

            {/* Followups */}
            <button
              onClick={() => setActiveNav('followups')}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[13px] font-bold transition-all cursor-pointer ${
                activeNav === 'followups'
                  ? 'bg-[#E0F2FE] text-[#0284C7]'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <Repeat size={17} className={activeNav === 'followups' ? 'text-[#0284C7]' : 'text-slate-400'} />
                <span>Followups</span>
              </div>
            </button>

            {/* Settings (Collapsible Sub-menu) */}
            <div className="flex flex-col">
              <button
                onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[13px] font-bold transition-all cursor-pointer ${
                  activeNav === 'settings' || activeNav === 'lead-listing'
                    ? 'bg-[#E0F2FE]/60 text-[#0284C7]'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Settings size={17} className={activeNav === 'settings' || activeNav === 'lead-listing' ? 'text-[#0284C7]' : 'text-slate-400'} />
                  <span>Settings</span>
                </div>
                <ChevronDown size={14} className={`text-slate-400 transition-transform duration-200 ${isSettingsOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Collapsible Sub-item */}
              {isSettingsOpen && (
                <div className="ml-7 mt-1 flex flex-col gap-0.5 border-l-2 border-slate-100 pl-2">
                  <button
                    onClick={() => setActiveNav('lead-listing')}
                    className={`py-2 px-3 rounded-lg text-[12.5px] font-bold text-left transition-all cursor-pointer ${
                      activeNav === 'lead-listing'
                        ? 'text-[#0284C7] bg-sky-50'
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    Lead Listing
                  </button>
                </div>
              )}
            </div>

            {/* Open Leads */}
            <button
              onClick={() => setActiveNav('open-leads')}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[13px] font-bold transition-all cursor-pointer ${
                activeNav === 'open-leads'
                  ? 'bg-[#E0F2FE] text-[#0284C7]'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <FolderOpen size={17} className={activeNav === 'open-leads' ? 'text-[#0284C7]' : 'text-slate-400'} />
                <span>Open Leads</span>
              </div>
            </button>

          </div>
        </div>

      </aside>

      {/* RIGHT MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        
        {/* TOP HEADER BAR */}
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

        {/* SCROLLABLE DASHBOARD VIEW BODY */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-8">
          
          {activeNav === 'dashboard' ? (
            /* ========================================================================= */
            /* MINT360 PERFORMANCE DASHBOARD (MATCHING SCREENSHOTS 100%)                  */
            /* ========================================================================= */
            <div className="flex flex-col gap-6 animate-fade-in max-w-[1400px] mx-auto pb-12">
              
              {/* PAGE TITLE & DATE FILTER HEADER */}
              <div className="flex items-center justify-between gap-4">
                <h1 className="text-[22px] font-bold text-slate-900 tracking-tight">Performance Dashboard</h1>

                {/* Date Picker Button */}
                <button
                  onClick={() => setShowDateModal(true)}
                  className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-700 hover:border-slate-300 hover:bg-slate-50 transition-all shadow-2xs cursor-pointer"
                >
                  <span>{dateRange}</span>
                  <CalendarIcon size={14} className="text-slate-400" />
                </button>
              </div>

              {/* ===================================================================== */}
              {/* SECTION 1: TOP 3 CARDS (Lead Overview, Follow Ups, Lead Type)         */}
              {/* ===================================================================== */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                
                {/* 1. Lead Overview Card */}
                <div className="bg-white border border-slate-200/80 rounded-[16px] p-5 shadow-2xs flex flex-col justify-between">
                  <h3 className="text-[15px] font-bold text-slate-800 mb-3">Lead Overview</h3>
                  <div className="flex flex-col gap-3 text-[13.5px]">
                    <div className="flex items-center justify-between py-1 border-b border-slate-100/80">
                      <span className="text-slate-600 font-medium">Total Leads</span>
                      <span className="text-blue-500 font-bold text-[15px]">2778</span>
                    </div>
                    <div className="flex items-center justify-between py-1 border-b border-slate-100/80">
                      <span className="text-slate-600 font-medium">Web</span>
                      <span className="text-blue-500 font-bold text-[15px]">1504</span>
                    </div>
                    <div className="flex items-center justify-between py-1">
                      <span className="text-slate-600 font-medium">Call</span>
                      <span className="text-blue-500 font-bold text-[15px]">1274</span>
                    </div>
                  </div>
                </div>

                {/* 2. Follow Ups Card */}
                <div className="bg-white border border-slate-200/80 rounded-[16px] p-5 shadow-2xs flex flex-col justify-between">
                  <h3 className="text-[15px] font-bold text-slate-800 mb-3">Follow Ups</h3>
                  <div className="flex flex-col gap-3 text-[13.5px]">
                    <div className="flex items-center justify-between py-1 border-b border-slate-100/80">
                      <span className="text-slate-600 font-medium">Followup Due</span>
                      <span className="text-blue-500 font-bold text-[15px]">2</span>
                    </div>
                    <div className="flex items-center justify-between py-1">
                      <span className="text-slate-600 font-medium">Followup Today</span>
                      <span className="text-blue-500 font-bold text-[15px]">0</span>
                    </div>
                  </div>
                </div>

                {/* 3. Lead Type Card */}
                <div className="bg-white border border-slate-200/80 rounded-[16px] p-5 shadow-2xs flex flex-col justify-between">
                  <h3 className="text-[15px] font-bold text-slate-800 mb-3">Lead Type</h3>
                  <div className="flex flex-col gap-2.5 text-[13.5px] max-h-[140px] overflow-y-auto custom-scrollbar pr-1">
                    <div className="flex items-center justify-between py-1 border-b border-slate-100/80">
                      <span className="text-slate-600 font-medium">Sell pre owned</span>
                      <span className="text-blue-500 font-bold text-[15px]">391</span>
                    </div>
                    <div className="flex items-center justify-between py-1 border-b border-slate-100/80">
                      <span className="text-slate-600 font-medium">Service</span>
                      <span className="text-blue-500 font-bold text-[15px]">352</span>
                    </div>
                    <div className="flex items-center justify-between py-1 border-b border-slate-100/80">
                      <span className="text-slate-600 font-medium">Finance</span>
                      <span className="text-blue-500 font-bold text-[15px]">373</span>
                    </div>
                    <div className="flex items-center justify-between py-1">
                      <span className="text-slate-600 font-medium">Shop pre owned</span>
                      <span className="text-blue-500 font-bold text-[15px]">1660</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* ===================================================================== */}
              {/* SECTION 2: DISTRIBUTION BY SOURCES                                    */}
              {/* ===================================================================== */}
              <div className="mt-2">
                <h2 className="text-[16px] font-bold text-slate-800 mb-3.5">Distribution By Sources</h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  
                  {/* Card 1: Hyperlocal Source (Scrollable List) */}
                  <div className="bg-white border border-slate-200/80 rounded-[16px] p-5 shadow-2xs flex flex-col justify-between h-[230px]">
                    <div className="flex flex-col gap-2.5 text-[13.5px] overflow-y-auto custom-scrollbar pr-1.5 h-full">
                      <div className="flex items-center justify-between py-1.5 border-b border-slate-100/80">
                        <span className="text-slate-600 font-medium">Hyperlocal</span>
                        <span className="text-blue-500 font-bold text-[15px]">1773</span>
                      </div>
                      <div className="flex items-center justify-between py-1.5 border-b border-slate-100/80">
                        <span className="text-slate-600 font-medium">Call Enquiry</span>
                        <span className="text-slate-800 font-bold text-[15px]">8</span>
                      </div>
                      <div className="flex items-center justify-between py-1.5 border-b border-slate-100/80">
                        <span className="text-slate-600 font-medium">Uncategorized</span>
                        <span className="text-slate-800 font-bold text-[15px]">1632</span>
                      </div>
                      <div className="flex items-center justify-between py-1.5 border-b border-slate-100/80">
                        <span className="text-slate-600 font-medium">Sell Pre Owned Car</span>
                        <span className="text-slate-800 font-bold text-[15px]">20</span>
                      </div>
                      <div className="flex items-center justify-between py-1.5">
                        <span className="text-slate-600 font-medium">Value Appraisal</span>
                        <span className="text-slate-800 font-bold text-[15px]">17</span>
                      </div>
                    </div>
                  </div>

                  {/* Card 2: Facebook Source */}
                  <div className="bg-white border border-slate-200/80 rounded-[16px] p-5 shadow-2xs flex flex-col justify-between h-[230px]">
                    <div className="flex flex-col gap-2.5 text-[13.5px]">
                      <div className="flex items-center justify-between py-1.5 border-b border-slate-100/80">
                        <span className="text-slate-600 font-medium">Facebook</span>
                        <span className="text-blue-500 font-bold text-[15px]">337</span>
                      </div>
                      <div className="flex items-center justify-between py-1.5">
                        <span className="text-slate-600 font-medium">Facebook Leadgen</span>
                        <span className="text-slate-800 font-bold text-[15px]">337</span>
                      </div>
                    </div>
                  </div>

                  {/* Card 3: Online Booking Source */}
                  <div className="bg-white border border-slate-200/80 rounded-[16px] p-5 shadow-2xs flex flex-col justify-between h-[230px]">
                    <div className="flex flex-col gap-2.5 text-[13.5px]">
                      <div className="flex items-center justify-between py-1.5 border-b border-slate-100/80">
                        <span className="text-slate-600 font-medium">Online Booking</span>
                        <span className="text-blue-500 font-bold text-[15px]">1</span>
                      </div>
                      <div className="flex items-center justify-between py-1.5">
                        <span className="text-slate-600 font-medium">Aggregators</span>
                        <span className="text-slate-800 font-bold text-[15px]">1</span>
                      </div>
                    </div>
                  </div>

                  {/* Card 4: Website Source */}
                  <div className="bg-white border border-slate-200/80 rounded-[16px] p-5 shadow-2xs flex flex-col justify-between h-[230px]">
                    <div className="flex flex-col gap-2.5 text-[13.5px]">
                      <div className="flex items-center justify-between py-1.5 border-b border-slate-100/80">
                        <span className="text-slate-600 font-medium">Website</span>
                        <span className="text-blue-500 font-bold text-[15px]">336</span>
                      </div>
                      <div className="flex items-center justify-between py-1.5">
                        <span className="text-slate-600 font-medium">Enquire Now</span>
                        <span className="text-slate-800 font-bold text-[15px]">336</span>
                      </div>
                    </div>
                  </div>

                </div>

                {/* View More Link at Bottom of Sources */}
                <div className="flex justify-center mt-3">
                  <button
                    onClick={() => {
                      setShowMoreSources(!showMoreSources);
                      showToast(showMoreSources ? 'Collapsed sources view' : 'Expanded all lead sources');
                    }}
                    className="text-blue-500 font-semibold text-[13.5px] hover:underline cursor-pointer flex items-center gap-1"
                  >
                    <span>{showMoreSources ? 'View Less' : 'View More'}</span>
                    <ChevronDown size={14} className={`transition-transform duration-200 ${showMoreSources ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              </div>

              {/* ===================================================================== */}
              {/* SECTION 3: DISTRIBUTION BY STAGES                                     */}
              {/* ===================================================================== */}
              <div className="mt-2">
                <h2 className="text-[16px] font-bold text-slate-800 mb-3.5">Distribution By Stages</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  
                  {/* Card 1: Closed & Qualified Stages */}
                  <div className="bg-white border border-slate-200/80 rounded-[16px] p-5 shadow-2xs flex flex-col justify-between">
                    <div className="flex flex-col gap-2 text-[13.5px]">
                      <div className="flex items-center justify-between py-1.5 border-b border-slate-100/80">
                        <span className="text-slate-600 font-medium">Closed</span>
                        <span className="text-blue-500 font-bold text-[15px]">2579</span>
                      </div>
                      <div className="flex items-center justify-between py-1.5 border-b border-slate-100/80">
                        <span className="text-slate-600 font-medium">Lost</span>
                        <span className="text-slate-800 font-bold text-[15px]">140</span>
                      </div>
                      <div className="flex items-center justify-between py-1.5 border-b border-slate-100/80">
                        <span className="text-slate-600 font-medium">Duplicate</span>
                        <span className="text-slate-800 font-bold text-[15px]">2</span>
                      </div>
                      <div className="flex items-center justify-between py-1.5 border-b border-slate-100/80">
                        <span className="text-slate-600 font-medium">Qualified & Assigned</span>
                        <span className="text-slate-800 font-bold text-[15px]">2435</span>
                      </div>
                      <div className="flex items-center justify-between py-1.5">
                        <span className="text-slate-600 font-medium">Junk</span>
                        <span className="text-slate-800 font-bold text-[15px]">2</span>
                      </div>
                    </div>
                  </div>

                  {/* Card 2: New & Open Stages */}
                  <div className="bg-white border border-slate-200/80 rounded-[16px] p-5 shadow-2xs flex flex-col justify-between">
                    <div className="flex flex-col gap-2 text-[13.5px]">
                      <div className="flex items-center justify-between py-1.5 border-b border-slate-100/80">
                        <span className="text-slate-600 font-medium">New</span>
                        <span className="text-blue-500 font-bold text-[15px]">199</span>
                      </div>
                      <div className="flex items-center justify-between py-1.5">
                        <span className="text-slate-600 font-medium">Open</span>
                        <span className="text-slate-800 font-bold text-[15px]">199</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* ===================================================================== */}
              {/* SECTION 4: DISTRIBUTION BY LEAD AGE                                   */}
              {/* ===================================================================== */}
              <div className="mt-2">
                <h2 className="text-[16px] font-bold text-slate-800 mb-3.5">Distribution By Lead Age</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  
                  {/* 1 day old */}
                  <div className="bg-white border border-slate-200/80 rounded-[16px] p-5 shadow-2xs flex items-center justify-between">
                    <span className="text-[13.5px] font-medium text-slate-700">1 day old</span>
                    <span className="text-blue-500 font-bold text-[16px]">1</span>
                  </div>

                  {/* 3 day old */}
                  <div className="bg-white border border-slate-200/80 rounded-[16px] p-5 shadow-2xs flex items-center justify-between">
                    <span className="text-[13.5px] font-medium text-slate-700">3 day old</span>
                    <span className="text-blue-500 font-bold text-[16px]">0</span>
                  </div>

                  {/* 5 day old */}
                  <div className="bg-white border border-slate-200/80 rounded-[16px] p-5 shadow-2xs flex items-center justify-between">
                    <span className="text-[13.5px] font-medium text-slate-700">5 day old</span>
                    <span className="text-blue-500 font-bold text-[16px]">0</span>
                  </div>

                  {/* More than 7 days */}
                  <div className="bg-white border border-slate-200/80 rounded-[16px] p-5 shadow-2xs flex items-center justify-between">
                    <span className="text-[13.5px] font-medium text-slate-700">More than 7 days</span>
                    <span className="text-blue-500 font-bold text-[16px]">788</span>
                  </div>

                </div>
              </div>

              {/* ===================================================================== */}
              {/* SECTION 5: CALL STATUS                                                */}
              {/* ===================================================================== */}
              <div className="mt-2">
                <h2 className="text-[16px] font-bold text-slate-800 mb-3.5">Call Status</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  
                  {/* Answered */}
                  <div className="bg-white border border-slate-200/80 rounded-[16px] p-5 shadow-2xs flex items-center justify-between">
                    <span className="text-[13.5px] font-medium text-slate-700">Answered</span>
                    <span className="text-blue-500 font-bold text-[16px]">875</span>
                  </div>

                  {/* Ivr drop */}
                  <div className="bg-white border border-slate-200/80 rounded-[16px] p-5 shadow-2xs flex items-center justify-between">
                    <span className="text-[13.5px] font-medium text-slate-700">Ivr drop</span>
                    <span className="text-blue-500 font-bold text-[16px]">2</span>
                  </div>

                  {/* Uncategorized */}
                  <div className="bg-white border border-slate-200/80 rounded-[16px] p-5 shadow-2xs flex items-center justify-between">
                    <span className="text-[13.5px] font-medium text-slate-700">Uncategorized</span>
                    <span className="text-blue-500 font-bold text-[16px]">2</span>
                  </div>

                  {/* Missed */}
                  <div className="bg-white border border-slate-200/80 rounded-[16px] p-5 shadow-2xs flex items-center justify-between">
                    <span className="text-[13.5px] font-medium text-slate-700">Missed</span>
                    <span className="text-blue-500 font-bold text-[16px]">395</span>
                  </div>

                </div>
              </div>

            </div>
          ) : (
            /* ========================================================================= */
            /* MINT360 SUB-VIEWS: LEADS / FOLLOWUPS / LEAD LISTING / OPEN LEADS           */
            /* ========================================================================= */
            <div className="flex flex-col gap-6 animate-fade-in max-w-[1400px] mx-auto">
              
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="text-[22px] font-bold text-slate-900 capitalize">
                    {activeNav === 'lead-listing' ? 'Lead Listing' : activeNav.replace('-', ' ')}
                  </h1>
                  <p className="text-[12.5px] text-slate-500 font-medium mt-0.5">
                    Manage and track incoming dealership inquiries and lead allocations.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="relative w-64">
                    <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search leads by name, phone..."
                      value={leadSearchQuery}
                      onChange={(e) => setLeadSearchQuery(e.target.value)}
                      className="w-full h-9 pl-9 pr-3 rounded-xl border border-slate-200 bg-white text-[12.5px] font-semibold text-slate-800 outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all placeholder:text-slate-400"
                    />
                  </div>

                  <button
                    onClick={() => showToast('Exported lead dataset (CSV).')}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 text-white text-[12.5px] font-bold hover:bg-amber-600 active:scale-95 transition-all shadow-xs cursor-pointer"
                  >
                    <Download size={14} />
                    <span>Export</span>
                  </button>
                </div>
              </div>

              {/* Data Table */}
              <div className="bg-white border border-slate-200/80 rounded-[18px] overflow-hidden shadow-2xs">
                <table className="w-full border-collapse text-left text-[12.5px]">
                  <thead>
                    <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-black text-slate-600 uppercase tracking-wider">
                      <th className="py-3.5 px-5">Lead ID</th>
                      <th className="py-3.5 px-5">Customer Name</th>
                      <th className="py-3.5 px-5">Phone Number</th>
                      <th className="py-3.5 px-5">Source</th>
                      <th className="py-3.5 px-5">Lead Type</th>
                      <th className="py-3.5 px-5">Status</th>
                      <th className="py-3.5 px-5">Assigned Agent</th>
                      <th className="py-3.5 px-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                    {leadData.map((lead) => (
                      <tr key={lead.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-3.5 px-5 font-bold text-slate-900">{lead.id}</td>
                        <td className="py-3.5 px-5 font-semibold text-slate-800">{lead.name}</td>
                        <td className="py-3.5 px-5 text-slate-600">{lead.phone}</td>
                        <td className="py-3.5 px-5">
                          <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold">
                            {lead.source}
                          </span>
                        </td>
                        <td className="py-3.5 px-5 text-slate-700 font-semibold">{lead.type}</td>
                        <td className="py-3.5 px-5">
                          <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                            lead.status === 'Closed' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                            lead.status === 'New' ? 'bg-sky-50 text-sky-700 border border-sky-200' :
                            lead.status === 'Open' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                            'bg-slate-100 text-slate-600'
                          }`}>
                            {lead.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-5 text-slate-600">{lead.assignedTo}</td>
                        <td className="py-3.5 px-5 text-right">
                          <button
                            onClick={() => showToast(`Initiating call with ${lead.name}...`)}
                            className="p-1.5 text-sky-600 hover:bg-sky-50 rounded-lg transition-colors cursor-pointer"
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
                    dateRange === preset ? 'bg-sky-50 text-sky-600 font-bold' : 'hover:bg-slate-50'
                  }`}
                >
                  <span>{preset}</span>
                  {dateRange === preset && <Check size={15} className="text-sky-600" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
