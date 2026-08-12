import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  Search, 
  Download, 
  RefreshCw, 
  ChevronUp, 
  ChevronDown, 
  ChevronLeft,
  ChevronRight,
  Store, 
  Instagram, 
  Link, 
  Activity,
  FileCheck,
  ListFilter,
  Check,
  X
} from 'lucide-react';

interface Account {
  sNo: number;
  outletName: string;
  outletCode: string;
  zone: string;
  region: string;
  franchiseName: string;
  instagramId: string;
  facebookId: string;
  status: 'Active' | 'Inactive';
}

interface AccountsViewProps {
  setToast: (toast: { message: string; type: 'success' | 'info' | 'error' } | null) => void;
}

const baseAccounts: Account[] = [
  { sNo: 1, outletName: 'North Automotive Carytown', outletCode: 'T12162', zone: 'SOUTH', region: 'VIRGINIA', franchiseName: 'North Automotive', instagramId: '', facebookId: '', status: 'Active' },
  { sNo: 2, outletName: 'North Automotive Westwood', outletCode: '12162', zone: 'WEST', region: 'CALIFORNIA', franchiseName: 'North Automotive', instagramId: '17841480238549715', facebookId: '', status: 'Active' },
  { sNo: 3, outletName: 'Vegas Motor Midtown', outletCode: 'C12746', zone: 'SOUTH', region: 'TEXAS', franchiseName: 'Vegas Motor', instagramId: '17841479923956374', facebookId: '', status: 'Active' },
  { sNo: 4, outletName: 'Kin Automotive Wynwood', outletCode: 'U12382', zone: 'SOUTH', region: 'FLORIDA', franchiseName: 'Kin Automotive', instagramId: '17841479803146910', facebookId: '', status: 'Active' },
  { sNo: 5, outletName: 'Kin Automotive Allentown', outletCode: 'C12382', zone: 'EAST', region: 'NEW YORK', franchiseName: 'Kin Automotive', instagramId: '17841480594042729', facebookId: '', status: 'Active' },
  { sNo: 6, outletName: 'Highway Motor Lincoln Park', outletCode: 'C12426', zone: 'NORTH', region: 'ILLINOIS', franchiseName: 'Highway Motors', instagramId: '17841480234860652', facebookId: '', status: 'Active' },
  { sNo: 7, outletName: 'Highway Motor Buckhead', outletCode: 'A12426', zone: 'SOUTH', region: 'GEORGIA', franchiseName: 'Highway Motors', instagramId: '17841479993252990', facebookId: '', status: 'Active' },
  { sNo: 8, outletName: 'Kin Automotive Fishtown', outletCode: 'T12382', zone: 'EAST', region: 'PENNSYLVANIA', franchiseName: 'Kin Automotive', instagramId: '17841480475334246', facebookId: '', status: 'Active' },
  { sNo: 9, outletName: 'Highway Motors Tremont', outletCode: 'B12426', zone: 'NORTH', region: 'OHIO', franchiseName: 'Highway Motors', instagramId: '', facebookId: '', status: 'Active' },
  { sNo: 10, outletName: 'Highway Motors Mesa', outletCode: '12426', zone: 'WEST', region: 'ARIZONA', franchiseName: 'Highway Motors', instagramId: '17841480007381048', facebookId: '', status: 'Active' },
  { sNo: 11, outletName: 'North Automotive Ballantyne', outletCode: 'J12162', zone: 'SOUTH', region: 'NORTH CAROLINA', franchiseName: 'North Automotive', instagramId: '17841480328102057', facebookId: '', status: 'Active' }
];

