import React, { useState, useRef, useEffect } from 'react';
import { 
  Bell, 
  User, 
  Calendar as CalendarIcon, 
  LayoutGrid, 
  ChevronDown, 
  ChevronRight, 
  ChevronLeft,
  Users, 
  RefreshCw, 
  Settings, 
  FileCheck, 
  Search, 
  Filter, 
  Download, 
  Plus, 
  CheckCircle2, 
  Clock, 
  PhoneCall, 
  TrendingUp, 
  Share2, 
  Globe, 
  ExternalLink,
  MessageSquare,
  Sparkles,
  ArrowUpRight,
  MoreVertical
} from 'lucide-react';

// MINT360 Logo Component
const Mint360Logo = () => (
  <div className="flex items-center gap-2 select-none">
    <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-amber-500 via-amber-400 to-yellow-300 flex items-center justify-center text-white shadow-sm shadow-amber-500/20">
      <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-white">
        <path d="M12 3L5 10l7 7 7-7-7-7z" fill="currentColor" opacity="0.9" />
        <path d="M12 7l4 4-4 4-4-4 4-4z" fill="#FFF" />
      </svg>
    </div>
    <span className="text-[20px] font-black tracking-tight leading-none text-slate-800">
      MINT<span className="text-amber-500 font-extrabold">360</span>
    </span>
  </div>
);

interface Mint360ViewProps {
  onSwitchWorkspace?: (name: string) => void;
}

