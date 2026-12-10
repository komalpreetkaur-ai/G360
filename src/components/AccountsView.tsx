import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  Search, 
  Download, 
  RefreshCw, 
  ChevronDown, 
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Store, 
  Instagram, 
  Facebook,
  Link, 
  Activity,
  FileCheck,
  ListFilter,
  Check,
  X
} from 'lucide-react';
import { SocionixSingleFilter } from './SocionixFilterDropdown';

export type InstagramStatus =
  | 'Blank'
  | 'ID not mapped'
  | 'Correct ID Mapped'
  | 'Incorrect ID Mapped'
  | 'Instagram Disconnected';

interface Account {
  sNo: number;
  outletName: string;
  outletCode: string;
  zone: string;
  region: string;
  franchiseName: string;
  instagramId: string;
  instagramStatus: InstagramStatus;
  facebookId: string;
  status: 'Active' | 'Inactive';
}

interface AccountsViewProps {
  setToast: (toast: { message: string; type: 'success' | 'info' | 'error' } | null) => void;
}

const baseAccounts: Omit<Account, 'instagramStatus'>[] = [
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

// Dynamically generate a dataset of 50 outlets divided equally across Facebook, Instagram, and Inactive (17 + 17 + 16 = 50)
const mockAccounts: Account[] = Array.from({ length: 50 }, (_, idx) => {
  const base = baseAccounts[idx % baseAccounts.length];
  const sNo = idx + 1;

  // Partition 50 outlets evenly: 17 Facebook (idx % 3 === 0), 17 Instagram (idx % 3 === 1), 16 Inactive (idx % 3 === 2)
  const bucket = idx % 3;
  const status: 'Active' | 'Inactive' = bucket === 2 ? 'Inactive' : 'Active';

  let outletName = base.outletName;
  if (idx >= baseAccounts.length) {
    const suffix = ` ${Math.floor(idx / baseAccounts.length) + 1}`;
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
  }

  const outletCode = idx < baseAccounts.length
    ? base.outletCode
    : `${base.outletCode.charAt(0) || 'K'}${10000 + sNo * 17}`;

  const facebookId = bucket === 0 ? String(1092837465000 + sNo * 13) : '';
  const instagramId = bucket === 1 ? String(17841480238549700 + sNo * 7) : '';
  const instagramStatus: InstagramStatus =
    bucket === 2
      ? 'Instagram Disconnected'
      : bucket === 1
      ? idx % 9 === 4
        ? 'Incorrect ID Mapped'
        : 'Correct ID Mapped'
      : idx % 6 === 0
      ? 'Blank'
      : 'ID not mapped';

  return {
    sNo,
    outletName,
    outletCode,
    zone: base.zone,
    region: base.region,
    franchiseName: base.franchiseName,
    instagramId,
    instagramStatus,
    facebookId,
    status
  };
});

type SortKey = keyof Account;
type SortDirection = 'asc' | 'desc';

function QuickFilter({ 
  label, 
  options, 
  selected = [], 
  onChange = () => {},
  className = '',
  alignRight = false
}: { 
  label: string; 
  options: string[]; 
  selected?: string[]; 
  onChange?: (selected: string[]) => void;
  className?: string;
  alignRight?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearch('');
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleOption = (option: string) => {
    const next = selected.includes(option) ? selected.filter(o => o !== option) : [...selected, option];
    onChange(next);
  };

  const filteredOptions = options.filter(opt =>
    opt.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={`relative ${isOpen ? 'z-50' : 'z-20'} font-sans ${className}`} ref={ref}>
      <button 
        type="button"
        onClick={() => {
          setSearch('');
          setIsOpen(!isOpen);
        }}
        className={`w-full flex h-[40px] items-center justify-between gap-2 px-3.5 rounded-xl border socionix-filter-font transition-all cursor-pointer select-none ${
          selected.length > 0 
            ? 'bg-blue-50/90 border-blue-300 text-blue-700 shadow-2xs' 
            : 'bg-white border-slate-200/80 text-slate-800 hover:bg-slate-50/80 hover:border-slate-300'
        }`}
      >
        <span className="truncate font-bold socionix-filter-font">{label}</span>
        <div className="flex items-center gap-1.5 shrink-0">
          {selected.length > 0 && (
            <span className="flex items-center justify-center w-4 h-4 rounded-full bg-blue-600 text-white text-[9.5px] font-bold">
              {selected.length}
            </span>
          )}
          <ChevronDown size={14} className={`text-slate-400 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-blue-600' : ''}`} />
        </div>
      </button>

      {isOpen && (
        <div className={`absolute top-full mt-2 ${alignRight ? 'right-0 left-auto' : 'left-0 right-auto'} min-w-[260px] max-w-[320px] w-max bg-white border border-slate-200/90 shadow-2xl shadow-slate-900/15 rounded-[24px] overflow-hidden z-50 animate-scale-in flex flex-col`}>
          {/* Header */}
          <div className="px-5 pt-4 pb-3 border-b border-slate-100/90 flex items-center justify-between bg-white shrink-0">
            <span className="text-[11px] font-extrabold uppercase text-[#8E9CB2] tracking-wider block">
              {label}
            </span>
            {selected.length > 0 && (
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); onChange([]); }}
                className="text-[11.5px] font-semibold text-rose-500 hover:underline cursor-pointer"
              >
                Clear ({selected.length})
              </button>
            )}
          </div>

          {/* Search Input for dropdowns with multiple options */}
          {options.length > 4 && (
            <div className="p-2.5 pb-1 border-b border-slate-100/80 bg-slate-50/50 shrink-0">
              <div className="relative">
                <input
                  type="text"
                  placeholder={`Search ${label.toLowerCase()}...`}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full h-8 pl-8 pr-3 bg-white border border-slate-200 rounded-lg text-[12px] font-medium text-slate-800 placeholder-slate-400 outline-none focus:border-blue-500 transition-all"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          )}

          {/* Options List */}
          <div className="p-2.5 flex flex-col gap-1 max-h-[220px] overflow-y-auto custom-scrollbar">
            {filteredOptions.length > 0 ? (
              filteredOptions.map(option => {
                const isChecked = selected.includes(option);
                return (
                  <label 
                    key={option} 
                    className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl cursor-pointer select-none transition-colors ${
                      isChecked ? 'bg-blue-50/70 hover:bg-blue-50' : 'hover:bg-slate-50'
                    }`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span className="text-[13px] font-medium text-slate-800 leading-snug break-words flex-1 pr-1">{option}</span>
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={isChecked}
                      onChange={() => toggleOption(option)}
                    />
                    <div className={`w-5 h-5 rounded-[6px] border flex items-center justify-center transition-all shrink-0 ${
                      isChecked 
                        ? 'bg-[#1867FF] border-[#1867FF] text-white shadow-2xs' 
                        : 'border-slate-300 bg-white hover:border-slate-400'
                    }`}>
                      {isChecked && <Check size={13} strokeWidth={3} />}
                    </div>
                  </label>
                );
              })
            ) : (
              <div className="py-4 text-center text-[12.5px] text-slate-400 font-medium">
                No matching options found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function AccountsView({ setToast }: AccountsViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);

  // Filter states matching exact Account screen filters
  const [categoryFilter, setCategoryFilter] = useState<string[]>([]);
  const [zoneFilter, setZoneFilter] = useState<string[]>([]);
  const [regionFilter, setRegionFilter] = useState<string[]>([]);
  const [dealerFilter, setDealerFilter] = useState<string[]>([]);
  const [outletFilter, setOutletFilter] = useState<string[]>([]);
  const [instagramStatusFilter, setInstagramStatusFilter] = useState<string>('All');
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
  }, [searchQuery, categoryFilter, zoneFilter, regionFilter, dealerFilter, outletFilter, instagramStatusFilter, sortKey, sortDirection]);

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
      const headers = ['S.No', 'Outlet Name', 'Outlet Code', 'Zone', 'Region', 'Franchise name', 'Instagram ID', 'Instagram Status', 'Facebook ID', 'Status'];
      const rows = processedAccounts.map(a => [
        a.sNo,
        `"${a.outletName}"`,
        `"${a.outletCode}"`,
        `"${a.zone}"`,
        `"${a.region}"`,
        `"${a.franchiseName}"`,
        `"${a.instagramId}"`,
        `"${a.instagramStatus}"`,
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

    // Categories filter
    if (categoryFilter.length > 0) {
      result = result.filter(item => 
        categoryFilter.some(cat => 
          item.franchiseName.toLowerCase().includes(cat.toLowerCase()) ||
          item.outletName.toLowerCase().includes(cat.toLowerCase())
        )
      );
    }

    // Zone filter
    if (zoneFilter.length > 0) {
      result = result.filter(item => zoneFilter.includes(item.zone));
    }

    // Regions filter
    if (regionFilter.length > 0) {
      result = result.filter(item => regionFilter.includes(item.region));
    }

    // Dealers filter
    if (dealerFilter.length > 0) {
      result = result.filter(item => dealerFilter.includes(item.franchiseName));
    }

    // Outlets filter
    if (outletFilter.length > 0) {
      result = result.filter(item => 
        outletFilter.some(o => item.outletName.toLowerCase().includes(o.toLowerCase()))
      );
    }

    // Instagram Status filter
    if (instagramStatusFilter !== 'All') {
      result = result.filter(item => item.instagramStatus === instagramStatusFilter);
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
  }, [searchQuery, categoryFilter, zoneFilter, regionFilter, dealerFilter, outletFilter, instagramStatusFilter, sortKey, sortDirection]);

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
    const facebookConnections = mockAccounts.filter(a => a.status === 'Active' && a.facebookId.trim() !== '').length;
    const instagramConnections = mockAccounts.filter(a => a.status === 'Active' && a.instagramId.trim() !== '').length;
    const inactiveConnections = mockAccounts.filter(a => a.status === 'Inactive').length;
    return { totalOutlets, facebookConnections, instagramConnections, inactiveConnections };
  }, []);

  const renderSortIcon = (key: SortKey) => {
    if (sortKey !== key) {
      return <ArrowUpDown className="w-3 h-3 text-slate-400/80 group-hover/th:text-slate-600 shrink-0 transition-colors" />;
    }
    return sortDirection === 'asc'
      ? <ArrowUp className="w-3.5 h-3.5 text-[#1867FF] shrink-0" />
      : <ArrowDown className="w-3.5 h-3.5 text-[#1867FF] shrink-0" />;
  };

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-bg-page overflow-hidden font-sans">
      
      {/* ─── Header ───────────────────────────────────────────────────────────── */}
      <header className="min-h-[64px] lg:h-[72px] px-4 sm:px-6 lg:px-8 py-3 lg:py-0 flex flex-wrap items-center justify-between gap-3 bg-white shrink-0 border-b border-border-default z-20 relative select-none">
        <h1 className="text-[18px] sm:text-[20px] font-medium tracking-tight">Accounts</h1>
        
        <div className="flex items-center gap-2.5 sm:gap-3">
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
            className="flex h-[40px] items-center gap-1.5 rounded-full bg-primary px-4 sm:px-5 text-[13px] sm:text-[14px] font-medium text-white transition-all hover:bg-primary-dark active:scale-95 cursor-pointer shadow-sm shadow-primary/10 hover:shadow-md shrink-0 whitespace-nowrap disabled:opacity-75 disabled:cursor-not-allowed"
            title="Synchronize databases"
          >
            <RefreshCw size={14} className={`text-white/90 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>{isSyncing ? 'Syncing...' : 'Sync Dealer'}</span>
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto flex flex-col min-h-0">
      {/* ─── Horizontal 6-Filter Card Bar (ABOVE CARDS) ───────────────────────── */}
      <div className="bg-white px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-2 shrink-0 select-none">
        <div className="bg-white border border-slate-200/90 rounded-[22px] p-3 px-3.5 sm:px-4 shadow-2xs">
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 w-full">
            <QuickFilter
              label="Categories"
              options={['Dealer', 'AGL', 'Brands', 'Corporate']}
              selected={categoryFilter}
              onChange={setCategoryFilter}
              className="w-full"
            />
            <QuickFilter
              label="Zone"
              options={['SOUTH', 'WEST', 'EAST', 'NORTH']}
              selected={zoneFilter}
              onChange={setZoneFilter}
              className="w-full"
            />
            <QuickFilter
              label="Regions"
              options={['ARIZONA', 'CALIFORNIA', 'FLORIDA', 'GEORGIA', 'ILLINOIS', 'NEW YORK', 'NORTH CAROLINA', 'OHIO', 'PENNSYLVANIA', 'TEXAS', 'VIRGINIA']}
              selected={regionFilter}
              onChange={setRegionFilter}
              className="w-full"
            />
            <QuickFilter
              label="Dealers"
              options={[
                'Andrew Collins',
                'Giriraj Vyas',
                'Super Admin',
                'Highway Motors Group',
                'North Automotive Corp',
                'Vegas Motor Sales',
                'Kin Automotive Network',
                'West Coast Dealers',
                'Apex Auto Franchise',
                'Summit Motors Inc',
                'Pinnacle Auto Sales',
                'Heritage Motors'
              ]}
              selected={dealerFilter}
              onChange={setDealerFilter}
              className="w-full"
              alignRight
            />
            <QuickFilter
              label="Outlets"
              options={[
                'Highway Motors Mesa - 12426',
                'North Automotive Westwood - 12162',
                'Kin Automotive Wynwood - U12382',
                'Vegas Motor Downtown - 10982',
                'Highway Motors Phoenix - 14890',
                'North Automotive Beverly Hills - 11045',
                'Kin Automotive Brickell - U14890',
                'Apex Auto Orlando - 15672',
                'Summit Motors Austin - 18920',
                'West Coast Motors San Jose - 13456',
                'Pinnacle Auto Tampa - 16789',
                'Heritage Motors Charlotte - 17890'
              ]}
              selected={outletFilter}
              onChange={setOutletFilter}
              className="w-full"
              alignRight
            />
            <SocionixSingleFilter
              label="Instagram Status"
              value={instagramStatusFilter}
              defaultValue="All"
              onChange={setInstagramStatusFilter}
              options={[
                'All',
                'Blank',
                'ID not mapped',
                'Correct ID Mapped',
                'Incorrect ID Mapped',
                'Instagram Disconnected'
              ]}
              searchable={false}
              className="w-full"
              align="right"
            />
          </div>
        </div>
      </div>

      {/* ─── Stats Strip banner ───────────────────────────────────────────────── */}
      <div className="bg-white px-4 sm:px-6 lg:px-8 py-4 shrink-0 border-b border-border-default/50 select-none">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          
          {/* 1st Tile: Total Outlet */}
          <div className="flex items-center gap-4 rounded-[20px] bg-primary-container p-5 border border-transparent">
            <div className="flex items-center justify-center w-11 h-11 rounded-full bg-white text-primary shrink-0 shadow-sm">
              <Store className="w-5 h-5" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[11px] font-bold text-text-secondary uppercase tracking-wider leading-none whitespace-nowrap">Total Outlet</span>
              <span className="text-[26px] font-black text-text-primary mt-1.5 leading-none">{stats.totalOutlets}</span>
            </div>
          </div>

          {/* 2nd Tile: Facebook Connection */}
          <div className="flex items-center gap-4 rounded-[20px] bg-[#EEF4FF] p-5 border border-transparent">
            <div className="flex items-center justify-center w-11 h-11 rounded-full bg-white text-[#1877F2] shrink-0 shadow-sm">
              <Facebook className="w-5 h-5" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[11px] font-bold text-text-secondary uppercase tracking-wider leading-none whitespace-nowrap">Facebook Connection</span>
              <span className="text-[26px] font-black text-text-primary mt-1.5 leading-none">{stats.facebookConnections} <span className="text-xs font-semibold text-text-tertiary">/ {stats.totalOutlets}</span></span>
            </div>
          </div>

          {/* 3rd Tile: Instagram Connection */}
          <div className="flex items-center gap-4 rounded-[20px] bg-[#FFF0F6] p-5 border border-transparent">
            <div className="flex items-center justify-center w-11 h-11 rounded-full bg-white text-[#D0176F] shrink-0 shadow-sm">
              <Instagram className="w-5 h-5" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[11px] font-bold text-text-secondary uppercase tracking-wider leading-none whitespace-nowrap">Instagram Connection</span>
              <span className="text-[26px] font-black text-text-primary mt-1.5 leading-none">{stats.instagramConnections} <span className="text-xs font-semibold text-text-tertiary">/ {stats.totalOutlets}</span></span>
            </div>
          </div>

          {/* 4th Tile: Inactive Connection */}
          <div className="flex items-center gap-4 rounded-[20px] bg-bg-surface-secondary p-5 border border-border-default/50">
            <div className="flex items-center justify-center w-11 h-11 rounded-full bg-white text-text-tertiary shrink-0 shadow-sm">
              <Activity className="w-5 h-5" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[11px] font-bold text-text-secondary uppercase tracking-wider leading-none whitespace-nowrap">Inactive Connection</span>
              <span className="text-[26px] font-black text-text-primary mt-1.5 leading-none">{stats.inactiveConnections} <span className="text-xs font-semibold text-text-tertiary">/ {stats.totalOutlets}</span></span>
            </div>
          </div>

        </div>
      </div>

      {/* ─── Main Content Workspace ───────────────────────────────────────────── */}
      <div className="flex-1 p-4 sm:p-6 lg:p-8 flex flex-col gap-4 sm:gap-6 min-h-[420px]">
        
        {/* Search Bar Input */}
        <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 shrink-0 select-none">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Search accounts by name, code, region, franchise or social IDs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-11 pl-11 pr-4 bg-white border border-border-default rounded-xl text-[13px] font-medium placeholder-text-tertiary focus:border-primary focus:outline-none transition-all shadow-sm"
            />
            <Search className="w-4 h-4 text-text-tertiary absolute left-4 top-1/2 -translate-y-1/2" />
          </div>

          {(categoryFilter.length > 0 || zoneFilter.length > 0 || regionFilter.length > 0 || dealerFilter.length > 0 || outletFilter.length > 0 || instagramStatusFilter !== 'All' || searchQuery.trim() !== '') && (
            <button 
              type="button"
              onClick={() => {
                setCategoryFilter([]);
                setZoneFilter([]);
                setRegionFilter([]);
                setDealerFilter([]);
                setOutletFilter([]);
                setInstagramStatusFilter('All');
                setSearchQuery('');
              }}
              className="px-3.5 py-2.5 rounded-xl border border-rose-200 bg-rose-50 text-[12.5px] font-semibold text-rose-600 hover:bg-rose-100 transition-colors cursor-pointer shrink-0"
            >
              Clear All Filters
            </button>
          )}
        </div>

        {/* Filter Drawer Side Panel (Matching exact screenshot design) */}
        {isFilterDrawerOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden font-sans">
            <div className="absolute inset-0 bg-slate-900/30 backdrop-blur-xs transition-opacity" onClick={() => setIsFilterDrawerOpen(false)} />
            
            <div className="fixed inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
              <div className="w-screen max-w-[420px] bg-white shadow-2xl flex flex-col justify-between">
                
                {/* Drawer Header matching screenshot */}
                <div className="px-6 py-5 border-b border-slate-200/80 flex items-center justify-between bg-white">
                  <h3 className="text-[19px] font-extrabold text-slate-900 tracking-tight">Filters</h3>
                  <button 
                    type="button"
                    onClick={() => setIsFilterDrawerOpen(false)}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Drawer Body Options matching screenshot inputs */}
                <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-4">
                  
                  {/* Categories */}
                  <div className="flex flex-col gap-1.5">
                    <QuickFilter
                      label="Categories"
                      options={['Dealer', 'AGL', 'Brands', 'Corporate']}
                      selected={categoryFilter}
                      onChange={setCategoryFilter}
                    />
                  </div>

                  {/* Zone */}
                  <div className="flex flex-col gap-1.5">
                    <QuickFilter
                      label="Zone"
                      options={['SOUTH', 'WEST', 'EAST', 'NORTH']}
                      selected={zoneFilter}
                      onChange={setZoneFilter}
                    />
                  </div>

                  {/* Regions */}
                  <div className="flex flex-col gap-1.5">
                    <QuickFilter
                      label="Regions"
                      options={['ARIZONA', 'CALIFORNIA', 'FLORIDA', 'GEORGIA', 'ILLINOIS', 'NEW YORK', 'NORTH CAROLINA', 'OHIO', 'PENNSYLVANIA', 'TEXAS', 'VIRGINIA']}
                      selected={regionFilter}
                      onChange={setRegionFilter}
                    />
                  </div>

                  {/* Dealers */}
                  <div className="flex flex-col gap-1.5">
                    <QuickFilter
                      label="Dealers"
                      options={['North Automotive', 'Vegas Motor', 'Kin Automotive', 'Highway Motors']}
                      selected={dealerFilter}
                      onChange={setDealerFilter}
                    />
                  </div>

                  {/* Outlets */}
                  <div className="flex flex-col gap-1.5">
                    <QuickFilter
                      label="Outlets"
                      options={['North Automotive', 'Vegas Motor', 'Kin Automotive', 'Highway Motors']}
                      selected={outletFilter}
                      onChange={setOutletFilter}
                    />
                  </div>

                </div>

                {/* Drawer Footer Actions */}
                <div className="p-6 border-t border-border-default bg-slate-50 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setCategoryFilter([]);
                      setZoneFilter([]);
                      setRegionFilter([]);
                      setDealerFilter([]);
                      setOutletFilter([]);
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
        <div className="flex-1 min-h-[350px] bg-white border border-[#E2E8F0] rounded-[22px] shadow-xs overflow-hidden flex flex-col">
          
          {/* Scroll container */}
          <div className="flex-1 overflow-auto custom-scrollbar" tabIndex={0} role="region" aria-label="Accounts directory table">
            <table className="w-full border-collapse text-left">
              
              {/* Table Header matching Reports & Competitors */}
              <thead className="select-none sticky top-0 z-10 bg-[#F8FAFC] border-b border-[#E2E8F0]">
                <tr className="text-[10px] font-bold text-slate-500 uppercase tracking-wide whitespace-nowrap">
                  {[
                    { key: 'sNo', label: 'S.No', align: 'center', pad: 'pl-3 pr-1.5 w-12' },
                    { key: 'outletName', label: 'Outlet Name', align: 'left', pad: 'px-2' },
                    { key: 'outletCode', label: 'Outlet Code', align: 'left', pad: 'px-2' },
                    { key: 'zone', label: 'Zone', align: 'left', pad: 'px-2' },
                    { key: 'region', label: 'Region', align: 'left', pad: 'px-2' },
                    { key: 'franchiseName', label: 'Franchise Name', align: 'left', pad: 'px-2' },
                    { key: 'instagramId', label: 'Instagram ID', align: 'left', pad: 'px-2' },
                    { key: 'facebookId', label: 'Facebook ID', align: 'left', pad: 'px-2' },
                    { key: 'status', label: 'Status', align: 'left', pad: 'pl-2 pr-3' }
                  ].map(col => {
                    const isActive = sortKey === col.key;
                    return (
                      <th 
                        key={col.key}
                        onClick={() => handleSort(col.key as SortKey)}
                        aria-sort={isActive ? (sortDirection === 'asc' ? 'ascending' : 'descending') : 'none'}
                        className={`${col.pad} py-3 cursor-pointer hover:bg-slate-100/90 transition-colors select-none align-middle group/th`}
                      >
                        <div className={`inline-flex items-center gap-1 whitespace-nowrap ${col.align === 'center' ? 'w-full justify-center' : ''}`}>
                          <span className={isActive ? 'text-[#1867FF]' : ''}>{col.label}</span>
                          {renderSortIcon(col.key as SortKey)}
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>

              {/* Table Body */}
              <tbody className="divide-y divide-slate-100 text-[12.5px] text-slate-700">
                {visibleAccounts.length > 0 ? (
                  visibleAccounts.map(account => (
                    <tr 
                      key={account.sNo} 
                      className="group bg-white transition-colors hover:bg-slate-50/80"
                    >
                      {/* Serial Number */}
                      <td className="pl-3 pr-1.5 py-3 text-center font-mono font-bold text-slate-400 align-middle select-none whitespace-nowrap">
                        {account.sNo}
                      </td>

                      {/* Outlet Name */}
                      <td className="px-2 py-3 font-bold text-[#0F172A] align-middle whitespace-nowrap">
                        {account.outletName}
                      </td>

                      {/* Outlet Code */}
                      <td className="px-2 py-3 font-mono font-semibold text-slate-600 align-middle select-none whitespace-nowrap">
                        {account.outletCode}
                      </td>

                      {/* Zone */}
                      <td className="px-2 py-3 font-medium text-slate-600 align-middle select-none whitespace-nowrap">
                        {account.zone}
                      </td>

                      {/* Region */}
                      <td className="px-2 py-3 font-medium text-slate-600 align-middle select-none whitespace-nowrap">
                        {account.region}
                      </td>

                      {/* Franchise Name */}
                      <td className="px-2 py-3 font-medium text-slate-600 align-middle whitespace-nowrap">
                        {account.franchiseName}
                      </td>

                      {/* Instagram ID */}
                      <td className="px-2 py-3 font-mono text-slate-700 align-middle whitespace-nowrap">
                        {account.instagramId ? (
                          <div className="flex flex-col gap-0.5">
                            <span className="flex items-center gap-1.5 text-[#1867FF] font-semibold">
                              <Instagram className="w-3.5 h-3.5 text-[#D0176F] shrink-0" />
                              <span>{account.instagramId}</span>
                            </span>
                            {account.instagramStatus === 'Incorrect ID Mapped' && (
                              <span className="inline-flex w-fit px-1.5 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-700 font-sans text-[10px] font-bold">
                                Incorrect ID Mapped
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="text-slate-400 italic text-[11.5px] font-sans select-none">
                            {account.instagramStatus === 'Blank' ? 'Not Linked' : account.instagramStatus}
                          </span>
                        )}
                      </td>

                      {/* Facebook ID */}
                      <td className="px-2 py-3 font-mono text-slate-700 align-middle whitespace-nowrap">
                        {account.facebookId ? (
                          <span className="flex items-center gap-1.5 text-[#1867FF] font-semibold">
                            <Link className="w-3.5 h-3.5 text-[#1877F2] shrink-0" />
                            <span>{account.facebookId}</span>
                          </span>
                        ) : (
                          <span className="text-slate-400 italic text-[11.5px] font-sans select-none">Not Linked</span>
                        )}
                      </td>

                      {/* Status */}
                      <td className="pl-2 pr-3 py-3 align-middle select-none whitespace-nowrap">
                        {account.status === 'Active' ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 leading-none">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            <span>Active</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-100 text-slate-500 border border-slate-200 leading-none">
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                            <span>Inactive</span>
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={9} className="py-24 text-center">
                      <div className="flex flex-col items-center justify-center text-slate-400 select-none">
                        <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
                          <FileCheck className="w-7 h-7 text-slate-400" />
                        </div>
                        <h3 className="text-[14.5px] font-bold text-[#0F172A]">No matching accounts</h3>
                        <p className="text-[12px] text-slate-500 mt-1">Try refining your search terms or clearing filters.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>
          
          {/* Table Footer: Interactive Pagination bar */}
          <div className="min-h-14 px-4 sm:px-6 py-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3 select-none shrink-0 bg-[#F8FAFC]/60 text-[13px] font-medium text-slate-600">
            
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

    </div>
  );
}