// Dynamically generate a larger dataset of 50 outlets to demonstrate paginated scrolling
const mockAccounts: Account[] = Array.from({ length: 50 }, (_, idx) => {
  const base = baseAccounts[idx % baseAccounts.length];
  const sNo = idx + 1;
  const status = sNo % 10 === 0 ? 'Inactive' : 'Active';
  
  if (idx < baseAccounts.length) {
    return {
      ...base,
      status
    };
  }

  // Create variations in names and codes
  const suffix = ` ${Math.floor(idx / baseAccounts.length) + 1}`;
  let outletName = base.outletName;
  // Modify names to sound like real outlet branches
  if (base.outletName.includes('Westwood')) outletName = base.outletName.replace('Westwood', `Westwood ${suffix}`);
  else if (base.outletName.includes('Carytown')) outletName = base.outletName.replace('Carytown', `Carytown ${suffix}`);
  else if (base.outletName.includes('Midtown')) outletName = base.outletName.replace('Midtown', `Midtown ${suffix}`);
  else if (base.outletName.includes('Wynwood')) outletName = base.outletName.replace('Wynwood', `Wynwood ${suffix}`);
  else if (base.outletName.includes('Allentown')) outletName = base.outletName.replace('Allentown', `Allentown ${suffix}`);
  else if (base.outletName.includes('Lincoln Park')) outletName = base.outletName.replace('Lincoln Park', `Lincoln Park ${suffix}`);
  else if (base.outletName.includes('Buckhead')) outletName = base.outletName.replace('Buckhead', `Buckhead ${suffix}`);
  else if (base.outletName.includes('Fishtown')) outletName = base.outletName.replace('Fishtown', `Fishtown ${suffix}`);
  else if (base.outletName.includes('Tremont')) outletName = base.outletName.replace('Tremont', `Tremont ${suffix}`);
  else if (base.outletName.includes('Mesa')) outletName = base.outletName.replace('Mesa', `Mesa ${suffix}`);
  else if (base.outletName.includes('Ballantyne')) outletName = base.outletName.replace('Ballantyne', `Ballantyne ${suffix}`);
  else outletName = `${base.outletName} ${suffix}`;

  const outletCode = `${base.outletCode.charAt(0) || 'K'}${10000 + sNo * 17}`;
  let instagramId = base.instagramId;
  if (instagramId) {
    instagramId = String(Number(base.instagramId) + sNo);
  }

  return {
    sNo,
    outletName,
    outletCode,
    zone: base.zone,
    region: base.region,
    franchiseName: base.franchiseName,
    instagramId,
    facebookId: base.facebookId,
    status
  };
});

type SortKey = keyof Account;
type SortDirection = 'asc' | 'desc';