export function Mint360View({ onSwitchWorkspace }: Mint360ViewProps) {
  // Sidebar state
  const [activeSidebarItem, setActiveSidebarItem] = useState<'dashboard' | 'leads' | 'followups' | 'lead-listing' | 'open-leads'>('dashboard');
  const [isSettingsOpen, setIsSettingsOpen] = useState(true);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isSwitchDropdownOpen, setIsSwitchDropdownOpen] = useState(false);
  
  // Dashboard state
  const [dateRange, setDateRange] = useState('31 Aug 2026 - 29 Sep 2026');
  const [isDateOpen, setIsDateOpen] = useState(false);
  const [showMoreSources, setShowMoreSources] = useState(false);
  const [tableSearch, setTableSearch] = useState('');
  const [selectedLeadStage, setSelectedLeadStage] = useState('All');
  
  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const platforms = [
    { name: 'Mint360', color: 'text-amber-500' },
    { name: 'GeoBiz', color: 'text-orange-500' },
    { name: 'Socionix', color: 'text-rose-500' },
    { name: 'TrendVizor', color: 'text-purple-500' },
    { name: 'BAM', color: 'text-blue-500' },
    { name: 'Glocal Home', color: 'text-slate-800' }
  ];

  return (
    <div className="flex h-screen w-full bg-[#F4F6F9] font-sans text-slate-800 overflow-hidden select-none">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-slide-up border border-slate-700 text-[13px] font-bold">
          <CheckCircle2 size={16} className="text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* 1. MINT360 LEFT SIDEBAR                                             */}
      {/* ------------------------------------------------------------------ */}
      <aside className={`bg-white border-r border-slate-200/80 flex flex-col justify-between transition-all duration-300 relative z-20 shrink-0 ${
        isSidebarCollapsed ? 'w-[76px]' : 'w-[250px]'
      }`}>
        
        <div className="flex flex-col gap-5 p-4">
          
          {/* MINT360 Header / Brand */}
          <div className="flex items-center justify-between px-2 pt-1 pb-2">
            {!isSidebarCollapsed ? (
              <Mint360Logo />
            ) : (
              <div className="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center font-black mx-auto shadow-md">
                M
              </div>
            )}
          </div>

          {/* Switch Platforms Button */}
          <div className="relative">
            <button
              onClick={() => setIsSwitchDropdownOpen(!isSwitchDropdownOpen)}
              className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 transition-all cursor-pointer shadow-2xs ${
                isSidebarCollapsed ? 'justify-center' : ''
              }`}
              title="Switch Platforms"
            >
              <div className="flex items-center gap-2.5 truncate">
                <LayoutGrid size={16} className="text-slate-500 shrink-0" />
                {!isSidebarCollapsed && (
                  <span className="text-[13px] font-semibold text-slate-700 truncate">Switch Platforms</span>
                )}
              </div>
              {!isSidebarCollapsed && (
                <ChevronDown size={14} className={`text-slate-400 transition-transform ${isSwitchDropdownOpen ? 'rotate-180' : ''}`} />
              )}
            </button>

            {/* Platform Switch Dropdown */}
            {isSwitchDropdownOpen && (
              <>
                <div className="fixed inset-0 z-30" onClick={() => setIsSwitchDropdownOpen(false)} />
                <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-slate-200 shadow-2xl rounded-2xl p-2 z-40 animate-fade-in flex flex-col gap-1">
                  <div className="px-3 py-1.5 text-[10.5px] font-extrabold uppercase text-slate-400 tracking-wider">
                    Select Platform
                  </div>
                  {platforms.map(p => (
                    <button
                      key={p.name}
                      onClick={() => {
                        setIsSwitchDropdownOpen(false);
                        if (onSwitchWorkspace) onSwitchWorkspace(p.name);
                        showToast(`Switched to ${p.name}`);
                      }}
                      className={`flex items-center justify-between w-full px-3 py-2 rounded-xl text-[13px] font-bold transition-all text-left cursor-pointer ${
                        p.name === 'Mint360' 
                          ? 'bg-amber-50 text-amber-700 font-extrabold' 
                          : 'hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <span className={p.color}>{p.name}</span>
                      {p.name === 'Mint360' && <CheckCircle2 size={14} className="text-amber-500" />}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Navigation Menu Links */}
          <nav className="flex flex-col gap-1 mt-2">
            
            {/* Dashboard Link */}
            <button
              onClick={() => setActiveSidebarItem('dashboard')}
              className={`relative flex items-center gap-3 px-3.5 py-3 rounded-xl text-[13.5px] font-bold transition-all cursor-pointer ${
                activeSidebarItem === 'dashboard'
                  ? 'bg-[#E0F2FE] text-[#0284C7]'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {activeSidebarItem === 'dashboard' && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-[#0284C7] rounded-r-full" />
              )}
              <LayoutGrid size={18} className={activeSidebarItem === 'dashboard' ? 'text-[#0284C7]' : 'text-slate-500'} />
              {!isSidebarCollapsed && <span>Dashboard</span>}
            </button>

            {/* Leads Link */}
            <button
              onClick={() => setActiveSidebarItem('leads')}
              className={`relative flex items-center gap-3 px-3.5 py-3 rounded-xl text-[13.5px] font-bold transition-all cursor-pointer ${
                activeSidebarItem === 'leads'
                  ? 'bg-[#E0F2FE] text-[#0284C7]'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {activeSidebarItem === 'leads' && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-[#0284C7] rounded-r-full" />
              )}
              <Users size={18} className={activeSidebarItem === 'leads' ? 'text-[#0284C7]' : 'text-slate-500'} />
              {!isSidebarCollapsed && <span>Leads</span>}
            </button>

            {/* Followups Link */}
            <button
              onClick={() => setActiveSidebarItem('followups')}
              className={`relative flex items-center gap-3 px-3.5 py-3 rounded-xl text-[13.5px] font-bold transition-all cursor-pointer ${
                activeSidebarItem === 'followups'
                  ? 'bg-[#E0F2FE] text-[#0284C7]'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {activeSidebarItem === 'followups' && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-[#0284C7] rounded-r-full" />
              )}
              <RefreshCw size={18} className={activeSidebarItem === 'followups' ? 'text-[#0284C7]' : 'text-slate-500'} />
              {!isSidebarCollapsed && <span>Followups</span>}
            </button>

            {/* Settings Accordion Link */}
            <div className="flex flex-col">
              <button
                onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-[13.5px] font-bold transition-all cursor-pointer ${
                  activeSidebarItem === 'lead-listing' || isSettingsOpen
                    ? 'text-slate-800'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Settings size={18} className="text-slate-500" />
                  {!isSidebarCollapsed && <span>Settings</span>}
                </div>
                {!isSidebarCollapsed && (
                  <ChevronDown size={14} className={`text-slate-400 transition-transform ${isSettingsOpen ? 'rotate-180' : ''}`} />
                )}
              </button>

              {/* Sub Menu Item: Lead Listing */}
              {isSettingsOpen && !isSidebarCollapsed && (
                <div className="flex flex-col pl-9 pr-2 pt-1 pb-1">
                  <button
                    onClick={() => setActiveSidebarItem('lead-listing')}
                    className={`py-2 px-3 rounded-lg text-[13px] font-semibold transition-all text-left cursor-pointer ${
                      activeSidebarItem === 'lead-listing'
                        ? 'bg-slate-100/90 text-slate-900 font-extrabold'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    Lead Listing
                  </button>
                </div>
              )}
            </div>

            {/* Open Leads Link */}
            <button
              onClick={() => setActiveSidebarItem('open-leads')}
              className={`relative flex items-center gap-3 px-3.5 py-3 rounded-xl text-[13.5px] font-bold transition-all cursor-pointer ${
                activeSidebarItem === 'open-leads'
                  ? 'bg-[#E0F2FE] text-[#0284C7]'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {activeSidebarItem === 'open-leads' && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-[#0284C7] rounded-r-full" />
              )}
              <FileCheck size={18} className={activeSidebarItem === 'open-leads' ? 'text-[#0284C7]' : 'text-slate-500'} />
              {!isSidebarCollapsed && <span>Open Leads</span>}
            </button>

          </nav>
        </div>

        {/* Sidebar Collapse Toggle Button */}
        <div className="p-3 border-t border-slate-100 flex items-center justify-end">
          <button
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="w-8 h-8 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:bg-slate-50 transition-colors cursor-pointer"
            title={isSidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            {isSidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>

      </aside>

      {/* ------------------------------------------------------------------ */}
      {/* 2. MAIN CONTENT AREA                                               */}
      {/* ------------------------------------------------------------------ */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        
        {/* TOP NAVBAR */}
        <header className="h-[64px] bg-white border-b border-slate-200/80 px-8 flex items-center justify-between shrink-0 z-10">
          <div className="flex items-center gap-3">
            <span className="text-[16px] font-black text-slate-800 tracking-tight">Mint360 Analytics Platform</span>
          </div>

          <div className="flex items-center gap-4">
            {/* Notification Bell Icon */}
            <button
              onClick={() => showToast('No new notifications')}
              className="w-9 h-9 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer relative"
              title="Notifications"
            >
              <Bell size={18} />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-amber-500" />
            </button>

            {/* Profile Avatar */}
            <button
              onClick={() => showToast('User Profile Settings')}
              className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
              title="User Account"
            >
              <User size={18} />
            </button>
          </div>
        </header>

        {/* MAIN BODY CONTAINER WITH SCROLLBAR */}
        <main className="flex-1 overflow-y-auto custom-scrollbar p-8">
          
          {activeSidebarItem === 'dashboard' ? (
            /* ========================================================================= */
            /* MINT360 PERFORMANCE DASHBOARD                                             */
            /* ========================================================================= */
            <div className="flex flex-col gap-6 animate-fade-in max-w-[1600px] mx-auto">
              
              {/* TOP DASHBOARD BAR: Title & Date Filter */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="text-[22px] font-bold text-slate-900 tracking-tight">Performance Dashboard</h1>

                {/* Date Range Selector */}
                <div className="relative">
                  <button
                    onClick={() => setIsDateOpen(!isDateOpen)}
                    className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-[12.5px] font-semibold text-slate-700 hover:border-slate-300 shadow-2xs transition-all cursor-pointer"
                  >
                    <span>{dateRange}</span>
                    <CalendarIcon size={14} className="text-slate-400" />
                  </button>

                  {isDateOpen && (
                    <>
                      <div className="fixed inset-0 z-30" onClick={() => setIsDateOpen(false)} />
                      <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-slate-200 shadow-2xl rounded-2xl p-2 z-40 animate-fade-in flex flex-col gap-1">
                        {['Today', 'Last 7 Days', '31 Aug 2026 - 29 Sep 2026', 'Last 90 Days', 'All Time'].map(range => (
                          <button
                            key={range}
                            onClick={() => {
                              setDateRange(range);
                              setIsDateOpen(false);
                              showToast(`Date range set to ${range}`);
                            }}
                            className={`px-3 py-2 rounded-xl text-[12.5px] font-bold text-left cursor-pointer ${
                              dateRange === range ? 'bg-amber-50 text-amber-700' : 'hover:bg-slate-50 text-slate-700'
                            }`}
                          >
                            {range}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* ------------------------------------------------------------------- */}
              {/* SECTION 1: TOP 3 SUMMARY CARDS (Lead Overview, Follow Ups, Lead Type)*/}
              {/* ------------------------------------------------------------------- */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                
                {/* 1. Lead Overview Card */}
                <div className="bg-white border border-slate-200/90 rounded-[20px] p-5 shadow-2xs flex flex-col justify-between hover:shadow-md transition-all">
                  <h2 className="text-[14px] font-bold text-slate-800 mb-4">Lead Overview</h2>
                  <div className="flex flex-col divide-y divide-slate-100">
                    <div className="flex items-center justify-between py-2.5">
                      <span className="text-[13px] font-semibold text-slate-700">Total Leads</span>
                      <span className="text-[15px] font-bold text-[#2563EB]">2778</span>
                    </div>
                    <div className="flex items-center justify-between py-2.5">
                      <span className="text-[13px] font-semibold text-slate-700">Web</span>
                      <span className="text-[15px] font-bold text-[#3B82F6]">1504</span>
                    </div>
                    <div className="flex items-center justify-between py-2.5">
                      <span className="text-[13px] font-semibold text-slate-700">Call</span>
                      <span className="text-[15px] font-bold text-[#3B82F6]">1274</span>
                    </div>
                  </div>
                </div>

                {/* 2. Follow Ups Card */}
                <div className="bg-white border border-slate-200/90 rounded-[20px] p-5 shadow-2xs flex flex-col justify-between hover:shadow-md transition-all">
                  <h2 className="text-[14px] font-bold text-slate-800 mb-4">Follow Ups</h2>
                  <div className="flex flex-col divide-y divide-slate-100">
                    <div className="flex items-center justify-between py-2.5">
                      <span className="text-[13px] font-semibold text-slate-700">Followup Due</span>
                      <span className="text-[15px] font-bold text-[#2563EB]">2</span>
                    </div>
                    <div className="flex items-center justify-between py-2.5">
                      <span className="text-[13px] font-semibold text-slate-700">Followup Today</span>
                      <span className="text-[15px] font-bold text-[#3B82F6]">0</span>
                    </div>
                  </div>
                </div>

                {/* 3. Lead Type Card */}
                <div className="bg-white border border-slate-200/90 rounded-[20px] p-5 shadow-2xs flex flex-col justify-between hover:shadow-md transition-all max-h-[200px]">
                  <h2 className="text-[14px] font-bold text-slate-800 mb-2">Lead Type</h2>
                  <div className="flex flex-col divide-y divide-slate-100 overflow-y-auto custom-scrollbar max-h-[130px] pr-1">
                    <div className="flex items-center justify-between py-2">
                      <span className="text-[13px] font-semibold text-slate-700">Sell pre owned</span>
                      <span className="text-[15px] font-bold text-[#3B82F6]">391</span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <span className="text-[13px] font-semibold text-slate-700">Service</span>
                      <span className="text-[15px] font-bold text-[#3B82F6]">352</span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <span className="text-[13px] font-semibold text-slate-700">Finance</span>
                      <span className="text-[15px] font-bold text-[#3B82F6]">373</span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <span className="text-[13px] font-semibold text-slate-700">Shop pre owned</span>
                      <span className="text-[15px] font-bold text-[#3B82F6]">1660</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* ------------------------------------------------------------------- */}
              {/* SECTION 2: DISTRIBUTION BY SOURCES                                 */}
              {/* ------------------------------------------------------------------- */}
              <div className="flex flex-col gap-3 mt-2">
                <h2 className="text-[15px] font-bold text-slate-800">Distribution By Sources</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  
                  {/* Hyperlocal Card */}
                  <div className="bg-white border border-slate-200/90 rounded-[20px] p-5 shadow-2xs flex flex-col justify-between hover:shadow-md transition-all h-[240px]">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-2">
                      <span className="text-[13.5px] font-bold text-slate-800">Hyperlocal</span>
                      <span className="text-[15px] font-bold text-[#2563EB]">1773</span>
                    </div>
                    <div className="flex flex-col gap-2 overflow-y-auto custom-scrollbar pr-1 flex-1">
                      <div className="flex items-center justify-between text-[12.5px] font-semibold text-slate-600">
                        <span>Call Enquiry</span>
                        <span className="text-slate-900 font-bold">8</span>
                      </div>
                      <div className="flex items-center justify-between text-[12.5px] font-semibold text-slate-600">
                        <span>Uncategorized</span>
                        <span className="text-slate-900 font-bold">1632</span>
                      </div>
                      <div className="flex items-center justify-between text-[12.5px] font-semibold text-slate-600">
                        <span>Sell Pre Owned Car</span>
                        <span className="text-slate-900 font-bold">20</span>
                      </div>
                      <div className="flex items-center justify-between text-[12.5px] font-semibold text-slate-600">
                        <span>Value Appraisal</span>
                        <span className="text-slate-900 font-bold">17</span>
                      </div>
                    </div>
                  </div>

                  {/* Facebook Card */}
                  <div className="bg-white border border-slate-200/90 rounded-[20px] p-5 shadow-2xs flex flex-col justify-between hover:shadow-md transition-all h-[240px]">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-2">
                      <span className="text-[13.5px] font-bold text-slate-800">Facebook</span>
                      <span className="text-[15px] font-bold text-[#2563EB]">337</span>
                    </div>
                    <div className="flex flex-col gap-2 flex-1">
                      <div className="flex items-center justify-between text-[12.5px] font-semibold text-slate-600">
                        <span>Facebook Leadgen</span>
                        <span className="text-slate-900 font-bold">337</span>
                      </div>
                    </div>
                  </div>

                  {/* Online Booking Card */}
                  <div className="bg-white border border-slate-200/90 rounded-[20px] p-5 shadow-2xs flex flex-col justify-between hover:shadow-md transition-all h-[240px]">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-2">
                      <span className="text-[13.5px] font-bold text-slate-800">Online Booking</span>
                      <span className="text-[15px] font-bold text-[#2563EB]">1</span>
                    </div>
                    <div className="flex flex-col gap-2 flex-1">
                      <div className="flex items-center justify-between text-[12.5px] font-semibold text-slate-600">
                        <span>Aggregators</span>
                        <span className="text-slate-900 font-bold">1</span>
                      </div>
                    </div>
                  </div>

                  {/* Website Card */}
                  <div className="bg-white border border-slate-200/90 rounded-[20px] p-5 shadow-2xs flex flex-col justify-between hover:shadow-md transition-all h-[240px]">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-2">
                      <span className="text-[13.5px] font-bold text-slate-800">Website</span>
                      <span className="text-[15px] font-bold text-[#2563EB]">336</span>
                    </div>
                    <div className="flex flex-col gap-2 flex-1">
                      <div className="flex items-center justify-between text-[12.5px] font-semibold text-slate-600">
                        <span>Enquire Now</span>
                        <span className="text-slate-900 font-bold">336</span>
                      </div>
                    </div>
                  </div>

                </div>

                {/* View More Link */}
                <div className="flex items-center justify-center my-1">
                  <button
                    onClick={() => {
                      setShowMoreSources(!showMoreSources);
                      showToast(showMoreSources ? 'Collapsed sources list' : 'Expanded additional traffic sources');
                    }}
                    className="text-[13px] font-semibold text-[#3B82F6] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>{showMoreSources ? 'View Less' : 'View More'}</span>
                    <ChevronDown size={14} className={`transition-transform ${showMoreSources ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              </div>

              {/* ------------------------------------------------------------------- */}
              {/* SECTION 3: DISTRIBUTION BY STAGES                                  */}
              {/* ------------------------------------------------------------------- */}
              <div className="flex flex-col gap-3 mt-1">
                <h2 className="text-[15px] font-bold text-slate-800">Distribution By Stages</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  
                  {/* Closed Card */}
                  <div className="bg-white border border-slate-200/90 rounded-[20px] p-5 shadow-2xs flex flex-col justify-between hover:shadow-md transition-all h-[220px]">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-2">
                      <span className="text-[13.5px] font-bold text-slate-800">Closed</span>
                      <span className="text-[15px] font-bold text-[#2563EB]">2579</span>
                    </div>
                    <div className="flex flex-col gap-2 overflow-y-auto custom-scrollbar pr-1 flex-1">
                      <div className="flex items-center justify-between text-[12.5px] font-semibold text-slate-600">
                        <span>Lost</span>
                        <span className="text-slate-900 font-bold">140</span>
                      </div>
                      <div className="flex items-center justify-between text-[12.5px] font-semibold text-slate-600">
                        <span>Duplicate</span>
                        <span className="text-slate-900 font-bold">2</span>
                      </div>
                      <div className="flex items-center justify-between text-[12.5px] font-semibold text-slate-600">
                        <span>Qualified & Assigned</span>
                        <span className="text-slate-900 font-bold">2435</span>
                      </div>
                      <div className="flex items-center justify-between text-[12.5px] font-semibold text-slate-600">
                        <span>Junk</span>
                        <span className="text-slate-900 font-bold">2</span>
                      </div>
                    </div>
                  </div>

                  {/* New Card */}
                  <div className="bg-white border border-slate-200/90 rounded-[20px] p-5 shadow-2xs flex flex-col justify-between hover:shadow-md transition-all h-[220px]">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-2">
                      <span className="text-[13.5px] font-bold text-slate-800">New</span>
                      <span className="text-[15px] font-bold text-[#2563EB]">199</span>
                    </div>
                    <div className="flex flex-col gap-2 flex-1">
                      <div className="flex items-center justify-between text-[12.5px] font-semibold text-slate-600">
                        <span>Open</span>
                        <span className="text-slate-900 font-bold">199</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* ------------------------------------------------------------------- */}
              {/* SECTION 4: DISTRIBUTION BY LEAD AGE                                */}
              {/* ------------------------------------------------------------------- */}
              <div className="flex flex-col gap-3 mt-1">
                <h2 className="text-[15px] font-bold text-slate-800">Distribution By Lead Age</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  
                  {/* 1 day old */}
                  <div className="bg-white border border-slate-200/90 rounded-[20px] p-4.5 shadow-2xs flex items-center justify-between hover:shadow-md transition-all">
                    <span className="text-[13.5px] font-semibold text-slate-700">1 day old</span>
                    <span className="text-[16px] font-bold text-[#2563EB]">1</span>
                  </div>

                  {/* 3 day old */}
                  <div className="bg-white border border-slate-200/90 rounded-[20px] p-4.5 shadow-2xs flex items-center justify-between hover:shadow-md transition-all">
                    <span className="text-[13.5px] font-semibold text-slate-700">3 day old</span>
                    <span className="text-[16px] font-bold text-[#2563EB]">0</span>
                  </div>

                  {/* 5 day old */}
                  <div className="bg-white border border-slate-200/90 rounded-[20px] p-4.5 shadow-2xs flex items-center justify-between hover:shadow-md transition-all">
                    <span className="text-[13.5px] font-semibold text-slate-700">5 day old</span>
                    <span className="text-[16px] font-bold text-[#2563EB]">0</span>
                  </div>

                  {/* More than 7 days */}
                  <div className="bg-white border border-slate-200/90 rounded-[20px] p-4.5 shadow-2xs flex items-center justify-between hover:shadow-md transition-all">
                    <span className="text-[13.5px] font-semibold text-slate-700">More than 7 days</span>
                    <span className="text-[16px] font-bold text-[#2563EB]">788</span>
                  </div>

                </div>
              </div>

              {/* ------------------------------------------------------------------- */}
              {/* SECTION 5: CALL STATUS                                              */}
              {/* ------------------------------------------------------------------- */}
              <div className="flex flex-col gap-3 mt-1 pb-10">
                <h2 className="text-[15px] font-bold text-slate-800">Call Status</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  
                  {/* Answered */}
                  <div className="bg-white border border-slate-200/90 rounded-[20px] p-4.5 shadow-2xs flex items-center justify-between hover:shadow-md transition-all">
                    <span className="text-[13.5px] font-semibold text-slate-700">Answered</span>
                    <span className="text-[16px] font-bold text-[#2563EB]">875</span>
                  </div>

                  {/* Ivr drop */}
                  <div className="bg-white border border-slate-200/90 rounded-[20px] p-4.5 shadow-2xs flex items-center justify-between hover:shadow-md transition-all">
                    <span className="text-[13.5px] font-semibold text-slate-700">Ivr drop</span>
                    <span className="text-[16px] font-bold text-[#2563EB]">2</span>
                  </div>

                  {/* Uncategorized */}
                  <div className="bg-white border border-slate-200/90 rounded-[20px] p-4.5 shadow-2xs flex items-center justify-between hover:shadow-md transition-all">
                    <span className="text-[13.5px] font-semibold text-slate-700">Uncategorized</span>
                    <span className="text-[16px] font-bold text-[#2563EB]">2</span>
                  </div>

                  {/* Missed */}
                  <div className="bg-white border border-slate-200/90 rounded-[20px] p-4.5 shadow-2xs flex items-center justify-between hover:shadow-md transition-all">
                    <span className="text-[13.5px] font-semibold text-slate-700">Missed</span>
                    <span className="text-[16px] font-bold text-[#2563EB]">395</span>
                  </div>

                </div>
              </div>

            </div>
          ) : (
            /* SUB-VIEW FOR LEADS, FOLLOWUPS, LEAD LISTING, OPEN LEADS */
            <div className="bg-white border border-slate-200 rounded-[24px] p-6 shadow-2xs flex flex-col gap-4 animate-fade-in max-w-[1600px] mx-auto">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-[20px] font-bold text-slate-900 capitalize">{activeSidebarItem.replace('-', ' ')}</h2>
                  <p className="text-[12.5px] text-slate-500 font-semibold mt-0.5">Manage and track Mint360 {activeSidebarItem} records.</p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="relative w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder={`Search ${activeSidebarItem}...`}
                      value={tableSearch}
                      onChange={(e) => setTableSearch(e.target.value)}
                      className="w-full h-9 pl-9 pr-3 rounded-xl border border-slate-200 text-[12.5px] font-semibold text-slate-800 outline-none focus:border-amber-500 transition-all"
                    />
                  </div>

                  <button
                    onClick={() => showToast(`Added new item to ${activeSidebarItem}`)}
                    className="h-9 px-4 rounded-xl bg-amber-500 text-white text-[12.5px] font-bold hover:bg-amber-600 transition-all cursor-pointer shadow-xs flex items-center gap-1.5"
                  >
                    <Plus size={15} />
                    <span>Create Record</span>
                  </button>
                </div>
              </div>

              {/* Mock Lead Management Table */}
              <div className="overflow-x-auto custom-scrollbar border border-slate-200/80 rounded-xl mt-2">
                <table className="w-full border-collapse text-left text-[12.5px]">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-black text-slate-700 uppercase tracking-wider">
                      <th className="py-3.5 px-4">Lead ID</th>
                      <th className="py-3.5 px-4">Customer Name</th>
                      <th className="py-3.5 px-4">Source</th>
                      <th className="py-3.5 px-4">Type</th>
                      <th className="py-3.5 px-4">Stage</th>
                      <th className="py-3.5 px-4">Age</th>
                      <th className="py-3.5 px-4">Call Status</th>
                      <th className="py-3.5 px-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-semibold text-slate-700">
                    {[
                      { id: 'LD-9021', name: 'Rahul Sharma', source: 'Hyperlocal', type: 'Sell pre owned', stage: 'Qualified & Assigned', age: '1 day old', status: 'Answered' },
                      { id: 'LD-9022', name: 'Ananya Verma', source: 'Facebook', type: 'Service', stage: 'Open', age: '3 day old', status: 'Missed' },
                      { id: 'LD-9023', name: 'Vikram Singh', source: 'Website', type: 'Finance', stage: 'New', age: '5 day old', status: 'Answered' },
                      { id: 'LD-9024', name: 'Pooja Mehta', source: 'Online Booking', type: 'Shop pre owned', stage: 'Closed', age: 'More than 7 days', status: 'Ivr drop' },
                      { id: 'LD-9025', name: 'Karan Patel', source: 'Hyperlocal', type: 'Sell pre owned', stage: 'Qualified & Assigned', age: '1 day old', status: 'Answered' },
                    ].map(row => (
                      <tr key={row.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-3.5 px-4 font-bold text-amber-600">{row.id}</td>
                        <td className="py-3.5 px-4 font-bold text-slate-900">{row.name}</td>
                        <td className="py-3.5 px-4 text-slate-600">{row.source}</td>
                        <td className="py-3.5 px-4 text-slate-600">{row.type}</td>
                        <td className="py-3.5 px-4">
                          <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${
                            row.stage === 'Closed' ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'
                          }`}>
                            {row.stage}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-slate-600">{row.age}</td>
                        <td className="py-3.5 px-4 font-bold text-slate-800">{row.status}</td>
                        <td className="py-3.5 px-4">
                          <button
                            onClick={() => showToast(`Opening details for ${row.id}`)}
                            className="text-amber-600 hover:underline font-bold text-[12px] cursor-pointer"
                          >
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </main>
      </div>

    </div>
  );
}