function QuickFilter({ label, options, selected = [], onChange = () => {} }: { label: string, options: string[], selected?: string[], onChange?: (selected: string[]) => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleOption = (option: string) => {
    const next = selected.includes(option) ? selected.filter(o => o !== option) : [...selected, option];
    onChange(next);
  };

  return (
    <div className={`relative ${isOpen ? 'z-50' : 'z-20'} font-sans`} ref={ref}>
      <button 
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`flex h-[40px] items-center justify-between gap-2 px-3.5 rounded-xl border text-[13px] font-medium transition-all cursor-pointer select-none ${
          selected.length > 0 
            ? 'bg-blue-50/90 border-blue-300 text-blue-700 shadow-2xs' 
            : 'bg-white border-slate-200/80 text-slate-800 hover:bg-slate-50/80 hover:border-slate-300'
        }`}
      >
        <span>{label}</span>
        {selected.length > 0 && (
          <span className="flex items-center justify-center w-4 h-4 rounded-full bg-blue-600 text-white text-[10px] font-bold">
            {selected.length}
          </span>
        )}
        <ChevronDown size={14} className={`text-slate-400 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-primary' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 min-w-[220px] bg-white border border-slate-200/90 shadow-2xl shadow-slate-900/10 rounded-[24px] overflow-hidden z-50 animate-scale-in">
          {/* Header */}
          <div className="px-5 pt-4 pb-3 border-b border-slate-100/90 flex items-center justify-between">
            <span className="text-[12px] font-semibold uppercase text-[#8E9CB2] tracking-wider block">
              {label}
            </span>
            {selected.length > 0 && (
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); onChange([]); }}
                className="text-[11px] font-semibold text-rose-500 hover:underline cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* Options List */}
          <div className="p-3 flex flex-col gap-0.5 max-h-[240px] overflow-y-auto custom-scrollbar">
            {options.map(option => {
              const isChecked = selected.includes(option);
              return (
                <label 
                  key={option} 
                  className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-slate-50 cursor-pointer select-none transition-colors"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span className="text-[14px] font-medium text-slate-800">{option}</span>
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={isChecked}
                    onChange={() => toggleOption(option)}
                  />
                  <div className={`w-5 h-5 rounded-[6px] border flex items-center justify-center transition-all ${
                    isChecked 
                      ? 'bg-[#1867FF] border-[#1867FF] text-white shadow-2xs' 
                      : 'border-slate-300 bg-white hover:border-slate-400'
                  }`}>
                    {isChecked && <Check size={13} strokeWidth={3} />}
                  </div>
                </label>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function AccountsView({ setToast }: AccountsViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);

  // Filter states
  const [zoneFilter, setZoneFilter] = useState<string[]>([]);
  const [regionFilter, setRegionFilter] = useState<string[]>([]);
  const [franchiseFilter, setFranchiseFilter] = useState<string[]>([]);
  const [statusFilter, setStatusFilter] = useState<string[]>([]);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  
  // Pagination state: Default page size is 25 as requested
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);
  const [isPageDropdownOpen, setIsPageDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Sorting state
  const [sortKey, setSortKey] = useState<SortKey>('sNo');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  // Click outside to close page size options dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsPageDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Reset current page when query or filter or sort configuration updates
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, zoneFilter, regionFilter, franchiseFilter, statusFilter, sortKey, sortDirection]);

  // Sync dealer simulation handler
  const handleSyncDealer = () => {
    if (isSyncing) return;
    setIsSyncing(true);
    setToast({ message: 'Initializing synchronization with dealer databases...', type: 'info' });
    
    setTimeout(() => {
      setIsSyncing(false);
      setToast({ message: 'Dealer data synced successfully. 50 outlets validated.', type: 'success' });
    }, 1500);
  };

  // Sort toggle handler
  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  };

  // CSV download handler (downloads all matching records)
  const handleDownloadCSV = () => {
    try {
      const headers = ['S.No', 'Outlet Name', 'Outlet Code', 'Zone', 'Region', 'Franchise name', 'Instagram ID', 'Facebook ID', 'Status'];
      const rows = processedAccounts.map(a => [
        a.sNo,
        `"${a.outletName}"`,
        `"${a.outletCode}"`,
        `"${a.zone}"`,
        `"${a.region}"`,
        `"${a.franchiseName}"`,
        `"${a.instagramId}"`,
        `"${a.facebookId}"`,
        `"${a.status}"`
      ]);

      const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', `Glocal360_Accounts_Export_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setToast({ message: `Accounts list CSV (${processedAccounts.length} rows) downloaded successfully`, type: 'success' });
    } catch (error) {
      setToast({ message: 'Failed to generate accounts CSV export', type: 'error' });
    }
  };

  // Filter & sort full mock accounts list
  const processedAccounts = useMemo(() => {
    let result = [...mockAccounts];

    // Search query filtering
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(item => 
        item.outletName.toLowerCase().includes(query) ||
        item.outletCode.toLowerCase().includes(query) ||
        item.zone.toLowerCase().includes(query) ||
        item.region.toLowerCase().includes(query) ||
        item.franchiseName.toLowerCase().includes(query) ||
        item.instagramId.includes(query) ||
        item.facebookId.includes(query)
      );
    }

    // Zone filter
    if (zoneFilter.length > 0) {
      result = result.filter(item => zoneFilter.includes(item.zone));
    }

    // Region filter
    if (regionFilter.length > 0) {
      result = result.filter(item => regionFilter.includes(item.region));
    }

    // Franchise filter
    if (franchiseFilter.length > 0) {
      result = result.filter(item => franchiseFilter.includes(item.franchiseName));
    }

    // Status filter
    if (statusFilter.length > 0) {
      result = result.filter(item => statusFilter.includes(item.status));
    }

    // Sorting logic
    result.sort((a, b) => {
      let valA = a[sortKey];
      let valB = b[sortKey];

      // Convert to string for alphabetical sort if string type
      if (typeof valA === 'string' && typeof valB === 'string') {
        return sortDirection === 'asc' 
          ? valA.localeCompare(valB) 
          : valB.localeCompare(valA);
      }
      
      // Fallback numerical sort
      if (typeof valA === 'number' && typeof valB === 'number') {
        return sortDirection === 'asc' ? valA - valB : valB - valA;
      }

      return 0;
    });

    return result;
  }, [searchQuery, zoneFilter, regionFilter, franchiseFilter, statusFilter, sortKey, sortDirection]);

  // Paginated/Sliced subset currently displayed in the list
  const visibleAccounts = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return processedAccounts.slice(start, start + pageSize);
  }, [processedAccounts, currentPage, pageSize]);

  // Calculate total pages
  const totalPages = useMemo(() => {
    return Math.ceil(processedAccounts.length / pageSize);
  }, [processedAccounts, pageSize]);

  // Dynamic summary stats (from full generated list)
  const stats = useMemo(() => {
    const totalOutlets = mockAccounts.length;
    const connectedInsta = mockAccounts.filter(a => a.instagramId.trim() !== '').length;
    const activeOutlets = mockAccounts.filter(a => a.status === 'Active').length;
    const inactiveOutlets = mockAccounts.filter(a => a.status === 'Inactive').length;
    return { totalOutlets, connectedInsta, activeOutlets, inactiveOutlets };
  }, []);

  const renderSortIcon = (key: SortKey) => {
    if (sortKey !== key) return null;
    return sortDirection === 'asc' 
      ? <ChevronUp className="w-3.5 h-3.5 text-primary ml-1" />
      : <ChevronDown className="w-3.5 h-3.5 text-primary ml-1" />;
  };

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-bg-page overflow-hidden font-sans">
      
      {/* ─── Header ───────────────────────────────────────────────────────────── */}
      <header className="h-[72px] px-8 flex items-center justify-between bg-white shrink-0 border-b border-border-default z-20 relative select-none">
        <h1 className="text-[20px] font-medium tracking-tight">Accounts</h1>
        
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleDownloadCSV}
            className="flex h-10 items-center gap-2 border border-border-default bg-white px-4 rounded-xl text-[12.5px] font-semibold text-text-secondary hover:bg-bg-surface-secondary shadow-sm cursor-pointer transition-all active:scale-[0.98]"
            title="Download CSV report"
          >
            <Download size={14} className="text-text-tertiary" />
            <span>Download</span>
          </button>
          
          <button
            type="button"
            onClick={handleSyncDealer}
            disabled={isSyncing}
            className="flex h-10 items-center gap-2 bg-primary hover:bg-primary-dark text-white px-4 rounded-xl text-[12.5px] font-semibold shadow-sm cursor-pointer transition-all disabled:opacity-75 disabled:cursor-not-allowed active:scale-[0.98]"
            title="Synchronize databases"
          >
            <RefreshCw size={14} className={`text-white/80 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>{isSyncing ? 'Syncing...' : 'Sync Dealer'}</span>
          </button>
        </div>
      </header>

      {/* ─── Stats Strip banner ───────────────────────────────────────────────── */}
      <div className="bg-white px-8 py-5 shrink-0 border-b border-border-default/50 select-none">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          
          {/* Total Outlets */}
          <div className="flex items-center gap-4 rounded-[20px] bg-primary-container p-5 border border-transparent">
            <div className="flex items-center justify-center w-11 h-11 rounded-full bg-white text-primary shrink-0 shadow-sm">
              <Store className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-[11.5px] font-bold text-text-secondary uppercase tracking-wider leading-none">Total Outlets</span>
              <span className="text-[26px] font-black text-text-primary mt-1.5 leading-none">{stats.totalOutlets}</span>
            </div>
          </div>

          {/* Connected Instagram IDs */}
          <div className="flex items-center gap-4 rounded-[20px] bg-[#FFF0F6] p-5 border border-transparent">
            <div className="flex items-center justify-center w-11 h-11 rounded-full bg-white text-[#D0176F] shrink-0 shadow-sm">
              <Instagram className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-[11.5px] font-bold text-text-secondary uppercase tracking-wider leading-none">Connected Instagram</span>
              <span className="text-[26px] font-black text-text-primary mt-1.5 leading-none">{stats.connectedInsta} <span className="text-xs font-semibold text-text-tertiary">/ {stats.totalOutlets}</span></span>
            </div>
          </div>

          {/* Active status */}
          <div className="flex items-center gap-4 rounded-[20px] bg-success-container/70 p-5 border border-transparent">
            <div className="flex items-center justify-center w-11 h-11 rounded-full bg-white text-success-dark shrink-0 shadow-sm">
              <Activity className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-[11.5px] font-bold text-text-secondary uppercase tracking-wider leading-none">Active Connections</span>
              <span className="text-[26px] font-black text-text-primary mt-1.5 leading-none">{stats.activeOutlets}</span>
            </div>
          </div>

          {/* Inactive status */}
          <div className="flex items-center gap-4 rounded-[20px] bg-bg-surface-secondary p-5 border border-border-default/50">
            <div className="flex items-center justify-center w-11 h-11 rounded-full bg-white text-text-tertiary shrink-0 shadow-sm">
              <Activity className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-[11.5px] font-bold text-text-secondary uppercase tracking-wider leading-none">Inactive Connections</span>
              <span className="text-[26px] font-black text-text-primary mt-1.5 leading-none">{stats.inactiveOutlets}</span>
            </div>
          </div>

        </div>
      </div>

      {/* ─── Main Content Workspace ───────────────────────────────────────────── */}
      <div className="flex-1 overflow-hidden p-8 flex flex-col gap-6 min-h-0">
        
        {/* Search & Quick Filter Bar */}
        <div className="flex flex-col gap-3 shrink-0 select-none">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative flex-1 min-w-[240px]">
              <input
                type="text"
                placeholder="Search accounts by name, code, region, franchise or social IDs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-11 pl-11 pr-4 bg-white border border-border-default rounded-xl text-[13px] font-medium placeholder-text-tertiary focus:border-primary focus:outline-none transition-all shadow-sm"
              />
              <Search className="w-4 h-4 text-text-tertiary absolute left-4 top-1/2 -translate-y-1/2" />
            </div>

            {/* Quick Filter Pills */}
            <div className="flex items-center gap-2.5 flex-wrap">
              <QuickFilter
                label="Zone"
                options={['SOUTH', 'WEST', 'EAST', 'NORTH']}
                selected={zoneFilter}
                onChange={setZoneFilter}
              />
              <QuickFilter
                label="Region"
                options={['ARIZONA', 'CALIFORNIA', 'FLORIDA', 'GEORGIA', 'ILLINOIS', 'NEW YORK', 'NORTH CAROLINA', 'OHIO', 'PENNSYLVANIA', 'TEXAS', 'VIRGINIA']}
                selected={regionFilter}
                onChange={setRegionFilter}
              />
              <QuickFilter
                label="Franchise"
                options={['North Automotive', 'Vegas Motor', 'Kin Automotive', 'Highway Motors']}
                selected={franchiseFilter}
                onChange={setFranchiseFilter}
              />
              <QuickFilter
                label="Status"
                options={['Active', 'Inactive']}
                selected={statusFilter}
                onChange={setStatusFilter}
              />

              {/* ListFilter Button (Matching screenshot) */}
              <button
                type="button"
                onClick={() => setIsFilterDrawerOpen(true)}
                className={`flex items-center justify-center w-[38px] h-[38px] border rounded-xl shadow-sm cursor-pointer transition-all ${
                  isFilterDrawerOpen || zoneFilter.length > 0 || regionFilter.length > 0 || franchiseFilter.length > 0 || statusFilter.length > 0
                    ? 'bg-blue-50 border-blue-300 text-blue-700'
                    : 'bg-white border-border-default text-text-secondary hover:bg-bg-surface-secondary hover:border-slate-300'
                }`}
                title="Filter accounts"
              >
                <ListFilter size={16} />
              </button>

              {(zoneFilter.length > 0 || regionFilter.length > 0 || franchiseFilter.length > 0 || statusFilter.length > 0 || searchQuery.trim() !== '') && (
                <button 
                  type="button"
                  onClick={() => {
                    setZoneFilter([]);
                    setRegionFilter([]);
                    setFranchiseFilter([]);
                    setStatusFilter([]);
                    setSearchQuery('');
                  }}
                  className="text-[12px] font-semibold text-rose-600 hover:underline cursor-pointer ml-1"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Filter Drawer Side Panel */}
        {isFilterDrawerOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden font-sans">
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity" onClick={() => setIsFilterDrawerOpen(false)} />
            
            <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
              <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between">
                
                {/* Drawer Header */}
                <div className="px-6 py-5 border-b border-border-default flex items-center justify-between bg-white">
                  <div className="flex items-center gap-2.5">
                    <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-50 text-blue-600">
                      <ListFilter size={18} />
                    </div>
                    <div>
                      <h3 className="text-[16px] font-bold text-slate-800">Filter Accounts</h3>
                      <p className="text-[12px] text-slate-500 font-medium">Narrow down outlets by location or status</p>
                    </div>
                  </div>
                  <button 
                    type="button"
                    onClick={() => setIsFilterDrawerOpen(false)}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Drawer Body Options */}
                <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-6">
                  
                  {/* Zone Filter */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[11.5px] font-bold text-slate-500 uppercase tracking-wider">Zone</label>
                    <div className="flex flex-wrap gap-2">
                      {['SOUTH', 'WEST', 'EAST', 'NORTH'].map(z => {
                        const checked = zoneFilter.includes(z);
                        return (
                          <button
                            key={z}
                            type="button"
                            onClick={() => setZoneFilter(prev => prev.includes(z) ? prev.filter(x => x !== z) : [...prev, z])}
                            className={`px-3 py-1.5 rounded-xl border text-[12.5px] font-medium transition-all cursor-pointer ${
                              checked 
                                ? 'bg-blue-50 border-blue-300 text-blue-700 shadow-2xs' 
                                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            {z}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Status Filter */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[11.5px] font-bold text-slate-500 uppercase tracking-wider">Status</label>
                    <div className="flex flex-wrap gap-2">
                      {['Active', 'Inactive'].map(s => {
                        const checked = statusFilter.includes(s);
                        return (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setStatusFilter(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s])}
                            className={`px-3.5 py-1.5 rounded-xl border text-[12.5px] font-medium transition-all cursor-pointer ${
                              checked 
                                ? 'bg-blue-50 border-blue-300 text-blue-700 shadow-2xs' 
                                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            {s}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Franchise Filter */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[11.5px] font-bold text-slate-500 uppercase tracking-wider">Franchise Name</label>
                    <div className="flex flex-col gap-1.5">
                      {['North Automotive', 'Vegas Motor', 'Kin Automotive', 'Highway Motors'].map(f => {
                        const checked = franchiseFilter.includes(f);
                        return (
                          <label key={f} className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 border border-slate-100 cursor-pointer select-none">
                            <span className="text-[13px] font-medium text-slate-800">{f}</span>
                            <input 
                              type="checkbox"
                              checked={checked}
                              onChange={() => setFranchiseFilter(prev => prev.includes(f) ? prev.filter(x => x !== f) : [...prev, f])}
                              className="sr-only"
                            />
                            <div className={`w-5 h-5 rounded-[6px] border flex items-center justify-center transition-all ${
                              checked ? 'bg-[#1867FF] border-[#1867FF] text-white' : 'border-slate-300 bg-white'
                            }`}>
                              {checked && <Check size={13} strokeWidth={3} />}
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* Region Filter */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[11.5px] font-bold text-slate-500 uppercase tracking-wider">Region</label>
                    <div className="grid grid-cols-2 gap-2">
                      {['ARIZONA', 'CALIFORNIA', 'FLORIDA', 'GEORGIA', 'ILLINOIS', 'NEW YORK', 'NORTH CAROLINA', 'OHIO', 'PENNSYLVANIA', 'TEXAS', 'VIRGINIA'].map(r => {
                        const checked = regionFilter.includes(r);
                        return (
                          <button
                            key={r}
                            type="button"
                            onClick={() => setRegionFilter(prev => prev.includes(r) ? prev.filter(x => x !== r) : [...prev, r])}
                            className={`px-3 py-1.5 rounded-xl border text-[12px] font-medium transition-all text-left truncate cursor-pointer ${
                              checked 
                                ? 'bg-blue-50 border-blue-300 text-blue-700 shadow-2xs' 
                                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            {r}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                </div>

                {/* Drawer Footer Actions */}
                <div className="p-6 border-t border-border-default bg-slate-50 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setZoneFilter([]);
                      setRegionFilter([]);
                      setFranchiseFilter([]);
                      setStatusFilter([]);
                    }}
                    className="px-4 py-2.5 rounded-xl border border-slate-300 text-[13px] font-semibold text-slate-700 hover:bg-white transition-all cursor-pointer"
                  >
                    Clear All
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsFilterDrawerOpen(false)}
                    className="flex-1 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white text-[13px] font-bold transition-all shadow-sm cursor-pointer text-center"
                  >
                    Apply Filters
                  </button>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* High Fidelity Accounts Table Container */}
        <div className="flex-1 min-h-[350px] bg-white border border-border-default rounded-[20px] shadow-sm overflow-hidden flex flex-col">
          
          {/* Scroll container */}
          <div className="flex-1 overflow-auto">
            <table className="w-full border-collapse text-left min-w-[1000px]">
              
              {/* Table Header: Solid grey background matching the publisher approvals table */}
              <thead className="select-none sticky top-0 z-10 border-b border-border-default">
                <tr className="bg-bg-surface-secondary border-b border-border-default select-none text-[10.5px] font-bold text-text-tertiary uppercase tracking-widest">
                  {[
                    { key: 'sNo', label: 'S.No', width: 'w-12 text-center' },
                    { key: 'outletName', label: 'Outlet Name', width: 'w-64' },
                    { key: 'outletCode', label: 'Outlet Code', width: 'w-32' },
                    { key: 'zone', label: 'Zone', width: 'w-24' },
                    { key: 'region', label: 'Region', width: 'w-36' },
                    { key: 'franchiseName', label: 'Franchise name', width: 'w-48' },
                    { key: 'instagramId', label: 'Instagram ID', width: 'w-56' },
                    { key: 'facebookId', label: 'Facebook ID', width: 'w-48' },
                    { key: 'status', label: 'Status', width: 'w-28' }
                  ].map(col => (
                    <th 
                      key={col.key}
                      onClick={() => handleSort(col.key as SortKey)}
                      className={`${col.width} px-4 py-3 cursor-pointer hover:bg-border-default/50 transition-colors select-none bg-bg-surface-secondary align-middle`}
                    >
                      <div className={`flex items-center ${col.key === 'sNo' ? 'justify-center' : ''}`}>
                        <span>{col.label}</span>
                        {renderSortIcon(col.key as SortKey)}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              {/* Table Body */}
              <tbody>
                {visibleAccounts.length > 0 ? (
                  visibleAccounts.map(account => (
                    <tr 
                      key={account.sNo} 
                      className="group border-b border-border-default bg-white transition-colors hover:bg-bg-surface-secondary"
                    >
                      {/* Serial Number */}
                      <td className="px-4 py-3 text-center font-medium text-text-tertiary text-[12.5px] align-middle select-none">
                        {account.sNo}
                      </td>

                      {/* Outlet Name */}
                      <td className="px-4 py-3 text-[12.5px] font-medium text-text-secondary align-middle whitespace-nowrap">
                        {account.outletName}
                      </td>

                      {/* Outlet Code */}
                      <td className="px-4 py-3 text-[12.5px] font-mono font-bold text-text-secondary align-middle select-none">
                        {account.outletCode}
                      </td>

                      {/* Zone */}
                      <td className="px-4 py-3 text-[12.5px] font-medium text-text-secondary align-middle select-none">
                        {account.zone}
                      </td>

                      {/* Region */}
                      <td className="px-4 py-3 text-[12.5px] font-medium text-text-secondary align-middle select-none">
                        {account.region}
                      </td>

                      {/* Franchise Name */}
                      <td className="px-4 py-3 text-[12.5px] font-medium text-text-secondary align-middle">
                        {account.franchiseName}
                      </td>

                      {/* Instagram ID */}
                      <td className="px-4 py-3 text-[12.5px] font-mono text-text-secondary align-middle">
                        {account.instagramId ? (
                          <span className="flex items-center gap-1.5 text-primary font-bold">
                            <Instagram className="w-3.5 h-3.5 text-[#D0176F]" />
                            <span>{account.instagramId}</span>
                          </span>
                        ) : (
                          <span className="text-text-tertiary italic text-[11px] select-none">Not Linked</span>
                        )}
                      </td>

                      {/* Facebook ID */}
                      <td className="px-4 py-3 text-[12.5px] font-mono text-text-secondary align-middle">
                        {account.facebookId ? (
                          <span className="flex items-center gap-1.5 text-primary font-bold">
                            <Link className="w-3.5 h-3.5 text-[#1877F2]" />
                            <span>{account.facebookId}</span>
                          </span>
                        ) : (
                          <span className="text-text-tertiary italic text-[11px] select-none">Not Linked</span>
                        )}
                      </td>

                      {/* Status */}
                      <td className="px-4 py-3 align-middle select-none">
                        {account.status === 'Active' ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10.5px] font-bold border border-success-dark/15 bg-success-container text-success-dark leading-none">
                            <span className="w-1 h-1 rounded-full bg-success" />
                            <span>Active</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10.5px] font-bold border border-border-default bg-bg-surface-secondary text-text-tertiary leading-none">
                            <span className="w-1.5 h-1.5 rounded-full bg-text-tertiary" />
                            <span>Inactive</span>
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={9} className="py-24 text-center">
                      <div className="flex flex-col items-center justify-center text-text-tertiary select-none">
                        <div className="w-16 h-16 rounded-2xl bg-bg-surface-secondary flex items-center justify-center mb-4">
                          <FileCheck className="w-7 h-7 text-text-tertiary" />
                        </div>
                        <h3 className="text-[14.5px] font-bold text-text-primary">No matching accounts</h3>
                        <p className="text-[12px] text-text-tertiary mt-1">Try refining your search terms or clearing filters.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>
          
          {/* Table Footer: Interactive Pagination bar matching Approvals table */}
          <div className="h-16 px-6 border-t border-border-default flex items-center justify-between select-none shrink-0 bg-white text-[13px] font-medium text-text-secondary">
            
            {/* Left side: Item counter */}
            <span className="text-[11px] font-bold text-text-tertiary uppercase tracking-wider">
              Showing {processedAccounts.length > 0 ? (currentPage - 1) * pageSize + 1 : 0} – {Math.min(currentPage * pageSize, processedAccounts.length)} of {processedAccounts.length} outlets
            </span>

            {/* Right side: Pagination controls */}
            <div className="flex items-center gap-4 relative" ref={dropdownRef}>
              
              {/* Previous page chevron */}
              <button 
                type="button" 
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="w-8 h-8 flex items-center justify-center border border-border-default rounded-lg text-text-tertiary hover:bg-bg-surface-secondary disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition-colors bg-white shadow-sm"
                title="Previous Page"
              >
                <ChevronLeft size={16} />
              </button>

              {/* Active page indicator */}
              <span className="w-8 h-8 flex items-center justify-center border border-primary rounded-lg text-primary text-[12.5px] font-semibold bg-primary/5 shadow-sm">
                {currentPage}
              </span>

              {/* Next page chevron */}
              <button 
                type="button" 
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages || totalPages === 0}
                className="w-8 h-8 flex items-center justify-center border border-border-default rounded-lg text-text-tertiary hover:bg-bg-surface-secondary disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition-colors bg-white shadow-sm"
                title="Next Page"
              >
                <ChevronRight size={16} />
              </button>

              {/* Items per page selector dropdown */}
              <div className="relative">
                <button 
                  type="button"
                  onClick={() => setIsPageDropdownOpen(!isPageDropdownOpen)}
                  className="flex items-center gap-1.5 px-3 py-1.5 border border-border-default rounded-lg text-[12px] font-medium text-text-secondary bg-white hover:bg-bg-surface-secondary cursor-pointer transition-colors shadow-sm"
                >
                  <span>{pageSize} / page</span>
                  <ChevronDown size={14} className="text-text-tertiary" />
                </button>

                {/* Dropdown Menu */}
                {isPageDropdownOpen && (
                  <div className="absolute bottom-full right-0 mb-1 w-28 bg-white border border-border-default shadow-lg rounded-xl py-1 z-30 flex flex-col">
                    {[10, 25, 50].map(size => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => {
                          setPageSize(size);
                          setCurrentPage(1);
                          setIsPageDropdownOpen(false);
                        }}
                        className={`px-3 py-1.5 text-left text-[12px] font-medium hover:bg-bg-surface-secondary transition-colors cursor-pointer ${pageSize === size ? 'text-primary bg-primary-container/20 font-semibold' : 'text-text-secondary'}`}
                      >
                        {size} / page
                      </button>
                    ))}
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
