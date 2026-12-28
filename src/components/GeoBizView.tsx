import { DayPicker } from 'react-day-picker';
import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, 
  Globe, 
  MessageSquare, 
  Star, 
  Phone, 
  Navigation, 
  BarChart2, 
  FileText, 
  FileCheck,
  ShieldCheck,
  Image as ImageIcon,
  Store, 
  Calendar as CalendarIcon, 
  ChevronDown, 
  ChevronLeft, 
  Camera, 
  ChevronRight, 
  Folder, 
  FolderOpen, 
  Check, 
  Download, 
  SlidersHorizontal, 
  Filter, 
  CheckCircle2, 
  XCircle,
  Clock,
  AlertTriangle,
  HelpCircle,
  X,
  FileSpreadsheet,
  ArrowUpDown,
  MapPin,
  Box,
  Upload,
  FileSearch,
  RotateCcw,
  RotateCw,
  MoreVertical,
  Layers,
  Building2, 
  Wrench,
  Compass,
  Tag,
  TrendingUp,
  Laptop,
  Smartphone,
  Plus,
  ArrowLeft,
  Send,
  Edit3,
  Trash2,
  ExternalLink
} from 'lucide-react';
import { GeoBizKeywordTracker } from './GeoBizKeywordTracker';
import { CreateBusinessProfileForm, CreatedBusinessPayload } from './CreateBusinessProfileForm';
import {
  AutoResponderDrawer,
  AutoResponderTier,
  DEFAULT_AUTO_RESPONDER_TIERS,
} from './AutoResponderDrawer';
import { GeoBizSentimentAnalysis } from './GeoBizSentimentAnalysis';
import { GeoBizReviewsCharts } from './GeoBizReviewsCharts';

interface FolderItem {
  id: string;
  name: string;
  checked: boolean;
}

interface FolderCategory {
  id: string;
  name: string;
  expanded: boolean;
  items: FolderItem[];
}

interface MetricCardData {
  id: string;
  label: string;
  value: string;
  numValue: number;
  icon: any;
  color: string;
  chartData: number[];
}

interface StoreRecord {
  id: string;
  business: string;
  storeCode: string;
  phoneNumber: string;
  verified: boolean;
  search: number;
  websiteClicks: number;
  reviews: number;
  ratings: number;
  call: number;
  directions: number;
  brand: string;
  zone?: string;
  region?: string;
  city?: string;
}

interface StatusRecord {
  id: string;
  businessName: string;
  storeCode: string;
  address: string;
  status: 'Verified' | 'Unverified' | 'In Verification' | 'Action Needed' | 'Unknown';
  matchStatus: boolean;
  category: string;
  phoneNumber: string;
  openingHours: string;
  websiteUrl: string;
}

interface GeoBizViewProps {
  activeTab?: string;
  navigationTick?: number;
}

const initialFolders: FolderCategory[] = [
  {
    id: 'bajaj',
    name: 'Bajaj',
    expanded: true,
    items: [
      { id: 'bajaj-mc', name: 'bajaj mc', checked: true },
      { id: 'chetak', name: 'chetak', checked: true },
      { id: 'ktm', name: 'ktm', checked: true },
      { id: 'triumph', name: 'triumph', checked: true },
    ]
  },
  {
    id: 'triumph-india',
    name: 'Triumph Dealers',
    expanded: false,
    items: [
      { id: 'triumph-whitefield', name: 'triumph whitefield', checked: true },
      { id: 'triumph-electronic-city', name: 'triumph electronic city', checked: true },
      { id: 'triumph-jp-nagar', name: 'triumph jp nagar', checked: true },
    ]
  },
  {
    id: 'ktm-network',
    name: 'KTM Network',
    expanded: false,
    items: [
      { id: 'ktm-bangaon', name: 'ktm bangaon', checked: true },
      { id: 'ktm-ranchi', name: 'ktm ranchi', checked: true },
    ]
  }
];

const mockStores: StoreRecord[] = [
  { id: 'st-1', business: 'Triumph Imphal', storeCode: '14390', phoneNumber: '092333 93927', verified: true, search: 348, websiteClicks: 0, reviews: 12, ratings: 5.0, call: 16, directions: 61, brand: 'triumph', zone: 'EAST', region: 'MANIPUR', city: 'IMPHAL' },
  { id: 'st-2', business: 'KTM BANGAON', storeCode: 'A12406', phoneNumber: '090642 18120', verified: true, search: 1856, websiteClicks: 0, reviews: 11, ratings: 5.0, call: 102, directions: 150, brand: 'ktm', zone: 'NORTH', region: 'WEST BENGAL', city: 'BANGAON' },
  { id: 'st-3', business: 'Triumph Nagaon', storeCode: '14248', phoneNumber: '070025 22815', verified: true, search: 66, websiteClicks: 0, reviews: 0, ratings: 0.0, call: 6, directions: 23, brand: 'triumph', zone: 'EAST', region: 'ASSAM', city: 'NAGAON' },
  { id: 'st-4', business: 'JSB Bajaj, Sector 14, Gurugram', storeCode: '13565', phoneNumber: '091671 60828', verified: true, search: 20401, websiteClicks: 22, reviews: 491, ratings: 4.7, call: 969, directions: 1069, brand: 'bajaj mc', zone: 'NORTH', region: 'DELHI NCR', city: 'GURUGRAM' },
  { id: 'st-5', business: 'Malpani Bajaj, Suyog Colony, Sangamner', storeCode: '13334', phoneNumber: '091670 99387', verified: true, search: 2970, websiteClicks: 30, reviews: 466, ratings: 4.1, call: 572, directions: 336, brand: 'bajaj mc', zone: 'WEST', region: 'MAHARASHTRA', city: 'SANGAMNER' },
  { id: 'st-6', business: 'Sai Service Bajaj, Wakdewadi, Pune', storeCode: 'A10347', phoneNumber: '098220 12345', verified: true, search: 137, websiteClicks: 0, reviews: 1, ratings: 1.0, call: 4, directions: 82, brand: 'bajaj mc', zone: 'WEST', region: 'MAHARASHTRA', city: 'PUNE' },
  { id: 'st-7', business: 'Triumph Devanahalli', storeCode: 'S14192', phoneNumber: '080412 39876', verified: true, search: 47, websiteClicks: 1, reviews: 0, ratings: 0.0, call: 3, directions: 48, brand: 'triumph', zone: 'SOUTH', region: 'KARNATAKA', city: 'BANGALORE' },
  { id: 'st-8', business: 'Siddhi Bajaj, Deep Nagar, Satana', storeCode: '13056', phoneNumber: '094222 56789', verified: true, search: 2225, websiteClicks: 5, reviews: 86, ratings: 3.7, call: 365, directions: 149, brand: 'bajaj mc', zone: 'WEST', region: 'MAHARASHTRA', city: 'SATANA' },
  { id: 'st-9', business: 'JSB Bajaj, Tilak Nagar, Delhi', storeCode: 'B13586', phoneNumber: '098112 45670', verified: true, search: 13179, websiteClicks: 59, reviews: 211, ratings: 4.7, call: 395, directions: 1239, brand: 'bajaj mc', zone: 'NORTH', region: 'DELHI NCR', city: 'DELHI' },
  { id: 'st-10', business: 'Chetak Experience Center, Indiranagar', storeCode: 'CH8801', phoneNumber: '080252 11223', verified: true, search: 18450, websiteClicks: 112, reviews: 340, ratings: 4.8, call: 412, directions: 1070, brand: 'chetak', zone: 'SOUTH', region: 'KARNATAKA', city: 'BANGALORE' },
];

const mockStatusRecords: StatusRecord[] = [
  {
    id: 'stat-1',
    businessName: 'Triumph Imphal',
    storeCode: '14390',
    address: '1st Floor NH-2 Airport Road opposite Shivz Mahindra Showroom, Imphal, Manipur, 795001',
    status: 'Verified',
    matchStatus: true,
    category: 'Two Wheeler Dealer',
    phoneNumber: '092333 93927',
    openingHours: 'Open Hours',
    websiteUrl: 'https://www.triumphmotorcycles.in/'
  },
  {
    id: 'stat-2',
    businessName: 'KTM BANGAON',
    storeCode: 'A12406',
    address: 'Subhas Pally Rd, Bangaon, West Bengal 743235, BANGAON, West Bengal, 743235',
    status: 'Verified',
    matchStatus: true,
    category: 'Two Wheeler Dealer',
    phoneNumber: '090642 18120',
    openingHours: 'Open Hours',
    websiteUrl: 'https://www.ktm.com/in/'
  },
  {
    id: 'stat-3',
    businessName: 'Triumph Nagaon',
    storeCode: '14248',
    address: 'AT Road Nagaon, Sensuwa, Assam, 782002',
    status: 'Verified',
    matchStatus: true,
    category: 'Two Wheeler Dealer',
    phoneNumber: '070025 22815',
    openingHours: 'Open Hours',
    websiteUrl: 'https://www.triumphmotorcycles.in/'
  },
  {
    id: 'stat-4',
    businessName: 'JSB Bajaj, Sector 14, Gurugram',
    storeCode: '13565',
    address: 'GROUND FLOOR, Surya Kiran Complex, Anamika Enclave, Sector 14, Gurugram, Haryana, 122007',
    status: 'Verified',
    matchStatus: true,
    category: 'Two Wheeler Dealer',
    phoneNumber: '091671 60828',
    openingHours: 'Open Hours',
    websiteUrl: 'https://www.jsb-bajaj-sec-14-gurgaon.com/?utm_source=gmb&utm_medium=google&utm_campaign=seo-local'
  },
  {
    id: 'stat-5',
    businessName: 'Malpani Bajaj, Suyog Colony, Sangamner',
    storeCode: '13334',
    address: 'Nashik - Pune Hwy, opposite Market Yard, Sangamner, Maharashtra, 422605',
    status: 'Verified',
    matchStatus: true,
    category: 'Two Wheeler Dealer',
    phoneNumber: '091670 99387',
    openingHours: 'Open Hours',
    websiteUrl: 'https://www.malpani-bajaj-suyog-colony-sangamner.com/?utm_source=gmb&utm_medium=google&utm_campaign=seo-local'
  },
  {
    id: 'stat-6',
    businessName: 'Sai Service Bajaj, Wakdewadi, Pune',
    storeCode: 'A10347',
    address: 'Mumbai Pune Hwy, Wakdewadi, Pune, Maharashtra 411003',
    status: 'Unverified',
    matchStatus: false,
    category: 'Two Wheeler Dealer',
    phoneNumber: '098220 12345',
    openingHours: 'Open Hours',
    websiteUrl: 'https://www.saiservice.com/'
  },
  {
    id: 'stat-7',
    businessName: 'Siddhi Bajaj, Deep Nagar, Satana',
    storeCode: '13056',
    address: 'Tahsil Road, Deep Nagar, Satana, Maharashtra 423301',
    status: 'Action Needed',
    matchStatus: false,
    category: 'Two Wheeler Dealer',
    phoneNumber: '094222 56789',
    openingHours: 'Closed Temporarily',
    websiteUrl: 'https://www.siddhibajaj.com/'
  },
  {
    id: 'stat-8',
    businessName: 'Chetak Experience Center, Indiranagar',
    storeCode: 'CH8801',
    address: '100 Feet Rd, HAL 2nd Stage, Indiranagar, Bengaluru, Karnataka 560038',
    status: 'Verified',
    matchStatus: true,
    category: 'EV Experience Center',
    phoneNumber: '080252 11223',
    openingHours: 'Open Hours',
    websiteUrl: 'https://www.chetak.com/'
  }
];

interface GeoBizFilterBarProps {
  filters: {
    channel: string[];
    zone: string[];
    region: string[];
    city: string[];
    parentDealer: string[];
    serviceType: string[];
    outlet: string[];
  };
  setFilters: React.Dispatch<React.SetStateAction<{
    channel: string[];
    zone: string[];
    region: string[];
    city: string[];
    parentDealer: string[];
    serviceType: string[];
    outlet: string[];
  }>>;
  filterOptions: Record<string, string[]>;
  filterLabels: Record<string, string>;
  openDropdown: string | null;
  setOpenDropdown: (key: string | null) => void;
  onClearFilters?: () => void;
}

function GeoBizFilterBar({
  filters,
  setFilters,
  filterOptions,
  filterLabels,
  openDropdown,
  setOpenDropdown,
  onClearFilters
}: GeoBizFilterBarProps) {
  const [dropdownSearch, setDropdownSearch] = useState('');

  useEffect(() => {
    setDropdownSearch('');
  }, [openDropdown]);

  const activeFilterCount = useMemo(() => {
    return Object.values(filters).filter(arr => Array.isArray(arr) && arr.length > 0).length;
  }, [filters]);

  return (
    <div className="bg-bg-surface border border-border-default/90 rounded-[20px] p-3 px-4 shadow-2xs mb-4">
      {/* FILTER PILLS FLEX CONTAINER - EXPANDS TO FILL FULL WIDTH */}
      <div className="flex flex-wrap lg:flex-nowrap items-center gap-3 w-full">
        {Object.keys(filterOptions).map((key, idx, arr) => {
          const filterKey = key as keyof typeof filterOptions;
          const label = filterLabels[filterKey] || key;
          const selectedArr = filters[filterKey] || [];
          const selectedCount = selectedArr.length;
          const isDropdownOpen = openDropdown === filterKey;
          const allOptions = filterOptions[filterKey].filter(opt => opt !== 'All' && opt !== 'ALL');
          const visibleOptions = allOptions.filter(opt =>
            opt.toLowerCase().includes(dropdownSearch.trim().toLowerCase())
          );
          const allSelected = allOptions.length > 0 && allOptions.every(opt => selectedArr.includes(opt));

          return (
            <div key={filterKey} className={`relative flex-1 min-w-[120px] ${isDropdownOpen ? 'z-50' : 'z-10'}`}>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenDropdown(isDropdownOpen ? null : filterKey);
                }}
                className={`w-full flex h-[40px] items-center justify-between gap-2 px-3.5 rounded-xl border text-[13px] font-normal transition-all cursor-pointer select-none ${
                  selectedCount > 0 
                    ? 'bg-primary-container/90 border-primary/40 text-primary shadow-2xs' 
                    : 'bg-bg-surface border-border-default/80 text-text-primary hover:bg-bg-surface-secondary/80 hover:border-border-emphasis'
                }`}
              >
                <span className="truncate text-text-primary font-normal">{label}</span>
                <div className="flex items-center gap-1.5 shrink-0">
                  {selectedCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-normal bg-primary text-white">
                      {allSelected ? 'All' : selectedCount}
                    </span>
                  )}
                  <ChevronDown size={14} className={`text-text-tertiary shrink-0 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180 text-primary' : ''}`} />
                </div>
              </button>

              {/* Dropdown Menu */}
              {isDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setOpenDropdown(null)} />
                  <div
                    className={`absolute ${idx >= arr.length - 2 ? 'right-0' : 'left-0'} top-full mt-2 bg-bg-surface border border-border-default shadow-lg rounded-xl p-2.5 z-50 w-64 max-w-[calc(100vw-2rem)] animate-scale-in`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="px-2 py-1.5 border-b border-border-default mb-2 flex items-center justify-between">
                      <span className="text-[11px] font-normal uppercase text-text-tertiary">Select {label}</span>
                      {selectedCount > 0 && (
                        <button
                          type="button"
                          onClick={() => setFilters(prev => ({ ...prev, [filterKey]: [] }))}
                          className="text-[11px] font-normal text-on-error-container hover:underline cursor-pointer"
                        >
                          Clear
                        </button>
                      )}
                    </div>

                    {/* Search Input */}
                    <div className="mb-2 px-0.5">
                      <input
                        type="text"
                        value={dropdownSearch}
                        onChange={(e) => setDropdownSearch(e.target.value)}
                        placeholder="Search"
                        className="w-full h-8 px-2.5 rounded-lg border border-border-default bg-bg-page/60 focus:bg-bg-surface text-[12px] font-normal text-text-primary placeholder:text-text-tertiary outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all"
                      />
                    </div>

                    <div className="max-h-52 overflow-y-auto custom-scrollbar">
                      {/* ALL Checkbox Row */}
                      {dropdownSearch.trim() === '' && allOptions.length > 0 && (
                        <label
                          className={`w-full text-left px-3 py-2 text-[12px] font-normal rounded-xl transition-all flex items-center justify-between cursor-pointer select-none ${
                            allSelected ? 'bg-primary-container text-primary font-normal' : 'text-text-secondary hover:bg-bg-surface-secondary'
                          }`}
                        >
                          <span className="truncate pr-2">ALL</span>
                          <input
                            type="checkbox"
                            checked={allSelected}
                            onChange={() => {
                              setFilters(prev => ({
                                ...prev,
                                [filterKey]: allSelected ? [] : [...allOptions],
                              }));
                            }}
                            className="w-4 h-4 rounded border-border-emphasis text-primary focus:ring-primary cursor-pointer"
                          />
                        </label>
                      )}

                      {visibleOptions.length > 0 ? (
                        visibleOptions.map(opt => {
                          const isChecked = selectedArr.includes(opt);
                          return (
                            <label
                              key={opt}
                              className={`w-full text-left px-3 py-2 text-[12px] font-normal rounded-xl transition-all flex items-center justify-between cursor-pointer select-none ${
                                isChecked ? 'bg-primary-container text-primary font-normal' : 'text-text-secondary hover:bg-bg-surface-secondary'
                              }`}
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
                                className="w-4 h-4 rounded border-border-emphasis text-primary focus:ring-primary cursor-pointer"
                              />
                            </label>
                          );
                        })
                      ) : (
                        <div className="px-3 py-3 text-[12px] text-text-tertiary text-center">
                          No options match
                        </div>
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* ACTIVE FILTER CHIPS BAR */}
      {activeFilterCount > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 mt-3.5 p-3.5 bg-primary-container/50 rounded-xl border border-primary-container/90 animate-fade-in">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-normal uppercase text-text-tertiary tracking-wider mr-1">
              Active Filters ({activeFilterCount}):
            </span>
            {Object.keys(filters).map(key => {
              const filterKey = key as keyof typeof filters;
              const selectedItems = filters[filterKey] || [];
              if (selectedItems.length === 0) return null;

              return selectedItems.map(val => (
                <span
                  key={`${key}-${val}`}
                  className="inline-flex items-center gap-1.5 bg-bg-surface border border-primary/25 text-primary px-3 py-1 rounded-full text-[12px] font-normal shadow-2xs"
                >
                  <span className="text-text-tertiary font-normal">{filterLabels[filterKey as string] || key}:</span>
                  <span>{val}</span>
                  <button
                    type="button"
                    onClick={() => setFilters(prev => ({
                      ...prev,
                      [filterKey]: prev[filterKey].filter(i => i !== val)
                    }))}
                    className="text-text-tertiary hover:text-on-error-container transition-colors ml-0.5 cursor-pointer"
                  >
                    <X size={12} />
                  </button>
                </span>
              ));
            })}
          </div>
          {onClearFilters && (
            <button
              type="button"
              onClick={onClearFilters}
              className="text-[12px] font-normal text-on-error-container hover:text-on-error-container hover:underline cursor-pointer transition-colors"
            >
              Reset All Filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}

interface ProductDateRangePickerProps {
  value: string;
  onChange: (newValue: string) => void;
  onApplyToast?: (msg: string) => void;
}

function ProductDateRangePicker({ value, onChange, onApplyToast }: ProductDateRangePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState(value || '23 MAY - 22 JUL');
  const [startDate, setStartDate] = useState('2026-05-23');
  const [endDate, setEndDate] = useState('2026-07-22');
  const [currentMonth, setCurrentMonth] = useState('August 2026');

  const presetPeriods = [
    '23 MAY - 22 JUL',
    'Today',
    'Last 7 Days',
    'Last 30 Days',
    'Last 60 Days',
    'Last 90 Days',
    'Year to Date'
  ];

  const handleSelectPreset = (preset: string) => {
    setSelectedPreset(preset);
    onChange(preset);
    if (onApplyToast) onApplyToast(`Date range filtered for ${preset}`);
    setIsOpen(false);
  };

  const handleApplyCustom = () => {
    const customLabel = 'Custom Range';
    setSelectedPreset(customLabel);
    onChange(customLabel);
    if (onApplyToast) onApplyToast('Custom date range applied.');
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button 
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-[40px] items-center gap-2.5 rounded-full border border-border-default bg-bg-surface px-4.5 text-[13px] font-normal text-text-secondary hover:border-primary hover:text-primary transition-all cursor-pointer shadow-2xs focus:outline-none"
      >
        <CalendarIcon className="w-4 h-4 text-primary shrink-0" />
        <span className="font-normal text-text-primary tracking-tight">{value}</span>
        <ChevronDown className={`w-3.5 h-3.5 text-text-tertiary transition-transform duration-200 ${isOpen ? 'rotate-180 text-primary' : ''}`} />
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />

          {/* Date Picker Card matching user screenshot */}
          <div className="absolute left-0 sm:left-auto sm:right-0 top-full mt-2 bg-bg-surface border border-border-default/90 shadow-lg shadow-slate-900/15 rounded-xl z-50 overflow-hidden flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-border-default w-[min(340px,calc(100vw-2rem))] md:w-[610px] max-h-[80dvh] overflow-y-auto md:max-h-none md:overflow-visible animate-scale-in">
            
            {/* Left Side: PRESET PERIODS */}
            <div className="w-full md:w-[210px] bg-bg-page/70 py-4.5 px-3 flex flex-col shrink-0">
              <div className="px-3 pb-3 text-[10px] font-normal text-text-tertiary uppercase tracking-widest">
                PRESET PERIODS
              </div>
              <div className="flex flex-col gap-1 w-full">
                {presetPeriods.map(preset => {
                  const isActive = value === preset || selectedPreset === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => handleSelectPreset(preset)}
                      className={`flex items-center justify-between py-2.5 px-3.5 rounded-xl cursor-pointer text-[13px] transition-all text-left focus:outline-none ${
                        isActive 
                          ? 'bg-primary-container/90 text-primary font-normal border border-primary-container/80 shadow-2xs' 
                          : 'text-text-secondary hover:bg-bg-surface-secondary/70 font-normal border border-transparent hover:text-text-primary'
                      }`}
                    >
                      <span>{preset}</span>
                      {isActive && <Check className="w-4 h-4 text-primary shrink-0" strokeWidth={2.5} />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Side: Custom Range Calendar */}
            <div className="p-5 flex flex-col bg-bg-surface flex-1 relative" onClick={(e) => e.stopPropagation()}>
              
              {/* Header: Title and Subtitle */}
              <div className="flex flex-col mb-3">
                <h4 className="text-[14.5px] font-bold text-text-primary tracking-tight">Select custom range</h4>
                <p className="text-[12px] text-text-tertiary font-normal mt-0.5">Pick custom start and end dates</p>
              </div>

              {/* Start Date & End Date Input Boxes */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex flex-col gap-1 flex-1 min-w-0">
                  <span className="text-[12px] font-normal text-text-secondaryr pl-0.5">START DATE</span>
                  <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-primary/25 bg-primary-container/40 text-primary font-normal text-[12px]">
                    <CalendarIcon className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span className="truncate">{startDate}</span>
                  </div>
                </div>

                <span className="text-text-tertiary self-end mb-2.5 font-normal text-[13px] px-1">→</span>

                <div className="flex flex-col gap-1 flex-1 min-w-0">
                  <span className="text-[12px] font-normal text-text-secondaryr pl-0.5">END DATE</span>
                  <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-primary/25 bg-primary-container/40 text-primary font-normal text-[12px]">
                    <CalendarIcon className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span className="truncate">{endDate}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-border-default my-1" />

              {/* Month Header & Calendar */}
              <div className="flex items-center justify-between py-2">
                <h5 className="text-[14px] font-normal text-text-primary">{currentMonth}</h5>
                <div className="flex items-center gap-1">
                  <button type="button" className="p-1.5 rounded-lg text-text-secondary hover:bg-bg-surface-secondary transition-colors cursor-pointer">
                    <ChevronLeft size={16} />
                  </button>
                  <button type="button" className="p-1.5 rounded-lg text-text-secondary hover:bg-bg-surface-secondary transition-colors cursor-pointer">
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>

              {/* Days Header */}
              <div className="grid grid-cols-7 text-center text-[12px] font-normal text-text-tertiary py-1">
                <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
              </div>

              {/* Days Grid */}
              <div className="grid grid-cols-7 gap-1 text-center text-[13px] font-normal text-text-secondary py-1">
                <span className="col-start-7 py-1.5 rounded-lg hover:bg-bg-surface-secondary cursor-pointer">1</span>
                {[2, 3, 4].map(d => (
                  <span key={d} className="py-1.5 rounded-lg hover:bg-bg-surface-secondary cursor-pointer">{d}</span>
                ))}
                <span className="py-1.5 rounded-lg bg-primary-container text-primary font-normal cursor-pointer shadow-2xs">5</span>
                {[6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31].map(d => (
                  <span key={d} className="py-1.5 rounded-lg hover:bg-bg-surface-secondary cursor-pointer">{d}</span>
                ))}
              </div>

              {/* Footer Actions */}
              <div className="flex items-center justify-end gap-3 pt-3.5 mt-2 border-t border-border-default">
                <button 
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 rounded-xl text-[13px] font-normal text-text-secondary hover:text-text-primary hover:bg-bg-surface-secondary transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="button"
                  onClick={handleApplyCustom}
                  className="bg-primary hover:bg-primary-dark text-white px-5 py-2 rounded-xl text-[13px] font-normal shadow-sm shadow-blue-500/20 active:scale-95 transition-all cursor-pointer"
                >
                  Apply Range
                </button>
              </div>

            </div>

          </div>
        </>
      )}
    </div>
  );
}

export function GeoBizView({ activeTab = 'recent', navigationTick = 0 }: GeoBizViewProps) {
  // Folder tree state
  const [folders, setFolders] = useState<FolderCategory[]>(initialFolders);
  const [folderSearch, setFolderSearch] = useState('');

  // Selected Insight Metric Card state (defaults to 'search')
  const [selectedMetrics, setSelectedMetrics] = useState<string[]>([]);

  // Date range picker state
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [dateRange, setDateRange] = useState('16 MAY - 15 JUL');

  // Time granularity for line chart
  const [chartGranularity, setChartGranularity] = useState<'Daily' | 'Weekly' | 'Monthly'>('Daily');
  const [hoveredDeviceSegment, setHoveredDeviceSegment] = useState<string | null>(null);

  // Table search query & column-specific filter
  const [tableSearch, setTableSearch] = useState('');
  const [tableFilterField, setTableFilterField] = useState<
    | 'all'
    | 'business'
    | 'storeCode'
    | 'verificationStatus'
    | 'search'
    | 'websiteClicks'
    | 'reviews'
    | 'ratings'
    | 'call'
    | 'directions'
  >('all');
  const [isTableFilterOpen, setIsTableFilterOpen] = useState(false);

  // Table sorting
  const [sortField, setSortField] = useState<keyof StoreRecord>('search');
  const [sortAsc, setSortAsc] = useState(false);

  // Column customization modal
  const [showCustomizeModal, setShowCustomizeModal] = useState(false);
  const [visibleColumns, setVisibleColumns] = useState({
    search: true,
    websiteClicks: true,
    call: true,
    directions: true,
    googleSearchDesktop: false,
    googleSearchMobile: false,
    googleMapsDesktop: false,
    googleMapsMobile: false,
    reviews: false,
    ratings: false,
    business: true,
    storeCode: true,
    phoneNumber: true,
    verificationStatus: true
  });
  const [tempVisibleColumns, setTempVisibleColumns] = useState(visibleColumns);
  const [columnSearchText, setColumnSearchText] = useState('');

  // QUICK FILTERS STATE (INITIALIZED AS EMPTY ARRAYS SO NOTHING SELECTED IN START)
  const [filters, setFilters] = useState<{
    channel: string[];
    zone: string[];
    region: string[];
    city: string[];
    parentDealer: string[];
    serviceType: string[];
    outlet: string[];
  }>({
    channel: [],
    zone: [],
    region: [],
    city: [],
    parentDealer: [],
    serviceType: [],
    outlet: []
  });

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  // STATUS SCREEN STATE
  const [statusRecords, setStatusRecords] = useState<StatusRecord[]>(mockStatusRecords);
  const [statusTab, setStatusTab] = useState<'VERIFIED' | 'UNVERIFIED' | 'IN VERIFICATION' | 'ACTION NEEDED' | 'UNKNOWN'>('VERIFIED');
  const [statusSearch, setStatusSearch] = useState('');
  const [selectedStatusRows, setSelectedStatusRows] = useState<string[]>([]);

  // SETUP CTA DROPDOWN & MODALS STATE
  const [showSetupDropdown, setShowSetupDropdown] = useState(false);
  const [showMoreStatusDropdown, setShowMoreStatusDropdown] = useState(false);
  const [showSingleBusinessModal, setShowSingleBusinessModal] = useState(false);
  const [showBulkImportModal, setShowBulkImportModal] = useState(false);

  // REVIEWS SUB-TABS STATE
  const [reviewsSubTab, setReviewsSubTab] = useState<'REVIEW' | 'DASHBOARD_REVIEW' | 'SENTIMENT'>('DASHBOARD_REVIEW');
  const [reviewsGranularity, setReviewsGranularity] = useState<'Daily' | 'Weekly' | 'Monthly'>('Daily');
  const [reviewsMetricType, setReviewsMetricType] = useState<'Average Rating' | 'Review Count'>('Average Rating');
  const [reviewsDateRange, setReviewsDateRange] = useState('23 MAY - 22 JUL');
  const [showReviewsDatePicker, setShowReviewsDatePicker] = useState(false);
  const [reviewsSearchInput, setReviewsSearchInput] = useState('');
  const [selectedStoreCard, setSelectedStoreCard] = useState<string | null>(null);
  const [autoResponderActive, setAutoResponderActive] = useState(true);
  const [showAutoResponderDrawer, setShowAutoResponderDrawer] = useState(false);
  const [autoResponderTiers, setAutoResponderTiers] = useState<AutoResponderTier[]>(DEFAULT_AUTO_RESPONDER_TIERS);
  const [reviewsSortBy, setReviewsSortBy] = useState('Latest');
  const [reviewsStarFilter, setReviewsStarFilter] = useState<'ALL' | '5' | '4' | '3' | '2' | '1'>('ALL');
  const [showQrModal, setShowQrModal] = useState(false);
  const [replyTarget, setReplyTarget] = useState<string | null>(null);

  const filteredStoresList = useMemo(() => {
    return mockStores.filter(store => {
      if (filters.channel && filters.channel.length > 0 && !filters.channel.some(c => c.toLowerCase() === store.brand.toLowerCase())) return false;
      if (filters.zone && filters.zone.length > 0 && !filters.zone.includes(store.zone)) return false;
      if (filters.region && filters.region.length > 0 && !filters.region.includes(store.region)) return false;
      if (filters.city && filters.city.length > 0 && !filters.city.includes(store.city)) return false;

      if (reviewsSearchInput && reviewsSearchInput.trim() !== '') {
        const q = reviewsSearchInput.toLowerCase().trim();
        const matchName = store.business.toLowerCase().includes(q);
        const matchCode = store.storeCode.toLowerCase().includes(q);
        const matchCity = store.city.toLowerCase().includes(q);
        const matchRegion = store.region.toLowerCase().includes(q);
        const matchBrand = store.brand.toLowerCase().includes(q);
        if (!matchName && !matchCode && !matchCity && !matchRegion && !matchBrand) return false;
      }
      return true;
    });
  }, [filters, reviewsSearchInput]);

  // REVIEWS FEED MOCK DATA LIST
  const [reviewsFeedList, setReviewsFeedList] = useState([
    { id: 'tr-1', author: 'joy salam', date: 'Wed, Jul 01, 2026, 6:25 PM', stars: 5.0, comment: 'Well trained and friendly staffs.', replies: [] as string[] },
    { id: 'tr-2', author: 'Roshan Naoroi', date: 'Fri, Jun 05, 2026, 3:38 PM', stars: 5.0, comment: 'Wow Triumph', replies: [] as string[] },
    { id: 'tr-3', author: 'Ingudam Badal Singh', date: 'Fri, Jun 05, 2026, 3:37 PM', stars: 5.0, comment: 'Quality top-notch', replies: [] as string[] },
    { id: 'tr-4', author: 'Raphael HEIGRUJAM', date: 'Fri, Jun 05, 2026, 3:36 PM', stars: 5.0, comment: 'Well maintained, clean, and customer friendly. The staff are professional, helpful, and explain all the vehicle and finance options clearly.', replies: [] as string[] },
    { id: 'tr-5', author: 'Nanao Singh', date: 'Thu, Jun 04, 2026, 12:45 PM', stars: 4.0, comment: 'Amazing service and great team.', replies: [] as string[] },
    { id: 'tr-6', author: 'Thoi Devi', date: 'Wed, Jun 03, 2026, 10:15 AM', stars: 5.0, comment: 'Very satisfied with the bike purchase.', replies: [] as string[] },
    { id: 'tr-7', author: 'Biren Luwang', date: 'Mon, Jun 01, 2026, 2:30 PM', stars: 4.0, comment: 'Best Triumph dealer in the region.', replies: [] as string[] },
    { id: 'tr-8', author: 'Sana Sharma', date: 'Fri, May 29, 2026, 4:20 PM', stars: 3.0, comment: 'Clean workshop and trained technicians, though weekend billing took a bit longer.', replies: [] as string[] },
    { id: 'tr-9', author: 'Ramesh Singh', date: 'Thu, May 28, 2026, 9:10 AM', stars: 5.0, comment: 'Awesome staff response and showroom environment.', replies: [] as string[] },
    { id: 'tr-10', author: 'Pooja Devi', date: 'Tue, May 26, 2026, 1:15 PM', stars: 4.0, comment: 'Had a smooth finance processing experience.', replies: [] as string[] },
    { id: 'tr-11', author: 'Sanjoy Meitei', date: 'Sun, May 24, 2026, 11:00 AM', stars: 2.0, comment: 'Waiting time for parts callback could be faster.', replies: [] as string[] },
    { id: 'tr-12', author: 'Yaiphaba Luwang', date: 'Sat, May 23, 2026, 5:40 PM', stars: 1.0, comment: 'Had to follow up multiple times for accessory delivery update.', replies: [] as string[] }
  ]);

  const filteredSortedReviews = useMemo(() => {
    const base = reviewsFeedList.filter((r) => {
      if (reviewsStarFilter === 'ALL') return true;
      return Math.round(r.stars) === Number(reviewsStarFilter);
    });
    if (reviewsSortBy === 'Highest') {
      return [...base].sort((a, b) => b.stars - a.stars);
    }
    if (reviewsSortBy === 'Lowest') {
      return [...base].sort((a, b) => a.stars - b.stars);
    }
    return base;
  }, [reviewsFeedList, reviewsStarFilter, reviewsSortBy]);

  // CREATE REPORT VIEW & MODAL STATE
  const [isCreateReportView, setIsCreateReportView] = useState(false);
  const [isKeywordTrackerView, setIsKeywordTrackerView] = useState(false);

  useEffect(() => {
    setIsCreateReportView(activeTab === 'geobiz-reports');
    setIsKeywordTrackerView(activeTab === 'geobiz-keywords');
  }, [activeTab, navigationTick]);
  const [reportModalType, setReportModalType] = useState<string>('Custom');
  const [showReportModal, setShowReportModal] = useState(false);

  const [reportFormName, setReportFormName] = useState('');
  const [reportModalSearch, setReportModalSearch] = useState('');
  const [selectedBrandFilter, setSelectedBrandFilter] = useState('All');
  const [selectedGmbIds, setSelectedGmbIds] = useState<string[]>([]);

  // Schedule Report & Email Delivery State
  const [reportDeliveryMode, setReportDeliveryMode] = useState<'schedule' | 'send'>('schedule');
  const [scheduleFrequency, setScheduleFrequency] = useState<'Daily' | 'Monthly' | 'Weekly'>('Monthly');
  const [scheduleWhen, setScheduleWhen] = useState<string>('');
  const [scheduleFormat, setScheduleFormat] = useState<'CSV'>('CSV');
  const [scheduleEmail, setScheduleEmail] = useState<string>('');
  const [openScheduleDropdown, setOpenScheduleDropdown] = useState<null | 'frequency' | 'when' | 'format'>(null);

  // Standalone "Enter email to send report" Modal State
  const [emailSendModalTarget, setEmailSendModalTarget] = useState<{ title: string; type: string; storesCount: number } | null>(null);
  const [emailSendInput, setEmailSendInput] = useState('');

  const monthlyScheduleOptions = useMemo(() => {
    const getSuffix = (n: number) => {
      if (n >= 11 && n <= 13) return 'th';
      const last = n % 10;
      if (last === 1) return 'st';
      if (last === 2) return 'nd';
      if (last === 3) return 'rd';
      return 'th';
    };
    return Array.from({ length: 31 }, (_, i) => {
      const day = i + 1;
      return `${day}${getSuffix(day)} of Every Month`;
    });
  }, []);

  const weeklyScheduleOptions = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const [reportLogsTab, setReportLogsTab] = useState<'Scheduled' | 'Sent'>('Scheduled');
  const [editingScheduledId, setEditingScheduledId] = useState<string | null>(null);
  const [scheduledReportLogs, setScheduledReportLogs] = useState([
    { id: 'sch-1', name: 'test', frequency: 'DAILY', type: 'Performance Report', createdOn: '21-09-2026', scheduledOn: '22-09-2026, 03:44 pm', active: true, recipients: 'roshan.karn@adglobal360.com' },
    { id: 'sch-2', name: 'NADA-ReviewMonthly', frequency: 'MONTHLY', type: 'Review Report', createdOn: '24-07-2026', scheduledOn: '25-07-2026, 05:24 pm', active: true, recipients: 'samiksha.bhateja@adglobal360.com' },
    { id: 'sch-3', name: 'NADA-PerformanceWeekly', frequency: 'WEEKLY', type: 'Performance Report', createdOn: '24-07-2026', scheduledOn: '25-07-2026, 09:30 am', active: true, recipients: 'samiksha.bhateja@adglobal360.com' },
    { id: 'sch-4', name: 'NADA-Daily', frequency: 'DAILY', type: 'Custom Report', createdOn: '24-07-2026', scheduledOn: '25-07-2026, 09:30 am', active: true, recipients: 'samiksha.bhateja@adglobal360.com' }
  ]);
  const [sentReportLogs, setSentReportLogs] = useState([
    { id: 'log-1', name: 'Monthly Performance Report - June 2026', type: 'Performance Report', date: '2026-07-01 (10:30 AM)', stores: 683, format: 'CSV', size: '2.4 MB' },
    { id: 'log-2', name: 'Executive Review Summary', type: 'Review Report', date: '2026-06-15 (04:15 PM)', stores: 45, format: 'CSV', size: '420 KB' },
    { id: 'log-3', name: 'South Zone Mobile Traffic Update', type: 'Performance Mobile', date: '2026-06-01 (09:00 AM)', stores: 12, format: 'CSV', size: '1.1 MB' }
  ]);

  const handleOpenReportModal = (type: string, existingScheduled?: typeof scheduledReportLogs[number]) => {
    setReportModalType(type);
    setOpenScheduleDropdown(null);
    setScheduleFormat('CSV');
    if (existingScheduled) {
      setEditingScheduledId(existingScheduled.id);
      setReportFormName(existingScheduled.name);
      setReportDeliveryMode('schedule');
      const upperFreq = existingScheduled.frequency.toUpperCase();
      setScheduleFrequency(upperFreq === 'DAILY' ? 'Daily' : upperFreq === 'WEEKLY' ? 'Weekly' : 'Monthly');
      setScheduleWhen(upperFreq === 'DAILY' ? 'Every Day at 6:00 AM' : upperFreq === 'WEEKLY' ? 'Monday' : '1st of Every Month');
      setScheduleEmail(existingScheduled.recipients || '');
      setSelectedGmbIds((prev) => (prev.length > 0 ? prev : ['st-1', 'st-2', 'st-3', 'st-4', 'st-5']));
      setShowReportModal(true);
      return;
    }
    setEditingScheduledId(null);
    setSelectedGmbIds([]);
    setReportDeliveryMode('schedule');
    setScheduleFrequency('Monthly');
    setScheduleWhen('');
    setScheduleEmail('');
    const dateStr = 'July 2026';
    if (type === 'Custom') setReportFormName(`Custom GMB Report - ${dateStr}`);
    else if (type === 'Performance') setReportFormName(`Performance Report - ${dateStr}`);
    else if (type === 'Review') setReportFormName(`Review & Rating Report - ${dateStr}`);
    else if (type === 'Performance Desktop') setReportFormName(`Desktop Performance Report - ${dateStr}`);
    else if (type === 'Performance Mobile') setReportFormName(`Mobile Performance Report - ${dateStr}`);
    else setReportFormName(`${type} Report - ${dateStr}`);

    setShowReportModal(true);
  };

  const handleGenerateReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportFormName.trim()) {
      showToast('Please enter a valid report name.');
      return;
    }
    if (selectedGmbIds.length === 0) {
      showToast('Please select at least 1 GMB location.');
      return;
    }
    if (reportDeliveryMode === 'schedule' && scheduleFrequency !== 'Daily' && !scheduleWhen) {
      showToast(`Please select a ${scheduleFrequency === 'Monthly' ? 'date of every month' : 'day of week'}.`);
      return;
    }
    if (!scheduleEmail.trim() || !scheduleEmail.includes('@')) {
      showToast('Please enter a valid recipient email address.');
      return;
    }

    const normalizedType = reportModalType.endsWith('Report') ? reportModalType : `${reportModalType} Report`;

    if (editingScheduledId) {
      setScheduledReportLogs(prev => prev.map(item => (
        item.id === editingScheduledId
          ? {
              ...item,
              name: reportFormName.trim(),
              frequency: scheduleFrequency.toUpperCase(),
              scheduledOn: `${scheduleWhen || 'Daily'}, 06:00 am`,
              recipients: scheduleEmail.trim(),
            }
          : item
      )));
      setEditingScheduledId(null);
      setShowReportModal(false);
      showToast(`Updated scheduled report "${reportFormName.trim()}".`);
      return;
    }

    if (reportDeliveryMode === 'schedule') {
      setScheduledReportLogs(prev => [
        {
          id: `sch-${Date.now()}`,
          name: reportFormName.trim(),
          frequency: scheduleFrequency.toUpperCase(),
          type: normalizedType,
          createdOn: '23-12-2026',
          scheduledOn: `${scheduleWhen || 'Daily'}, 06:00 am`,
          active: true,
          recipients: scheduleEmail.trim(),
        },
        ...prev,
      ]);
      setReportLogsTab('Scheduled');
      setShowReportModal(false);
      showToast(`Scheduled "${reportFormName.trim()}" (${scheduleFormat}) to ${scheduleEmail.trim()}.`);
      return;
    }

    const newLog = {
      id: `log-${Date.now()}`,
      name: reportFormName.trim(),
      type: normalizedType,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      stores: selectedGmbIds.length,
      format: scheduleFormat,
      size: '180 KB',
    };

    setSentReportLogs(prev => [newLog, ...prev]);
    setReportLogsTab('Sent');
    setShowReportModal(false);
    showToast(`Report "${reportFormName.trim()}" (${scheduleFormat}) sent to ${scheduleEmail.trim()}!`);
  };

  const handleConfirmEmailSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailSendModalTarget) return;
    if (!emailSendInput.trim() || !emailSendInput.includes('@')) {
      showToast('Please enter a valid email address.');
      return;
    }
    const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 16);
    setSentReportLogs(prev => [
      {
        id: `log-${Date.now()}`,
        name: emailSendModalTarget.title,
        type: emailSendModalTarget.type,
        date: nowStr,
        stores: emailSendModalTarget.storesCount,
        format: 'CSV',
        size: '240 KB',
      },
      ...prev,
    ]);
    showToast(`Sent "${emailSendModalTarget.title}" (CSV) to ${emailSendInput.trim()}.`);
    setReportLogsTab('Sent');
    setEmailSendInput('');
    setEmailSendModalTarget(null);
  };

  // Filter option definitions (Outlet at end)
  const filterOptions = {
    channel: ['All', 'bajaj mc', 'chetak', 'ktm', 'triumph'],
    zone: ['NORTH', 'SOUTH', 'EAST', 'WEST', 'CENTRAL'],
    region: ['DELHI NCR', 'MAHARASHTRA', 'KARNATAKA', 'MANIPUR', 'WEST BENGAL', 'ASSAM', 'FLORIDA', 'CALIFORNIA'],
    city: ['GURUGRAM', 'DELHI', 'PUNE', 'BANGALORE', 'SANGAMNER', 'SATANA', 'IMPHAL', 'BANGAON', 'MIAMI'],
    parentDealer: ['JSB Bajaj', 'Malpani Bajaj', 'Sai Service', 'Siddhi Bajaj', 'Kin Automotive', 'Highway Motors', 'Triumph India'],
    outlet: ['Wakdewadi Main Outlet', 'Tilak Nagar Branch', 'Indiranagar Experience Center', 'CP Flagship Outlet', 'Imphal Dealer Outlet', 'Bangaon Service Hub', 'Sector 14 Outlet', 'Suyog Colony Branch', 'Bangaon Main Branch', 'Nagaon Dealer Outlet', 'Devanahalli Flagship', 'Deep Nagar Outlet', 'Indiranagar Hub']
  };

  const filterLabels: Record<string, string> = {
    channel: 'Channel',
    zone: 'Zone',
    region: 'Region',
    city: 'City',
    parentDealer: 'Parent Dealer',
    outlet: 'Outlet'
  };

  const activeFilterCount = useMemo(() => {
    return Object.values(filters).filter(arr => Array.isArray(arr) && arr.length > 0).length;
  }, [filters]);

  const handleClearFilters = () => {
    setFilters({
      channel: [],
      zone: [],
      region: [],
      city: [],
      parentDealer: [],
      serviceType: [],
      outlet: []
    });
    setSelectedAuditMetrics([]);
    showToast('Reset all quick filters.');
  };

  // GeoBiz Updates Tab States (Starts BLANK by default as requested)
  const [updatesSubTab, setUpdatesSubTab] = useState<'UPLOADS' | 'OFFER' | 'EVENT'>('UPLOADS');
  const [postTargetStore, setPostTargetStore] = useState<string>('Select Business Name');
  const [postImage, setPostImage] = useState<string | null>(null);
  const [postCaption, setPostCaption] = useState<string>('');
  const [postCta, setPostCta] = useState<string>('NONE');

  // Offer Tab States (Blank Form Default)
  const [offerTitle, setOfferTitle] = useState<string>('');
  const [offerStartDate, setOfferStartDate] = useState<string>('');
  const [offerEndDate, setOfferEndDate] = useState<string>('');
  const [offerDetails, setOfferDetails] = useState<string>('');
  const [offerVoucherCode, setOfferVoucherCode] = useState<string>('');
  const [offerRedeemLink, setOfferRedeemLink] = useState<string>('');
  const [offerTerms, setOfferTerms] = useState<string>('');

  // Event Tab States (Blank Form Default)
  const [eventTitle, setEventTitle] = useState<string>('');
  const [eventStartDate, setEventStartDate] = useState<string>('');
  const [eventEndDate, setEventEndDate] = useState<string>('');
  const [eventStartTime, setEventStartTime] = useState<string>('');
  const [eventEndTime, setEventEndTime] = useState<string>('');
  const [eventDetails, setEventDetails] = useState<string>('');
  const [eventCta, setEventCta] = useState<string>('NONE');

  // Inline Updates Location Filter & Applied Tags States
  const [showInlineUpdatesFilter, setShowInlineUpdatesFilter] = useState<boolean>(false);

  // Array-based multi-select state (empty array = nothing selected / "All")
  const [tempUpdatesFilters, setTempUpdatesFilters] = useState<{
    channel: string[];
    zone: string[];
    region: string[];
    city: string[];
    parentDealer: string[];
    serviceType: string[];
    outlet: string[];
  }>({
    channel: [],
    zone: [],
    region: [],
    city: [],
    parentDealer: [],
    serviceType: [],
    outlet: []
  });

  const [appliedUpdatesFilters, setAppliedUpdatesFilters] = useState<{
    channel: string[];
    zone: string[];
    region: string[];
    city: string[];
    parentDealer: string[];
    serviceType: string[];
    outlet: string[];
  }>({
    channel: [],
    zone: [],
    region: [],
    city: [],
    parentDealer: [],
    serviceType: [],
    outlet: []
  });

  // Open dropdown state for inline filter pills
  const [inlineOpenDropdown, setInlineOpenDropdown] = useState<string | null>(null);

  // Active filter tags for Updates tab — one tag per selected value in each array
  const activeUpdatesFilterTags = useMemo(() => {
    const labels: Record<string, string> = {
      channel: 'Channel',
      zone: 'Zone',
      region: 'Region',
      city: 'City',
      parentDealer: 'Parent Dealer',
      serviceType: 'Service Type',
      outlet: 'Outlet'
    };
    const tags: Array<{ key: string; val: string; label: string }> = [];
    Object.keys(appliedUpdatesFilters).forEach(k => {
      const arr = appliedUpdatesFilters[k as keyof typeof appliedUpdatesFilters];
      if (Array.isArray(arr)) {
        arr.forEach(val => {
          tags.push({ key: k, val, label: labels[k] || k });
        });
      }
    });
    return tags;
  }, [appliedUpdatesFilters]);

  const handleRemoveUpdatesFilterTag = (key: string, val: string) => {
    setAppliedUpdatesFilters(prev => ({ ...prev, [key]: (prev[key as keyof typeof prev] as string[]).filter(v => v !== val) }));
    setTempUpdatesFilters(prev => ({ ...prev, [key]: (prev[key as keyof typeof prev] as string[]).filter(v => v !== val) }));
    showToast('Removed filter.');
  };

  const handleClearUpdatesFilters = () => {
    const cleared = { channel: [], zone: [], region: [], city: [], parentDealer: [], serviceType: [], outlet: [] };
    setAppliedUpdatesFilters(cleared);
    setTempUpdatesFilters(cleared);
    setPostTargetStore('Select Business Name');
    showToast('Cleared all location filters.');
  };

  // Dynamic Audit Stores Data List covering all GeoBiz outlets with full audit metrics
  const auditStoresList = [
    {
      name: 'Triumph Imphal',
      code: '14390',
      zone: 'EAST',
      region: 'MANIPUR',
      city: 'IMPHAL',
      parentDealer: 'Triumph India',
      serviceType: 'Sales & Showroom',
      outlet: 'Imphal Dealer Outlet',
      grade: 'Grade C',
      percent: 65,
      verified: 'Yes',
      logo: 'Yes',
      cover: 'Yes',
      customerImages: 'Yes',
      nameCheck: 'Yes',
      categoryCheck: 'Yes',
      addressCheck: 'Yes',
      hours: 'Yes',
      website: 'No',
      phone: 'Yes',
      description: 'Yes',
      rating: '5.00',
      resp: '0.00%',
      rev7: '0',
      rev15: '0',
      rev30: '2',
      post: 'No',
      address: '1st Floor NH-2 Airport Road opposite Shivz Mahindra Showroom, Imphal, Manipur, 795001',
      channel: 'triumph'
    },
    {
      name: 'Sai Service Bajaj',
      code: '10001',
      zone: 'WEST',
      region: 'MAHARASHTRA',
      city: 'PUNE',
      parentDealer: 'Sai Service',
      serviceType: 'Service & Spares',
      outlet: 'Wakdewadi Main Outlet',
      grade: 'Grade A',
      percent: 94,
      verified: 'Yes',
      logo: 'Yes',
      cover: 'Yes',
      customerImages: 'Yes',
      nameCheck: 'Yes',
      categoryCheck: 'Yes',
      addressCheck: 'Yes',
      hours: 'Yes',
      website: 'Yes',
      phone: 'Yes',
      description: 'Yes',
      rating: '4.80',
      resp: '95.00%',
      rev7: '4',
      rev15: '12',
      rev30: '32',
      post: 'Yes',
      address: 'Orange City Hospital Square, Kamala Chowk, Nagpur, Maharashtra 440025',
      channel: 'bajaj mc'
    },
    {
      name: 'JSB Bajaj',
      code: '10057',
      zone: 'NORTH',
      region: 'DELHI NCR',
      city: 'DELHI',
      parentDealer: 'JSB Bajaj',
      serviceType: 'Sales & Showroom',
      outlet: 'Tilak Nagar Branch',
      grade: 'Grade B',
      percent: 82,
      verified: 'Yes',
      logo: 'Yes',
      cover: 'Yes',
      customerImages: 'Yes',
      nameCheck: 'Yes',
      categoryCheck: 'Yes',
      addressCheck: 'Yes',
      hours: 'Yes',
      website: 'Yes',
      phone: 'Yes',
      description: 'Yes',
      rating: '4.20',
      resp: '80.00%',
      rev7: '1',
      rev15: '3',
      rev30: '8',
      post: 'Yes',
      address: '392, 100 Feet Road, Gandhipuram, Coimbatore',
      channel: 'bajaj mc'
    },
    {
      name: 'KTM Central',
      code: '10177',
      zone: 'CENTRAL',
      region: 'DELHI NCR',
      city: 'GURUGRAM',
      parentDealer: 'JSB Bajaj',
      serviceType: 'Sales & Showroom',
      outlet: 'CP Flagship Outlet',
      grade: 'Grade B',
      percent: 79,
      verified: 'Yes',
      logo: 'Yes',
      cover: 'Yes',
      customerImages: 'No',
      nameCheck: 'Yes',
      categoryCheck: 'Yes',
      addressCheck: 'Yes',
      hours: 'Yes',
      website: 'No',
      phone: 'Yes',
      description: 'Yes',
      rating: '4.50',
      resp: '50.00%',
      rev7: '0',
      rev15: '2',
      rev30: '5',
      post: 'No',
      address: 'Badnera Rd, behind Bhartiya College, Sharda Nagar, Amravati, Maharashtra 444605',
      channel: 'ktm'
    },
    {
      name: 'KTM BANGAON',
      code: 'A12406',
      zone: 'NORTH',
      region: 'WEST BENGAL',
      city: 'BANGAON',
      parentDealer: 'KTM India',
      serviceType: 'Sales & Showroom',
      outlet: 'Bangaon Main Branch',
      grade: 'Grade B',
      percent: 84,
      verified: 'Yes',
      logo: 'Yes',
      cover: 'Yes',
      customerImages: 'Yes',
      nameCheck: 'Yes',
      categoryCheck: 'Yes',
      addressCheck: 'Yes',
      hours: 'Yes',
      website: 'Yes',
      phone: 'Yes',
      description: 'Yes',
      rating: '5.00',
      resp: '64.00%',
      rev7: '2',
      rev15: '5',
      rev30: '11',
      post: 'Yes',
      address: 'Subhas Pally Rd, Bangaon, West Bengal 743235',
      channel: 'ktm'
    },
    {
      name: 'Triumph Nagaon',
      code: '14248',
      zone: 'EAST',
      region: 'ASSAM',
      city: 'NAGAON',
      parentDealer: 'Triumph India',
      serviceType: 'Sales & Showroom',
      outlet: 'Nagaon Dealer Outlet',
      grade: 'Grade C',
      percent: 61,
      verified: 'Yes',
      logo: 'Yes',
      cover: 'No',
      customerImages: 'Yes',
      nameCheck: 'Yes',
      categoryCheck: 'Yes',
      addressCheck: 'Yes',
      hours: 'Yes',
      website: 'No',
      phone: 'Yes',
      description: 'No',
      rating: '4.10',
      resp: '0.00%',
      rev7: '0',
      rev15: '0',
      rev30: '1',
      post: 'No',
      address: 'AT Road Nagaon, Sensuwa, Assam, 782002',
      channel: 'triumph'
    },
    {
      name: 'JSB Bajaj Gurugram',
      code: '13565',
      zone: 'NORTH',
      region: 'DELHI NCR',
      city: 'GURUGRAM',
      parentDealer: 'JSB Bajaj',
      serviceType: 'Sales & Showroom',
      outlet: 'Sector 14 Outlet',
      grade: 'Grade A',
      percent: 96,
      verified: 'Yes',
      logo: 'Yes',
      cover: 'Yes',
      customerImages: 'Yes',
      nameCheck: 'Yes',
      categoryCheck: 'Yes',
      addressCheck: 'Yes',
      hours: 'Yes',
      website: 'Yes',
      phone: 'Yes',
      description: 'Yes',
      rating: '4.70',
      resp: '92.00%',
      rev7: '6',
      rev15: '14',
      rev30: '29',
      post: 'Yes',
      address: 'Ground Floor, Surya Kiran Complex, Sector 14, Gurugram, Haryana, 122007',
      channel: 'bajaj mc'
    },
    {
      name: 'Malpani Bajaj Sangamner',
      code: '13334',
      zone: 'WEST',
      region: 'MAHARASHTRA',
      city: 'SANGAMNER',
      parentDealer: 'Malpani Bajaj',
      serviceType: 'Service & Spares',
      outlet: 'Suyog Colony Branch',
      grade: 'Grade B',
      percent: 86,
      verified: 'Yes',
      logo: 'Yes',
      cover: 'Yes',
      customerImages: 'Yes',
      nameCheck: 'Yes',
      categoryCheck: 'Yes',
      addressCheck: 'Yes',
      hours: 'Yes',
      website: 'Yes',
      phone: 'Yes',
      description: 'Yes',
      rating: '4.10',
      resp: '74.50%',
      rev7: '3',
      rev15: '7',
      rev30: '16',
      post: 'Yes',
      address: 'Nashik - Pune Hwy, opposite Market Yard, Sangamner, Maharashtra, 422605',
      channel: 'bajaj mc'
    },
    {
      name: 'Triumph Devanahalli',
      code: 'S14192',
      zone: 'SOUTH',
      region: 'KARNATAKA',
      city: 'BANGALORE',
      parentDealer: 'Triumph India',
      serviceType: 'Sales & Showroom',
      outlet: 'Devanahalli Flagship',
      grade: 'Grade C',
      percent: 68,
      verified: 'Yes',
      logo: 'Yes',
      cover: 'Yes',
      customerImages: 'No',
      nameCheck: 'Yes',
      categoryCheck: 'Yes',
      addressCheck: 'Yes',
      hours: 'Yes',
      website: 'Yes',
      phone: 'Yes',
      description: 'No',
      rating: '4.30',
      resp: '20.00%',
      rev7: '0',
      rev15: '1',
      rev30: '3',
      post: 'No',
      address: 'NH-44 Airport Approach Road, Devanahalli, Bengaluru, Karnataka, 562110',
      channel: 'triumph'
    },
    {
      name: 'Siddhi Bajaj Satana',
      code: '13056',
      zone: 'WEST',
      region: 'MAHARASHTRA',
      city: 'SATANA',
      parentDealer: 'Siddhi Bajaj',
      serviceType: 'Sales & Showroom',
      outlet: 'Deep Nagar Outlet',
      grade: 'Grade C',
      percent: 58,
      verified: 'No',
      logo: 'Yes',
      cover: 'No',
      customerImages: 'Yes',
      nameCheck: 'Yes',
      categoryCheck: 'Yes',
      addressCheck: 'Yes',
      hours: 'No',
      website: 'No',
      phone: 'Yes',
      description: 'Yes',
      rating: '3.70',
      resp: '12.00%',
      rev7: '0',
      rev15: '1',
      rev30: '4',
      post: 'No',
      address: 'Tahsil Road, Deep Nagar, Satana, Maharashtra 423301',
      channel: 'bajaj mc'
    },
    {
      name: 'Chetak Experience Center',
      code: 'CH8801',
      zone: 'SOUTH',
      region: 'KARNATAKA',
      city: 'BANGALORE',
      parentDealer: 'Chetak Hub',
      serviceType: 'EV Experience Center',
      outlet: 'Indiranagar Hub',
      grade: 'Grade A',
      percent: 98,
      verified: 'Yes',
      logo: 'Yes',
      cover: 'Yes',
      customerImages: 'Yes',
      nameCheck: 'Yes',
      categoryCheck: 'Yes',
      addressCheck: 'Yes',
      hours: 'Yes',
      website: 'Yes',
      phone: 'Yes',
      description: 'Yes',
      rating: '4.80',
      resp: '96.00%',
      rev7: '5',
      rev15: '16',
      rev30: '38',
      post: 'Yes',
      address: '100 Feet Rd, HAL 2nd Stage, Indiranagar, Bengaluru, Karnataka 560038',
      channel: 'chetak'
    }
  ];

  // Audit Report Sub-View States
  const [auditSubTab, setAuditSubTab] = useState<'SCORES' | 'PROFILE CRAWLER'>('SCORES');
  const [auditStoreSelect, setAuditStoreSelect] = useState<string>('Triumph Imphal - 14390');
  // Filter auditStoresList dynamically based on active filters
  const filteredAuditStores = useMemo(() => {
    return auditStoresList.filter(store => {
      if (filters.channel && filters.channel.length > 0 && !filters.channel.some(c => c.toLowerCase() === (store.channel || '').toLowerCase())) return false;
      if (filters.zone && filters.zone.length > 0 && !filters.zone.map(z => z.toUpperCase()).includes(store.zone.toUpperCase())) return false;
      if (filters.region && filters.region.length > 0 && !filters.region.map(r => r.toUpperCase()).includes(store.region.toUpperCase())) return false;
      if (filters.city && filters.city.length > 0 && !filters.city.map(c => c.toUpperCase()).includes(store.city.toUpperCase())) return false;
      if (filters.parentDealer && filters.parentDealer.length > 0 && !filters.parentDealer.map(d => d.toLowerCase()).some(d => store.parentDealer.toLowerCase().includes(d))) return false;
      if (filters.serviceType && filters.serviceType.length > 0 && !filters.serviceType.map(s => s.toUpperCase()).includes(store.serviceType.toUpperCase())) return false;
      if (filters.outlet && filters.outlet.length > 0 && !filters.outlet.map(o => o.toUpperCase()).includes(store.outlet.toUpperCase())) return false;
      return true;
    });
  }, [filters]);

  // Keep auditStoreSelect pointing to a valid store in the filtered list
  useEffect(() => {
    if (filteredAuditStores.length > 0) {
      const exists = filteredAuditStores.some(s => `${s.name} - ${s.code}` === auditStoreSelect);
      if (!exists) {
        setAuditStoreSelect(`${filteredAuditStores[0].name} - ${filteredAuditStores[0].code}`);
      }
    } else {
      setAuditStoreSelect('No stores match filters');
    }
  }, [filteredAuditStores, auditStoreSelect]);

  const [scoresSearch, setScoresSearch] = useState<string>('');
  const [selectedAuditMetrics, setSelectedAuditMetrics] = useState<string[]>([]);
  const [crawlerSearch, setCrawlerSearch] = useState<string>('');
  const [hideMatchedRecords, setHideMatchedRecords] = useState<boolean>(false);

  type AuditStoreRow = (typeof auditStoresList)[number];
  interface AuditMetricCardDef {
    key: string;
    label: string;
    filterLabel: string;
    issueBadge: string;
    okBadge: string;
    avgLabel?: string;
    icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
    iconColor: string;
    isMissing: (store: AuditStoreRow) => boolean;
  }

  const auditDashboardCards = useMemo<AuditMetricCardDef[]>(() => {
    const count = filteredAuditStores.length;
    const avgResp = count > 0
      ? Math.round(filteredAuditStores.reduce((sum, s) => sum + (parseFloat(s.resp) || 0), 0) / count)
      : 0;
    const avgRev7 = count > 0
      ? (filteredAuditStores.reduce((sum, s) => sum + (Number(s.rev7) || 0), 0) / count).toFixed(1)
      : '0';
    const avgRev15 = count > 0
      ? (filteredAuditStores.reduce((sum, s) => sum + (Number(s.rev15) || 0), 0) / count).toFixed(1)
      : '0';

    return [
      { key: 'verified', label: 'Verified', filterLabel: 'Unverified', issueBadge: 'Unverified', okBadge: 'All Clear', icon: ShieldCheck, iconColor: 'text-success-dark bg-success-container/90 border-success/80', isMissing: s => s.verified === 'No' },
      { key: 'nameCheck', label: 'Name', filterLabel: 'Name Missing', issueBadge: 'Missing', okBadge: 'All Clear', icon: Store, iconColor: 'text-primary bg-primary-container/90 border-primary/80', isMissing: s => s.nameCheck === 'No' },
      { key: 'categoryCheck', label: 'Category', filterLabel: 'Category Missing', issueBadge: 'Missing', okBadge: 'All Clear', icon: Tag, iconColor: 'text-indigo-600 bg-indigo-50/90 border-indigo-200/80', isMissing: s => s.categoryCheck === 'No' },
      { key: 'addressCheck', label: 'Address', filterLabel: 'Address Missing', issueBadge: 'Missing', okBadge: 'All Clear', icon: MapPin, iconColor: 'text-sky-600 bg-sky-50/90 border-sky-200/80', isMissing: s => s.addressCheck === 'No' },
      { key: 'hours', label: 'Hours', filterLabel: 'Hours Missing', issueBadge: 'Missing', okBadge: 'All Clear', icon: Clock, iconColor: 'text-on-warning-container bg-warning-container/90 border-warning/80', isMissing: s => s.hours === 'No' },
      { key: 'phone', label: 'Phone', filterLabel: 'Phone Missing', issueBadge: 'Missing', okBadge: 'All Clear', icon: Phone, iconColor: 'text-cyan-600 bg-cyan-50/90 border-cyan-200/80', isMissing: s => s.phone === 'No' },
      { key: 'website', label: 'Website', filterLabel: 'Website Missing', issueBadge: 'Missing', okBadge: 'All Clear', icon: Globe, iconColor: 'text-primary bg-primary-container/90 border-primary/80', isMissing: s => s.website === 'No' },
      { key: 'logo', label: 'Logo', filterLabel: 'Logo Missing', issueBadge: 'Missing', okBadge: 'All Clear', icon: ImageIcon, iconColor: 'text-violet-600 bg-violet-50/90 border-violet-200/80', isMissing: s => s.logo === 'No' },
      { key: 'cover', label: 'Cover Photo', filterLabel: 'Cover Missing', issueBadge: 'Missing', okBadge: 'All Clear', icon: Layers, iconColor: 'text-on-error-container bg-error-container/90 border-error/80', isMissing: s => s.cover === 'No' },
      { key: 'customerImages', label: 'Cust. Images', filterLabel: 'Cust. Images Missing', issueBadge: 'Missing', okBadge: 'All Clear', icon: Camera, iconColor: 'text-pink-600 bg-pink-50/90 border-pink-200/80', isMissing: s => s.customerImages === 'No' },
      { key: 'description', label: 'Description', filterLabel: 'Description Missing', issueBadge: 'Missing', okBadge: 'All Clear', icon: FileText, iconColor: 'text-text-secondary bg-bg-surface-secondary/90 border-border-default/80', isMissing: s => s.description === 'No' },
      { key: 'post', label: 'Post', filterLabel: 'Post Missing', issueBadge: 'Missing', okBadge: 'All Clear', icon: Send, iconColor: 'text-indigo-600 bg-indigo-50/90 border-indigo-200/80', isMissing: s => s.post === 'No' },
      { key: 'resp', label: 'Resp. %', filterLabel: '0% Review Response', avgLabel: `${avgResp}% Avg.`, issueBadge: 'At 0%', okBadge: 'All Clear', icon: MessageSquare, iconColor: 'text-on-warning-container bg-warning-container/90 border-warning/80', isMissing: s => s.resp === '0.00%' },
      { key: 'rev7', label: 'Rev 7d', filterLabel: 'No Reviews (7d)', avgLabel: `${avgRev7} Avg.`, issueBadge: 'No Rev', okBadge: 'All Clear', icon: Star, iconColor: 'text-success-dark bg-success-container/90 border-success/80', isMissing: s => s.rev7 === '0' },
      { key: 'rev15', label: 'Rev 15d', filterLabel: 'No Reviews (15d)', avgLabel: `${avgRev15} Avg.`, issueBadge: 'No Rev', okBadge: 'All Clear', icon: BarChart2, iconColor: 'text-primary bg-primary-container/90 border-primary/80', isMissing: s => s.rev15 === '0' }
    ];
  }, [filteredAuditStores]);

  const activeAuditMetrics = useMemo(() => {
    return auditDashboardCards.filter(m => selectedAuditMetrics.includes(m.key));
  }, [auditDashboardCards, selectedAuditMetrics]);

  const toggleAuditMetric = (key: string) => {
    setSelectedAuditMetrics(prev => (prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]));
  };

  const tableAuditStores = useMemo(() => {
    const base = filteredAuditStores.length > 0 ? filteredAuditStores : [];
    return base.filter(store => {
      if (activeAuditMetrics.length > 0 && !activeAuditMetrics.some(m => m.isMissing(store))) return false;
      if (scoresSearch.trim() !== '') {
        const q = scoresSearch.toLowerCase();
        return (
          store.name.toLowerCase().includes(q) ||
          store.code.toLowerCase().includes(q) ||
          store.city.toLowerCase().includes(q) ||
          store.region.toLowerCase().includes(q) ||
          store.zone.toLowerCase().includes(q) ||
          store.grade.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [filteredAuditStores, activeAuditMetrics, scoresSearch]);

  const handleDownloadScoresCSV = () => {
    const headers = [
      'S.No.',
      'Outlet Name',
      'Store Code',
      'Zone',
      'Region',
      'City',
      'Grade',
      'Score %',
      'Verified',
      'Logo',
      'Cover',
      'Customer Images',
      'Name',
      'Category',
      'Address',
      'Hours',
      'Website',
      'Phone',
      'Description',
      'Rating',
      'Reviews Responding %',
      'Reviews (7d)',
      'Reviews (15d)',
      'Reviews (30d)',
      'Post'
    ];
    const csvRows = tableAuditStores.map((s, idx) => [
      idx + 1,
      `"${s.name}"`,
      `"${s.code}"`,
      `"${s.zone}"`,
      `"${s.region}"`,
      `"${s.city}"`,
      `"${s.grade}"`,
      `${s.percent}%`,
      `"${s.verified}"`,
      `"${s.logo}"`,
      `"${s.cover}"`,
      `"${s.customerImages}"`,
      `"${s.nameCheck}"`,
      `"${s.categoryCheck}"`,
      `"${s.addressCheck}"`,
      `"${s.hours}"`,
      `"${s.website}"`,
      `"${s.phone}"`,
      `"${s.description}"`,
      s.rating,
      `"${s.resp}"`,
      s.rev7,
      s.rev15,
      s.rev30,
      `"${s.post}"`
    ]);
    const csvContent = [headers.join(','), ...csvRows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `GeoBiz_All_Outlets_Audit_Scores.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(`Downloaded Audit Scores table for ${tableAuditStores.length} outlets (CSV)`);
  };

  // Hover state for line chart tooltip & granularity menu
  const [hoveredChartIdx, setHoveredChartIdx] = useState<number | null>(null);
  const [isGranularityMenuOpen, setIsGranularityMenuOpen] = useState(false);

  // Toast / Report notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const mockCrawlerRows = [
    {
      code: '10001',
      masterName: 'bajaj auto - arun bajaj',
      crawledName: 'arun bajaj, khamla chowk, nagpur',
      masterAddress: 'Orange City Hospital Square, Kamala Chowk, Khamla, Nagpur, Maharashtra 440025',
      crawledAddress: 'Patni Plaza Orange City Hospital Square Kamala Chowk, Khamla',
      masterPhone: '9167030860',
      crawledPhone: 'Matched',
      masterUrl: 'arun-bajaj-khamla-nagpur.com',
      crawledUrl: 'Matched',
      matched: true
    },
    {
      code: '10057',
      masterName: 'jaikrishnaa bajaj coimbatore',
      crawledName: 'jaikrishnaa bajaj, saibaba colony, coimbatore',
      masterAddress: '392, 100 Feet Road, Gandhipuram, Coimbatore',
      crawledAddress: 'Shop No. 7 & 8, Gowtham Complex Mettupalayam Road Saibaba Colony',
      masterPhone: '9619295288',
      crawledPhone: 'Crawled data not available',
      masterUrl: 'jaikrishnaa-bajaj-gandhipuram-coimbatore.com',
      crawledUrl: 'Matched',
      matched: false
    },
    {
      code: '10177',
      masterName: 'kushal bajaj',
      crawledName: 'kushal bajaj, sharda nagar, amravati',
      masterAddress: 'Badnera Rd, behind Bhartiya College, Sharda Nagar, Amravati, Maharashtra 444605',
      crawledAddress: 'Badnera Road behind Bhartiya College Sharda Nagar',
      masterPhone: '8879941698',
      crawledPhone: '8291014295',
      masterUrl: 'kushal-bajaj-sharda-nagar-amravati.com',
      crawledUrl: 'Matched',
      matched: true
    },
    {
      code: '10187',
      masterName: 'k p mutha sales & service',
      crawledName: 'k p mutha bajaj, prabhavati nagar, parbhani',
      masterAddress: 'Parbhani-Jintur Rd, Prabhavati Nagar, Parbhani, Maharashtra 431401',
      crawledAddress: 'Parbhani - Jintur Road Prabhavati Nagar',
      masterPhone: 'No data found in the Master',
      crawledPhone: '8879937717',
      masterUrl: 'kpmutha-bajaj-prabhavati-nagar-parbhani.com',
      crawledUrl: 'Matched',
      matched: true
    },
    {
      code: '10219',
      masterName: 'No data found in the Master',
      crawledName: 'mgb bajaj automobiles',
      masterAddress: 'Plot No .11, Rithwik Enclave, Current Office Centre, Nellore DT',
      crawledAddress: 'Ground Floor, Flat Number 11, GNT Road beside Nanda Orbit, Mall Rithwik Enclave',
      masterPhone: '8291898769',
      crawledPhone: 'Matched',
      masterUrl: 'No data found in the Master',
      crawledUrl: 'mgbrothers.com',
      matched: false
    },
    {
      code: '10257',
      masterName: 'pagariya bajaj',
      crawledName: 'pagariya auto centre bajaj, mehrun, jalgaon',
      masterAddress: 'Nehru Chowk, Station Road, Jalgaon, Maharashtra, 425001',
      crawledAddress: 'Nehru Chowk Station Road',
      masterPhone: '9167085970',
      crawledPhone: 'Matched',
      masterUrl: 'pagariya-bajaj-midc-road-jalgaon.com',
      crawledUrl: 'Matched',
      matched: true
    },
    {
      code: '10268',
      masterName: 'bajaj auto (pagariya auto centre, aurangabad, adalat road)',
      crawledName: 'pagariya auto centre bajaj, adalat road, chhatrapati sambhajinagar',
      masterAddress: 'C/o Pagariya Tower Adalat Road, Opp: Dist Court, Chhatrapati Sambhajinagar, Maharashtra 431005',
      crawledAddress: 'C/o Pagariya Tower Adalat Road, Opp: Dist Court',
      masterPhone: '9167086697',
      crawledPhone: 'Matched',
      masterUrl: 'pagariya-bajaj-man-mandir-aurangbad.com',
      crawledUrl: 'Matched',
      matched: true
    }
  ];

  // Metric cards definitions with dynamic data generator based on filters
  const metrics: MetricCardData[] = useMemo(() => {
    const filterFactor = activeFilterCount > 0 ? Math.max(0.2, 1 - activeFilterCount * 0.15) : 1;
    const factor = filterFactor;
    const scaleSeries = (arr: number[]) => arr.map(v => Math.round(v * factor));

    return [
      {
        id: 'search',
        label: 'Searches',
        value: Math.round(4241879 * factor).toLocaleString(),
        numValue: Math.round(4241879 * factor),
        icon: Search,
        color: 'text-primary bg-primary-container/90 border-primary/80',
        chartData: scaleSeries([68000, 66000, 78000, 67000, 68000, 77000, 68000, 72000, 82000, 73000, 76000, 70000, 65000, 72000, 64426, 74000, 63000, 71000])
      },
      {
        id: 'websiteClicks',
        label: 'Website Clicks',
        value: Math.round(14196 * factor).toLocaleString(),
        numValue: Math.round(14196 * factor),
        icon: Globe,
        color: 'text-indigo-600 bg-indigo-50/90 border-indigo-200/80',
        chartData: scaleSeries([420, 480, 510, 490, 530, 620, 580, 610, 720, 690, 640, 590, 610, 680, 650, 710, 580, 640])
      },
      {
        id: 'reviews',
        label: 'Reviews',
        value: Math.round(212190 * factor).toLocaleString(),
        numValue: Math.round(212190 * factor),
        icon: MessageSquare,
        color: 'text-on-warning-container bg-warning-container/90 border-warning/80',
        chartData: scaleSeries([3200, 3100, 3800, 3500, 3900, 4200, 3950, 4100, 4600, 4300, 4100, 3900, 4050, 4400, 4150, 4500, 3800, 4200])
      },
      {
        id: 'ratings',
        label: 'Avg ratings',
        value: '4.08',
        numValue: 4.08,
        icon: Star,
        color: 'text-success-dark bg-success-container/90 border-success/80',
        chartData: [4.1, 4.0, 4.2, 4.1, 4.1, 4.2, 4.0, 4.1, 4.3, 4.2, 4.1, 4.0, 4.1, 4.2, 4.1, 4.2, 4.0, 4.1]
      },
      {
        id: 'call',
        label: 'Calls',
        value: Math.round(251094 * factor).toLocaleString(),
        numValue: Math.round(251094 * factor),
        icon: Phone,
        color: 'text-on-error-container bg-error-container/90 border-error/80',
        chartData: scaleSeries([3800, 3600, 4200, 3900, 4100, 4800, 4300, 4600, 5200, 4900, 4700, 4200, 4400, 4900, 4600, 5100, 4300, 4700])
      },
      {
        id: 'directions',
        label: 'Directions',
        value: Math.round(342884 * factor).toLocaleString(),
        numValue: Math.round(342884 * factor),
        icon: Navigation,
        color: 'text-purple-600 bg-purple-50/90 border-purple-200/80',
        chartData: scaleSeries([5200, 5000, 5800, 5400, 5700, 6400, 6100, 6300, 7100, 6800, 6500, 6100, 6300, 6900, 6400, 7200, 6100, 6600])
      },
      {
        id: 'postCount',
        label: 'Post Count',
        value: Math.round(53403 * factor).toLocaleString(),
        numValue: Math.round(53403 * factor),
        icon: FileText,
        color: 'text-teal-600 bg-teal-50/90 border-teal-200/80',
        chartData: scaleSeries([850, 820, 950, 890, 920, 1050, 980, 1010, 1150, 1080, 1040, 970, 990, 1100, 1030, 1140, 960, 1020])
      },
      {
        id: 'gmbCount',
        label: 'GMB Count',
        value: Math.round(683 * factor).toLocaleString(),
        numValue: Math.round(683 * factor),
        icon: Store,
        color: 'text-cyan-600 bg-cyan-50/90 border-cyan-200/80',
        chartData: scaleSeries([683, 683, 683, 683, 683, 683, 683, 683, 683, 683, 683, 683, 683, 683, 683, 683, 683, 683])
      }
    ];
  }, [activeFilterCount]);

  // Active selected metric objects for multi-metric chart (shows all data when 0 cards selected)
  const activeMetrics = useMemo(() => {
    if (selectedMetrics.length === 0) {
      return metrics; // When no cards selected, return all metrics
    }
    return metrics.filter(m => selectedMetrics.includes(m.id));
  }, [metrics, selectedMetrics]);

  // Filtered stores table list
  const filteredStores = useMemo(() => {
    return mockStores.filter(store => {
      if (filters.channel && filters.channel.length > 0 && !filters.channel.some(c => c.toLowerCase() === store.brand.toLowerCase())) return false;
      if (filters.zone && filters.zone.length > 0 && store.zone && !filters.zone.map(z => z.toUpperCase()).includes(store.zone.toUpperCase())) return false;
      if (filters.region && filters.region.length > 0 && store.region && !filters.region.map(r => r.toUpperCase()).includes(store.region.toUpperCase())) return false;
      if (filters.city && filters.city.length > 0 && store.city && !filters.city.map(c => c.toUpperCase()).includes(store.city.toUpperCase())) return false;
      if (filters.parentDealer && filters.parentDealer.length > 0 && !filters.parentDealer.map(d => d.toLowerCase()).some(d => store.business.toLowerCase().includes(d))) return false;
      
      if (tableSearch.trim() !== '') {
        const raw = tableSearch.trim();
        const q = raw.toLowerCase();

        const matchesNumericFilter = (val: number, query: string) => {
          const opMatch = query.match(/^(>=|<=|>|<|=)\s*([\d.]+)$/);
          if (opMatch) {
            const target = parseFloat(opMatch[2]);
            if (Number.isNaN(target)) return false;
            if (opMatch[1] === '>=') return val >= target;
            if (opMatch[1] === '<=') return val <= target;
            if (opMatch[1] === '>') return val > target;
            if (opMatch[1] === '<') return val < target;
            return val === target;
          }
          return String(val).includes(query) || val.toLocaleString().toLowerCase().includes(query);
        };

        if (tableFilterField === 'business') {
          return store.business.toLowerCase().includes(q);
        }
        if (tableFilterField === 'storeCode') {
          return store.storeCode.toLowerCase().includes(q);
        }
        if (tableFilterField === 'verificationStatus') {
          const statusStr = store.verified ? 'verified' : 'unverified';
          if (q === 'verified' || q === 'yes') return store.verified;
          if (q === 'unverified' || q === 'no') return !store.verified;
          return statusStr.includes(q);
        }
        if (tableFilterField === 'search') {
          return matchesNumericFilter(store.search, q);
        }
        if (tableFilterField === 'websiteClicks') {
          return matchesNumericFilter(store.websiteClicks, q);
        }
        if (tableFilterField === 'reviews') {
          return matchesNumericFilter(store.reviews, q);
        }
        if (tableFilterField === 'ratings') {
          return matchesNumericFilter(store.ratings, q);
        }
        if (tableFilterField === 'call') {
          return matchesNumericFilter(store.call, q);
        }
        if (tableFilterField === 'directions') {
          return matchesNumericFilter(store.directions, q);
        }

        return (
          store.business.toLowerCase().includes(q) ||
          store.storeCode.toLowerCase().includes(q) ||
          store.phoneNumber.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [tableSearch, tableFilterField, filters]);

  // Dynamic status tab counts based on quick filters
  const statusCounts = useMemo(() => {
    const counts = {
      VERIFIED: 0,
      UNVERIFIED: 0,
      'IN VERIFICATION': 0,
      'ACTION NEEDED': 0,
      UNKNOWN: 0
    };

    statusRecords.forEach(row => {
      // Find matching store to apply quick filters
      const matchingStore = mockStores.find(s => s.storeCode === row.storeCode);
      if (matchingStore) {
        if (filters.channel && filters.channel.length > 0 && !filters.channel.some(c => c.toLowerCase() === matchingStore.brand.toLowerCase())) return;
        if (filters.zone && filters.zone.length > 0 && matchingStore.zone && !filters.zone.map(z => z.toUpperCase()).includes(matchingStore.zone.toUpperCase())) return;
        if (filters.region && filters.region.length > 0 && matchingStore.region && !filters.region.map(r => r.toUpperCase()).includes(matchingStore.region.toUpperCase())) return;
        if (filters.city && filters.city.length > 0 && matchingStore.city && !filters.city.map(c => c.toUpperCase()).includes(matchingStore.city.toUpperCase())) return;
        if (filters.parentDealer && filters.parentDealer.length > 0 && !filters.parentDealer.map(d => d.toLowerCase()).some(d => matchingStore.business.toLowerCase().includes(d))) return;
      } else if (activeFilterCount > 0) {
        return;
      }

      if (row.status === 'Verified') counts.VERIFIED++;
      else if (row.status === 'Unverified') counts.UNVERIFIED++;
      else if (row.status === 'In Verification') counts['IN VERIFICATION']++;
      else if (row.status === 'Action Needed') counts['ACTION NEEDED']++;
      else if (row.status === 'Unknown') counts.UNKNOWN++;
    });

    // Fallback to initial standard counts if no active filters
    if (activeFilterCount === 0) {
      const addedUnverified = statusRecords.filter(r => r.status === 'Unverified').length - mockStatusRecords.filter(r => r.status === 'Unverified').length;
      return {
        VERIFIED: 657,
        UNVERIFIED: 20 + Math.max(0, addedUnverified),
        'IN VERIFICATION': 0,
        'ACTION NEEDED': 4,
        UNKNOWN: 77
      };
    }

    return counts;
  }, [filters, activeFilterCount, statusRecords]);

  // Filtered status records for Status sub-view matching tab selection, search, and quick filters
  const filteredStatusRecords = useMemo(() => {
    return statusRecords.filter(row => {
      if (statusTab === 'VERIFIED' && row.status !== 'Verified') return false;
      if (statusTab === 'UNVERIFIED' && row.status !== 'Unverified') return false;
      if (statusTab === 'IN VERIFICATION' && row.status !== 'In Verification') return false;
      if (statusTab === 'ACTION NEEDED' && row.status !== 'Action Needed') return false;
      if (statusTab === 'UNKNOWN' && row.status !== 'Unknown') return false;

      // Find matching store to apply quick filters
      const matchingStore = mockStores.find(s => s.storeCode === row.storeCode);
      if (matchingStore) {
        if (filters.channel && filters.channel.length > 0 && !filters.channel.some(c => c.toLowerCase() === matchingStore.brand.toLowerCase())) return false;
        if (filters.zone && filters.zone.length > 0 && matchingStore.zone && !filters.zone.map(z => z.toUpperCase()).includes(matchingStore.zone.toUpperCase())) return false;
        if (filters.region && filters.region.length > 0 && matchingStore.region && !filters.region.map(r => r.toUpperCase()).includes(matchingStore.region.toUpperCase())) return false;
        if (filters.city && filters.city.length > 0 && matchingStore.city && !filters.city.map(c => c.toUpperCase()).includes(matchingStore.city.toUpperCase())) return false;
        if (filters.parentDealer && filters.parentDealer.length > 0 && !filters.parentDealer.map(d => d.toLowerCase()).some(d => matchingStore.business.toLowerCase().includes(d))) return false;
      } else if (activeFilterCount > 0) {
        return false;
      }

      if (statusSearch.trim() !== '') {
        const q = statusSearch.toLowerCase();
        return row.businessName.toLowerCase().includes(q) || 
               row.storeCode.toLowerCase().includes(q) || 
               row.address.toLowerCase().includes(q) ||
               row.phoneNumber.includes(q);
      }
      return true;
    });
  }, [statusTab, statusSearch, filters, activeFilterCount]);

  // Sorted stores list
  const sortedStores = useMemo(() => {
    return [...filteredStores].sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];

      if (typeof valA === 'string') valA = (valA as string).toLowerCase();
      if (typeof valB === 'string') valB = (valB as string).toLowerCase();

      if (valA < valB) return sortAsc ? -1 : 1;
      if (valA > valB) return sortAsc ? 1 : -1;
      return 0;
    });
  }, [filteredStores, sortField, sortAsc]);

  // Table sort trigger
  const handleSort = (field: keyof StoreRecord) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  // Chart dates label mock
  const chartDates = [
    'May 21', 'May 24', 'May 27', 'Jun 1', 'Jun 6', 'Jun 11', 'Jun 16', 'Jun 21', 
    'Jun 26', 'Jul 1', 'Jul 5', 'Jul 6', 'Jul 8', 'Jul 9', 'Jul 11', 'Jul 13', 'Jul 14', 'Jul 15'
  ];

  return (
    <div className="flex-1 flex min-w-0 bg-bg-page font-sans h-screen overflow-hidden select-none relative">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-slide-up border border-slate-700 text-[13px] font-normal">
          <CheckCircle2 size={16} className="text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* MAIN GEOBIZ CONTENT CONTAINER */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-y-auto custom-scrollbar p-8">
        
        {isCreateReportView || activeTab === 'geobiz-reports' ? (
          /* ========================================================================= */
          /* REDESIGNED CREATE REPORT PAGE & UX FLOW                                   */
          /* ========================================================================= */
          <div className="flex flex-col gap-6 animate-fade-in select-none">
            
            {/* 1. BREADCRUMBS & TOP CONTROLS BAR */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-border-default/60">
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setIsCreateReportView(false)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border-default bg-bg-surface text-text-secondary text-[13px] font-normal hover:bg-bg-surface-secondary transition-all cursor-pointer shadow-2xs"
                >
                  <ArrowLeft size={14} />
                  <span>Back to Dashboard</span>
                </button>
                <div className="flex items-center gap-2 text-[13px] font-normal text-text-tertiary">
                  <span className="hover:text-text-primary cursor-pointer" onClick={() => setIsCreateReportView(false)}>Dashboard</span>
                  <span>/</span>
                  <span className="text-text-primary font-normal">Create Report</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <ProductDateRangePicker 
                  value={dateRange} 
                  onChange={setDateRange} 
                  onApplyToast={showToast} 
                />
              </div>
            </div>

            {/* 2. SUGGESTED REPORTS SECTION */}
            <div>
              <div className="flex items-center justify-between mb-3.5">
                <h2 className="text-[16px] font-bold text-text-primary tracking-tight">Suggested Reports</h2>
                <span className="text-[12px] font-normal text-text-tertiary">Pick a pre-configured template or build a custom report</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
                {/* Custom Report Card */}
                <div className="bg-gradient-to-br from-blue-600 via-blue-600 to-indigo-700 text-white rounded-[20px] p-5 shadow-md flex flex-col justify-between relative overflow-hidden group hover:shadow-xl transition-all border border-primary/30">
                  <div className="absolute -right-4 -bottom-4 w-28 h-28 bg-bg-surface/10 rounded-full blur-xl pointer-events-none group-hover:scale-125 transition-transform" />
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-bg-surface/20 backdrop-blur-md flex items-center justify-center text-white mb-3">
                      <SlidersHorizontal size={20} />
                    </div>
                    <h3 className="text-[16px] font-bold leading-snug">Create custom Report</h3>
                    <p className="text-[12px] text-blue-100 font-normal mt-1 leading-relaxed">
                      Configure custom metric parameters, date ranges, and brand locations.
                    </p>
                  </div>
                  <button
                    onClick={() => handleOpenReportModal('Custom')}
                    className="mt-5 w-full py-2.5 rounded-xl bg-bg-surface text-primary text-[13px] font-normal hover:bg-primary-container active:scale-95 transition-all shadow-sm cursor-pointer uppercase tracking-wider"
                  >
                    CREATE
                  </button>
                </div>

                {/* Performance Report Card */}
                <div className="bg-bg-surface rounded-[20px] p-5 border border-border-default/80 flex flex-col justify-between hover:border-primary/40 hover:shadow-md transition-all group">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl bg-primary-container text-primary flex items-center justify-center border border-primary-container">
                        <TrendingUp size={20} />
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-bg-surface-secondary text-text-secondary text-[10px] font-normal uppercase">CSV</span>
                    </div>
                    <h3 className="text-[16px] font-bold text-text-primary leading-snug">Performance Report</h3>
                    <p className="text-[12px] text-text-tertiary font-normal mt-1 leading-relaxed">
                      Complete overview of search views, map traffic, calls, and direction clicks.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 mt-5">
                    <button
                      onClick={() => handleOpenReportModal('Performance')}
                      className="flex-1 py-2 rounded-xl border border-border-default bg-bg-page text-text-primary text-[12px] font-normal hover:bg-primary-container hover:text-primary hover:border-primary/25 transition-all cursor-pointer uppercase"
                    >
                      SELECT GMB
                    </button>
                    <button
                      onClick={() => {
                        setEmailSendInput('');
                        setEmailSendModalTarget({ title: 'Performance Report', type: 'Performance Report', storesCount: 683 });
                      }}
                      className="p-2 rounded-xl border border-border-default bg-bg-surface text-text-secondary hover:text-primary hover:bg-bg-surface-secondary transition-all cursor-pointer"
                      title="Send Report via Email"
                    >
                      <Send size={14} />
                    </button>
                  </div>
                </div>

                {/* Review Report Card */}
                <div className="bg-bg-surface rounded-[20px] p-5 border border-border-default/80 flex flex-col justify-between hover:border-warning/40 hover:shadow-md transition-all group">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl bg-warning-container text-on-warning-container flex items-center justify-center border border-warning-container">
                        <Star size={20} />
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-warning-container text-on-warning-container text-[10px] font-normal uppercase">CSV</span>
                    </div>
                    <h3 className="text-[16px] font-bold text-text-primary leading-snug">Review Report</h3>
                    <p className="text-[12px] text-text-tertiary font-normal mt-1 leading-relaxed">
                      Rating distribution, review counts, customer sentiment & reply speeds.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 mt-5">
                    <button
                      onClick={() => handleOpenReportModal('Review')}
                      className="flex-1 py-2 rounded-xl border border-border-default bg-bg-page text-text-primary text-[12px] font-normal hover:bg-warning-container hover:text-on-warning-container hover:border-warning/30 transition-all cursor-pointer uppercase"
                    >
                      SELECT GMB
                    </button>
                    <button
                      onClick={() => {
                        setEmailSendInput('');
                        setEmailSendModalTarget({ title: 'Review Report', type: 'Review Report', storesCount: 683 });
                      }}
                      className="p-2 rounded-xl border border-border-default bg-bg-surface text-text-secondary hover:text-on-warning-container hover:bg-bg-surface-secondary transition-all cursor-pointer"
                      title="Send Report via Email"
                    >
                      <Send size={14} />
                    </button>
                  </div>
                </div>

                {/* Performance Desktop Card */}
                <div className="bg-bg-surface rounded-[20px] p-5 border border-border-default/80 flex flex-col justify-between hover:border-indigo-300 hover:shadow-md transition-all group">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
                        <Laptop size={20} />
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-normal uppercase">CSV</span>
                    </div>
                    <h3 className="text-[16px] font-bold text-text-primary leading-snug">Performance Desktop</h3>
                    <p className="text-[12px] text-text-tertiary font-normal mt-1 leading-relaxed">
                      Desktop search queries and desktop Google Maps impressions.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 mt-5">
                    <button
                      onClick={() => handleOpenReportModal('Performance Desktop')}
                      className="flex-1 py-2 rounded-xl border border-border-default bg-bg-page text-text-primary text-[12px] font-normal hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition-all cursor-pointer uppercase"
                    >
                      SELECT GMB
                    </button>
                    <button
                      onClick={() => {
                        setEmailSendInput('');
                        setEmailSendModalTarget({ title: 'Performance Desktop Report', type: 'Performance Desktop', storesCount: 683 });
                      }}
                      className="p-2 rounded-xl border border-border-default bg-bg-surface text-text-secondary hover:text-indigo-600 hover:bg-bg-surface-secondary transition-all cursor-pointer"
                      title="Send Report via Email"
                    >
                      <Send size={14} />
                    </button>
                  </div>
                </div>

                {/* Performance Mobile Card */}
                <div className="bg-bg-surface rounded-[20px] p-5 border border-border-default/80 flex flex-col justify-between hover:border-purple-300 hover:shadow-md transition-all group">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center border border-purple-100">
                        <Smartphone size={20} />
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 text-[10px] font-normal uppercase">CSV</span>
                    </div>
                    <h3 className="text-[16px] font-bold text-text-primary leading-snug">Performance Mobile</h3>
                    <p className="text-[12px] text-text-tertiary font-normal mt-1 leading-relaxed">
                      Mobile search impressions and mobile map navigation requests.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 mt-5">
                    <button
                      onClick={() => handleOpenReportModal('Performance Mobile')}
                      className="flex-1 py-2 rounded-xl border border-border-default bg-bg-page text-text-primary text-[12px] font-normal hover:bg-purple-50 hover:text-purple-600 hover:border-purple-200 transition-all cursor-pointer uppercase"
                    >
                      SELECT GMB
                    </button>
                    <button
                      onClick={() => {
                        setEmailSendInput('');
                        setEmailSendModalTarget({ title: 'Performance Mobile Report', type: 'Performance Mobile', storesCount: 683 });
                      }}
                      className="p-2 rounded-xl border border-border-default bg-bg-surface text-text-secondary hover:text-purple-600 hover:bg-bg-surface-secondary transition-all cursor-pointer"
                      title="Send Report via Email"
                    >
                      <Send size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. REPORT LOGS & HISTORY SECTION */}
            <div className="bg-bg-surface border border-border-default/80 rounded-xl p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-border-default">
                <h3 className="text-[16px] font-bold text-text-primary tracking-tight">Report Logs</h3>

                <div className="flex items-center gap-6 border-b border-border-default">
                  <button
                    onClick={() => setReportLogsTab('Scheduled')}
                    className={`py-2.5 px-1 border-b-2 text-[13px] font-normal transition-all cursor-pointer flex items-center gap-1.5 ${
                      reportLogsTab === 'Scheduled' ? 'border-primary text-primary font-normal' : 'border-transparent text-text-tertiary hover:text-text-primary'
                    }`}
                  >
                    <span>Scheduled</span>
                    <span className="px-1.5 py-0.2 rounded-full bg-primary-container text-primary text-[10px] font-normal">{scheduledReportLogs.length}</span>
                  </button>

                  <button
                    onClick={() => setReportLogsTab('Sent')}
                    className={`py-2.5 px-1 border-b-2 text-[13px] font-normal transition-all cursor-pointer flex items-center gap-1.5 ${
                      reportLogsTab === 'Sent' ? 'border-primary text-primary font-normal' : 'border-transparent text-text-tertiary hover:text-text-primary'
                    }`}
                  >
                    <span>Sent</span>
                    <span className="px-1.5 py-0.2 rounded-full bg-bg-surface-secondary text-text-secondary text-[10px] font-normal">{sentReportLogs.length}</span>
                  </button>
                </div>
              </div>

              {reportLogsTab === 'Scheduled' ? (
                scheduledReportLogs.length === 0 ? (
                  <div className="py-16 flex flex-col items-center justify-center text-center">
                    <div className="w-14 h-14 rounded-xl bg-bg-page border border-border-default flex items-center justify-center text-text-tertiary mb-3">
                      <Clock size={24} />
                    </div>
                    <h4 className="text-[14.5px] font-bold text-text-secondary">No scheduled reports found.</h4>
                    <p className="text-[12px] text-text-tertiary max-w-sm mt-1 mb-4">Set up recurring weekly or monthly automated report delivery to your email inbox.</p>
                    <button
                      onClick={() => handleOpenReportModal('Scheduled Automated')}
                      className="px-4 py-2 rounded-xl bg-slate-900 text-white text-[12px] font-normal hover:bg-slate-800 transition-all cursor-pointer shadow-xs"
                    >
                      + Schedule Automated Report
                    </button>
                  </div>
                ) : (
                  <div className="overflow-x-auto custom-scrollbar mt-4">
                    <table className="w-full text-left text-[13px] border-collapse">
                      <thead>
                        <tr className="bg-bg-page border-b border-border-default text-[11.5px] font-bold uppercase tracking-wider text-text-secondary">
                          <th className="py-3 px-4">Report Name</th>
                          <th className="py-3 px-4">Frequency</th>
                          <th className="py-3 px-4">Report Type</th>
                          <th className="py-3 px-4">Created On</th>
                          <th className="py-3 px-4">Scheduled On</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-4">Recipient List</th>
                          <th className="py-3 px-4 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border-default font-normal text-text-secondary">
                        {scheduledReportLogs.map((log) => (
                          <tr key={log.id} className="hover:bg-bg-surface-secondary/80 transition-colors">
                            <td className="py-3.5 px-4 font-normal text-text-primary">{log.name}</td>
                            <td className="py-3.5 px-4 font-normal text-text-secondary">{log.frequency}</td>
                            <td className="py-3.5 px-4 font-normal text-text-secondary">{log.type}</td>
                            <td className="py-3.5 px-4 text-text-secondary tabular-nums text-[12px]">{log.createdOn}</td>
                            <td className="py-3.5 px-4 text-text-secondary tabular-nums text-[12px]">{log.scheduledOn}</td>
                            <td className="py-3.5 px-4">
                              <button
                                type="button"
                                onClick={() => {
                                  setScheduledReportLogs((prev) =>
                                    prev.map((item) =>
                                      item.id === log.id ? { ...item, active: !item.active } : item
                                    )
                                  );
                                  showToast(`Marked "${log.name}" as ${log.active ? 'Inactive' : 'Active'}.`);
                                }}
                                className="inline-flex items-center gap-2 cursor-pointer"
                              >
                                <span
                                  className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
                                    log.active ? 'bg-primary' : 'bg-border-emphasis'
                                  }`}
                                >
                                  <span
                                    className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-xs transition-transform ${
                                      log.active ? 'translate-x-4.5' : 'translate-x-1'
                                    }`}
                                  />
                                </span>
                                <span className={`text-[12px] font-normal ${log.active ? 'text-primary' : 'text-text-tertiary'}`}>
                                  {log.active ? 'Active' : 'Inactive'}
                                </span>
                              </button>
                            </td>
                            <td className="py-3.5 px-4 text-[12.5px] font-normal text-text-secondary">{log.recipients}</td>
                            <td className="py-3.5 px-4 text-right">
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  title="Download report"
                                  aria-label={`Download ${log.name}`}
                                  onClick={() => {
                                    const header = ['Report Name', 'Frequency', 'Report Type', 'Status', 'Recipient List', 'Outlet', 'Store Code', 'City', 'Views', 'Calls', 'Directions'];
                                    const rows = mockStores.map((s) => [
                                      `"${log.name.replace(/"/g, '""')}"`,
                                      log.frequency,
                                      `"${log.type}"`,
                                      log.active ? 'Active' : 'Inactive',
                                      `"${log.recipients}"`,
                                      `"${s.business.replace(/"/g, '""')}"`,
                                      s.storeCode,
                                      `"${s.city || ''}"`,
                                      s.views,
                                      s.calls,
                                      s.directions,
                                    ].join(','));
                                    const csv = [header.join(','), ...rows].join('\n');
                                    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
                                    const url = URL.createObjectURL(blob);
                                    const link = document.createElement('a');
                                    link.href = url;
                                    link.download = `${log.name.toLowerCase().replace(/[^a-z0-9]+/g, '_')}.csv`;
                                    document.body.appendChild(link);
                                    link.click();
                                    document.body.removeChild(link);
                                    URL.revokeObjectURL(url);
                                    showToast(`Downloaded "${log.name}" (CSV).`);
                                  }}
                                  className="p-1.5 rounded-lg text-text-secondary hover:text-primary hover:bg-bg-surface-secondary transition-colors cursor-pointer"
                                >
                                  <Download size={14} />
                                </button>
                                <button
                                  type="button"
                                  title="Edit scheduled report"
                                  onClick={() => handleOpenReportModal(log.type.replace(/ Report$/, ''), log)}
                                  className="p-1.5 rounded-lg text-primary hover:bg-primary-container transition-colors cursor-pointer"
                                >
                                  <Edit3 size={14} />
                                </button>
                                <button
                                  type="button"
                                  title="Delete scheduled report"
                                  onClick={() => {
                                    setScheduledReportLogs((prev) => prev.filter((item) => item.id !== log.id));
                                    showToast(`Removed scheduled report "${log.name}".`);
                                  }}
                                  className="p-1.5 rounded-lg text-error hover:bg-error-container transition-colors cursor-pointer"
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )
              ) : (
                <div className="overflow-x-auto custom-scrollbar mt-4">
                  <table className="w-full text-left text-[13px] border-collapse">
                    <thead>
                      <tr className="bg-bg-page border-b border-border-default text-[12.5px] font-bold text-text-secondary">
                        <th className="py-3 px-4">Report Name</th>
                        <th className="py-3 px-4">Template Type</th>
                        <th className="py-3 px-4">Generated Date</th>
                        <th className="py-3 px-4">GMB Count</th>
                        <th className="py-3 px-4">Format & Size</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-default font-normal text-text-secondary">
                      {sentReportLogs.map(log => (
                        <tr key={log.id} className="hover:bg-bg-surface-secondary/80 transition-colors">
                          <td className="py-3.5 px-4 font-normal text-text-primary">{log.name}</td>
                          <td className="py-3.5 px-4 font-normal text-text-secondary">{log.type}</td>
                          <td className="py-3.5 px-4 text-text-secondary font-sans tabular-nums text-[12px]">{log.date}</td>
                          <td className="py-3.5 px-4 font-normal text-primary">{log.stores} Stores</td>
                          <td className="py-3.5 px-4">
                            <span className="inline-flex items-center gap-1.5 bg-bg-surface-secondary px-2.5 py-0.5 rounded-full text-[11px] font-normal text-text-secondary">
                              {log.format} ({log.size})
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              onClick={() => showToast(`Downloaded ${log.name} (${log.format})`)}
                              className="px-3 py-1.5 rounded-lg border border-primary/25 bg-primary-container text-primary text-[12px] font-normal hover:bg-primary-container transition-colors cursor-pointer"
                            >
                              Download
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

          </div>
        ) : activeTab === 'geobiz-status' ? (
          /* SUB-VIEW: STATUS MATCHING YOUR SHARED SCREENSHOT EXACTLY */
          <div className="flex flex-col gap-5 bg-bg-surface rounded-xl border border-border-default/80 p-6 shadow-sm">
            
            {/* Header Title */}
            <div className="flex items-center justify-between">
              <h1 className="text-[16px] font-bold text-text-primary tracking-tight">Status</h1>
            </div>

            {/* ⚡ QUICK FILTERS BAR MATCHING SHARED DESIGN */}
            <GeoBizFilterBar
              filters={filters}
              setFilters={setFilters}
              filterOptions={filterOptions}
              filterLabels={filterLabels}
              openDropdown={openDropdown}
              setOpenDropdown={setOpenDropdown}
              onClearFilters={handleClearFilters}
            />

            {/* 1. TOP HORIZONTAL STATUS TAB CONTROLLER - REDESIGNED */}
            <div className="w-full bg-bg-page/70 border border-border-default/80 rounded-xl p-1.5 shadow-2xs">
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-2 w-full">
                {[
                  { id: 'VERIFIED', label: 'VERIFIED', count: statusCounts.VERIFIED, icon: CheckCircle2, activeClass: 'bg-bg-surface border-success/40 text-on-success-container shadow-xs ring-2 ring-emerald-500/10', badgeBg: 'bg-success-dark text-white', iconColor: 'text-success-dark' },
                  { id: 'UNVERIFIED', label: 'UNVERIFIED', count: statusCounts.UNVERIFIED, icon: XCircle, activeClass: 'bg-bg-surface border-rose-300 text-on-error-container shadow-xs ring-2 ring-rose-500/10', badgeBg: 'bg-error text-white', iconColor: 'text-error' },
                  { id: 'IN VERIFICATION', label: 'IN VERIFICATION', count: statusCounts['IN VERIFICATION'], icon: Clock, activeClass: 'bg-bg-surface border-warning/40 text-on-warning-container shadow-xs ring-2 ring-amber-500/10', badgeBg: 'bg-warning text-white', iconColor: 'text-warning' },
                  { id: 'ACTION NEEDED', label: 'ACTION NEEDED', count: statusCounts['ACTION NEEDED'], icon: AlertTriangle, activeClass: 'bg-bg-surface border-rose-300 text-on-error-container shadow-xs ring-2 ring-rose-500/10', badgeBg: 'bg-error-strong text-white', iconColor: 'text-on-error-container' },
                  { id: 'UNKNOWN', label: 'UNKNOWN', count: statusCounts.UNKNOWN, icon: HelpCircle, activeClass: 'bg-bg-surface border-primary/40 text-primary shadow-xs ring-2 ring-primary/10', badgeBg: 'bg-primary text-white', iconColor: 'text-primary' },
                ].map((tab) => {
                  const isActive = statusTab === tab.id;
                  const IconComponent = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setStatusTab(tab.id as any)}
                      className={`w-full py-3 px-3.5 rounded-xl border flex items-center justify-between gap-2 text-[12px] font-normal transition-all duration-200 cursor-pointer select-none ${
                        isActive 
                          ? tab.activeClass 
                          : 'border-transparent text-text-secondary hover:bg-bg-surface/70 hover:text-text-primary'
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <IconComponent size={16} className={isActive ? tab.iconColor : 'text-text-tertiary'} />
                        <span className="truncate tracking-tight">{tab.label}</span>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-normal shrink-0 shadow-2xs ${tab.badgeBg}`}>
                        {tab.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. SEARCH AND ACTION CONTROLS ROW */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="relative w-72 group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary group-focus-within:text-primary transition-colors" />
                <input
                  type="text"
                  placeholder="Search and Filter"
                  value={statusSearch}
                  onChange={(e) => setStatusSearch(e.target.value)}
                  className="w-full h-[38px] pl-9 pr-8 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-text-tertiary"
                />
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary pointer-events-none" />
              </div>

              <div className="flex items-center gap-3">

                {/* SETUP CTA WITH DROPDOWN OPTIONS MATCHING SCREENSHOT */}
                <div className="relative">
                  <button
                    onClick={() => setShowSetupDropdown(!showSetupDropdown)}
                    className="flex h-[38px] items-center gap-2 rounded-xl bg-primary px-4 text-[12px] font-normal uppercase text-white hover:bg-primary-dark active:scale-95 transition-all shadow-sm cursor-pointer select-none"
                  >
                    <RotateCw size={14} />
                    <span>SETUP</span>
                    <ChevronDown size={14} className={`transition-transform duration-200 ${showSetupDropdown ? 'rotate-180' : ''}`} />
                  </button>

                  {showSetupDropdown && (
                    <>
                      {/* Invisible backdrop to close on outside click */}
                      <div className="fixed inset-0 z-30" onClick={() => setShowSetupDropdown(false)} />

                      {/* Dropdown Card */}
                      <div className="absolute right-0 top-full mt-2 w-64 bg-bg-surface border border-border-default/90 shadow-lg rounded-xl py-2 z-40 animate-fade-in flex flex-col text-text-primary text-[14px] font-normal">
                        <button
                          type="button"
                          onClick={() => {
                            setShowSetupDropdown(false);
                            setShowSingleBusinessModal(true);
                          }}
                          className="flex items-center gap-3 px-4 py-3 hover:bg-bg-surface-secondary text-left transition-colors cursor-pointer text-text-primary hover:text-primary"
                        >
                          <Building2 size={16} className="text-text-tertiary shrink-0" />
                          <span>Add a single business</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setShowSetupDropdown(false);
                            setShowBulkImportModal(true);
                          }}
                          className="flex items-center gap-3 px-4 py-3 hover:bg-bg-surface-secondary text-left transition-colors cursor-pointer text-text-primary hover:text-primary border-t border-border-default"
                        >
                          <Upload size={16} className="text-text-tertiary shrink-0" />
                          <span>Bulk Import (max. 50)</span>
                        </button>
                      </div>
                    </>
                  )}
                </div>

                {/* MORE OPTIONS 3-DOTS DROPDOWN MATCHING SCREENSHOT */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setShowMoreStatusDropdown(!showMoreStatusDropdown)}
                    className="w-9 h-9 rounded-xl border border-border-default bg-bg-surface flex items-center justify-center text-text-secondary hover:bg-bg-surface-secondary transition-colors cursor-pointer select-none"
                    title="More Options"
                  >
                    <MoreVertical size={16} />
                  </button>

                  {showMoreStatusDropdown && (
                    <>
                      {/* Invisible backdrop to close on outside click */}
                      <div className="fixed inset-0 z-30" onClick={() => setShowMoreStatusDropdown(false)} />

                      {/* Dropdown Card matching screenshot options */}
                      <div className="absolute right-0 top-full mt-2 w-48 bg-bg-surface border border-border-default/90 shadow-lg rounded-xl py-1.5 z-40 animate-fade-in flex flex-col text-text-primary text-[14px] font-normal">
                        <button
                          type="button"
                          onClick={() => {
                            setShowMoreStatusDropdown(false);
                            setShowBulkImportModal(true);
                          }}
                          className="flex items-center gap-3 px-4 py-2.5 hover:bg-primary-container text-left transition-colors cursor-pointer text-primary font-normal"
                        >
                          <Edit3 size={16} className="text-primary shrink-0" />
                          <span>Bulk Upload</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setShowMoreStatusDropdown(false);
                            showToast('Downloaded status report dataset (CSV).');
                          }}
                          className="flex items-center gap-3 px-4 py-2.5 hover:bg-bg-surface-secondary text-left transition-colors cursor-pointer text-text-primary hover:text-primary"
                        >
                          <Download size={15} className="text-text-tertiary shrink-0" />
                          <span>Download</span>
                        </button>

                        <button
                          type="button"
                          disabled={selectedStatusRows.length === 0}
                          onClick={() => {
                            if (selectedStatusRows.length === 0) return;
                            setShowMoreStatusDropdown(false);
                            showToast(`Deleted ${selectedStatusRows.length} selected locations.`);
                            setSelectedStatusRows([]);
                          }}
                          className={`flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                            selectedStatusRows.length > 0
                              ? 'text-on-error-container hover:bg-error-container cursor-pointer font-normal'
                              : 'text-text-tertiary cursor-not-allowed font-normal'
                          }`}
                        >
                          <Trash2 size={15} className={selectedStatusRows.length > 0 ? 'text-error shrink-0' : 'text-text-tertiary shrink-0'} />
                          <span>Delete</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setShowMoreStatusDropdown(false);
                            showToast('Opening advanced status view...');
                          }}
                          className="flex items-center gap-3 px-4 py-2.5 hover:bg-bg-surface-secondary text-left transition-colors cursor-pointer text-text-primary hover:text-primary border-t border-border-default"
                        >
                          <ExternalLink size={15} className="text-text-tertiary shrink-0" />
                          <span>Open Up...</span>
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* 3. STATUS LOCATION TABLE MATCHING SCREENSHOT */}
            <div className="overflow-x-auto custom-scrollbar border border-border-default/80 rounded-xl mt-2">
              <table className="w-full border-collapse text-left text-[12px]">
                <thead>
                  <tr className="bg-bg-page/80 border-b border-border-default text-[12.5px] font-bold text-text-secondary">
                    <th className="py-3.5 px-4 w-10">
                      <input 
                        type="checkbox" 
                        checked={selectedStatusRows.length === filteredStatusRecords.length && filteredStatusRecords.length > 0}
                        onChange={() => {
                          if (selectedStatusRows.length === filteredStatusRecords.length) setSelectedStatusRows([]);
                          else setSelectedStatusRows(filteredStatusRecords.map(r => r.id));
                        }}
                        className="rounded border-border-emphasis text-primary focus:ring-primary/20 cursor-pointer"
                      />
                    </th>
                    <th className="py-3.5 px-4 font-bold text-text-primary">Business Name</th>
                    <th className="py-3.5 px-4 font-bold text-text-primary">Store code</th>
                    <th className="py-3.5 px-4 font-bold text-text-primary min-w-[280px]">Business (Address)</th>
                    <th className="py-3.5 px-4 font-bold text-text-primary">Status</th>
                    <th className="py-3.5 px-4 font-bold text-text-primary">Match Status</th>
                    <th className="py-3.5 px-4 font-bold text-text-primary">Category</th>
                    <th className="py-3.5 px-4 font-bold text-text-primary">Phone Number</th>
                    <th className="py-3.5 px-4 font-bold text-text-primary">Opening Hours</th>
                    <th className="py-3.5 px-4 font-bold text-text-primary min-w-[220px]">website URL</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-default/60 font-normal text-text-secondary">
                  {filteredStatusRecords.map((row) => {
                    const isSelected = selectedStatusRows.includes(row.id);
                    return (
                      <tr key={row.id} className={`hover:bg-bg-surface-secondary/70 transition-colors ${isSelected ? 'bg-primary-container/30' : ''}`}>
                        <td className="py-4 px-4">
                          <input 
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => {
                              setSelectedStatusRows(prev => prev.includes(row.id) ? prev.filter(i => i !== row.id) : [...prev, row.id]);
                            }}
                            className="rounded border-border-emphasis text-primary focus:ring-primary/20 cursor-pointer"
                          />
                        </td>
                        <td className="py-4 px-4 font-normal text-text-primary">{row.businessName}</td>
                        <td className="py-4 px-4 font-normal text-text-secondary">{row.storeCode}</td>
                        <td className="py-4 px-4 text-text-secondary leading-relaxed max-w-xs">{row.address}</td>
                        <td className="py-4 px-4">
                          <span className={`inline-flex items-center gap-1 font-normal ${
                            row.status === 'Verified' ? 'text-on-success-container' : row.status === 'Unverified' ? 'text-on-error-container' : 'text-on-warning-container'
                          }`}>
                            {row.status}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <span className={`font-normal ${row.matchStatus ? 'text-[#16A34A]' : 'text-[#DC2626]'}`}>
                            {row.matchStatus ? 'True' : 'False'}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-text-secondary">{row.category}</td>
                        <td className="py-4 px-4 font-normal text-text-primary">{row.phoneNumber}</td>
                        <td className="py-4 px-4">
                          <button className="flex items-center gap-1 text-text-primary font-normal hover:text-primary cursor-pointer">
                            <span>{row.openingHours}</span>
                            <ChevronDown size={13} className="text-text-tertiary" />
                          </button>
                        </td>
                        <td className="py-4 px-4 text-text-secondary truncate max-w-[200px]" title={row.websiteUrl}>
                          {row.websiteUrl ? (
                            <a href={row.websiteUrl} target="_blank" rel="noreferrer" className="text-text-secondary hover:text-primary hover:underline flex items-center gap-1">
                              <span className="truncate">{row.websiteUrl}</span>
                            </a>
                          ) : (
                            <span className="text-text-tertiary italic">-</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

          </div>
        ) : activeTab === 'geobiz-reviews' ? (
          /* SUB-VIEW: REVIEWS WITH DASHBOARD REVIEW SUB-TAB */
          <div className="flex flex-col gap-6">
            
            {/* Header bar with aligned title and control actions */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-[16px] font-bold text-text-primary tracking-tight">Reviews</h1>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Search location bar aligned cleanly inside right controls group */}
                <div className="relative w-72 sm:w-80">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary pointer-events-none" />
                  <input
                    type="text"
                    value={reviewsSearchInput}
                    onChange={(e) => setReviewsSearchInput(e.target.value)}
                    placeholder="Search location (e.g. Triumph, 14390)"
                    className="w-full h-[40px] pl-10 pr-9 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-xs placeholder:text-text-tertiary placeholder:font-normal"
                  />
                  {reviewsSearchInput && (
                    <button
                      type="button"
                      onClick={() => setReviewsSearchInput('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary hover:text-text-secondary font-normal cursor-pointer text-[11px] w-5 h-5 flex items-center justify-center rounded-full hover:bg-bg-surface-secondary transition-colors"
                      title="Clear search"
                    >
                      ✕
                    </button>
                  )}
                </div>

                {/* Product Standard Date Range Filter for Reviews */}
                <ProductDateRangePicker 
                  value={reviewsDateRange} 
                  onChange={setReviewsDateRange} 
                  onApplyToast={showToast} 
                />

                <button
                  type="button"
                  onClick={() => showToast('Initiated reviews dataset export.')}
                  className="flex h-[40px] items-center gap-2 rounded-xl bg-primary px-4 text-[13px] font-normal text-white hover:brightness-110 active:scale-95 transition-all shadow-sm shadow-primary/10 cursor-pointer"
                >
                  <Download size={15} />
                  <span>EXPORTS</span>
                </button>

                {reviewsSubTab === 'REVIEW' && !!selectedStoreCard && (
                  <button
                    type="button"
                    onClick={() => showToast('Opening historical reviews download queue...')}
                    className="flex h-[40px] items-center gap-2 rounded-xl border border-border-default bg-bg-surface px-4 text-[13px] font-normal text-text-secondary hover:bg-bg-surface-secondary transition-all cursor-pointer shadow-xs"
                  >
                    <Clock size={14} className="text-text-tertiary" />
                    <span>HISTORICAL DOWNLOAD</span>
                  </button>
                )}
              </div>
            </div>

            {/* SHARED GEOBIZ FILTER BAR */}
            <GeoBizFilterBar
              filters={filters}
              setFilters={setFilters}
              filterOptions={filterOptions}
              filterLabels={filterLabels}
              openDropdown={openDropdown}
              setOpenDropdown={setOpenDropdown}
              onClearFilters={() => setFilters({
                channel: [],
                zone: [],
                region: [],
                city: [],
                parentDealer: [],
                serviceType: [],
                outlet: []
              })}
            />

            {/* Sub-tab selection bar */}
            <div className="flex flex-wrap items-center justify-between border-b border-border-default bg-bg-surface px-6 rounded-t-2xl mb-4 gap-4">
              <div className="flex gap-8 text-[13px] font-normal tracking-wider">
                <button
                  type="button"
                  onClick={() => setReviewsSubTab('DASHBOARD_REVIEW')}
                  className={`py-3.5 px-1 border-b-2 transition-all cursor-pointer ${
                    reviewsSubTab === 'DASHBOARD_REVIEW'
                      ? 'border-primary text-primary font-normal'
                      : 'border-transparent text-text-tertiary hover:text-text-primary'
                  }`}
                >
                  Dashboard
                </button>
                <button
                  type="button"
                  onClick={() => setReviewsSubTab('REVIEW')}
                  className={`py-3.5 px-1 border-b-2 transition-all cursor-pointer ${
                    reviewsSubTab === 'REVIEW'
                      ? 'border-primary text-primary font-normal'
                      : 'border-transparent text-text-tertiary hover:text-text-primary'
                  }`}
                >
                  Review Feed
                </button>
                <button
                  type="button"
                  onClick={() => setReviewsSubTab('SENTIMENT')}
                  className={`py-3.5 px-1 border-b-2 transition-all cursor-pointer ${
                    reviewsSubTab === 'SENTIMENT'
                      ? 'border-primary text-primary font-normal'
                      : 'border-transparent text-text-tertiary hover:text-text-primary'
                  }`}
                >
                  Sentiment Analysis
                </button>
              </div>

              {/* Action buttons on the right side of the sub-tabs bar (Only shown when a specific business card is selected) */}
              {reviewsSubTab === 'REVIEW' && !!selectedStoreCard && (
                <div className="flex items-center gap-2.5 pb-2.5 lg:pb-0">
                  <button
                    type="button"
                    onClick={() => setShowQrModal(true)}
                    className="flex h-[34px] items-center gap-2 rounded-lg bg-primary px-4 text-[11px] font-normal text-white hover:brightness-110 active:scale-95 transition-all shadow-xs cursor-pointer"
                  >
                    <span>GENERATE QR CODE</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      showToast('Fetched latest Google Business Profile reviews successfully!');
                    }}
                    className="flex h-[34px] items-center gap-2 rounded-lg bg-primary px-4 text-[11px] font-normal text-white hover:brightness-110 active:scale-95 transition-all shadow-xs cursor-pointer"
                  >
                    <span>FETCH LATEST REVIEWS</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAutoResponderDrawer(true)}
                    className={`flex h-[34px] items-center gap-2 rounded-lg border px-4 text-[11px] font-normal transition-all cursor-pointer ${
                      autoResponderActive
                        ? 'bg-primary-container border-primary/40 text-primary hover:bg-primary-container/70'
                        : 'bg-bg-surface border-border-default text-primary hover:bg-bg-surface-secondary'
                    }`}
                  >
                    <span>{autoResponderActive ? 'AUTO RESPONDER ACTIVE' : 'AUTO RESPONDER INACTIVE'}</span>
                  </button>
                </div>
              )}
            </div>
            {/* TAB CONTENT: REVIEW */}
            {reviewsSubTab === 'REVIEW' && (
              <div className="flex flex-col gap-6 animate-fade-in">
                {!selectedStoreCard ? (
                  /* ALL BUSINESS CARDS GRID VIEW */
                  <div className="flex flex-col gap-6 animate-fade-in">
                    <div className="flex flex-wrap items-center justify-between gap-4 bg-bg-surface border border-border-default/80 rounded-[20px] p-5 shadow-xs">
                      <div>
                        <h2 className="text-[16px] font-bold text-text-primary tracking-tight">
                          All Business Locations ({filteredStoresList.length})
                        </h2>
                        <p className="text-[12px] font-normal text-text-secondary mt-0.5">
                          Click on any business card below to view its detailed review analytics, ratings, and customer feedback.
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[12px] font-normal text-text-tertiary">Total Locations:</span>
                        <span className="px-3 py-1 rounded-full bg-primary-container border border-primary/25 text-primary text-[12px] font-normal">
                          {filteredStoresList.length} Active GMBs
                        </span>
                      </div>
                    </div>

                    {/* BUSINESS CARDS GRID */}
                    {filteredStoresList.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5">
                        {filteredStoresList.map((store) => {
                          const storeLabel = `${store.business} - ${store.storeCode}`;
                          const initial = store.business.charAt(0).toUpperCase();

                          const totalRev = store.reviews;
                          const respondedRev = Math.round(totalRev * 0.8);
                          const unrespondedRev = totalRev - respondedRev;
                          const ratingVal = store.ratings > 0 ? store.ratings.toFixed(1) : '5.0';

                          return (
                            <div
                              key={store.id}
                              onClick={() => setSelectedStoreCard(storeLabel)}
                              className="group bg-bg-surface border border-border-default/80 hover:border-primary/70 rounded-[20px] p-5 shadow-xs hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col justify-between gap-5 relative overflow-hidden"
                            >
                              {/* Accent Line on hover */}
                              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" />

                              <div className="flex flex-col gap-3.5">
                                {/* Header: Avatar, Name & Store Code */}
                                <div className="flex items-start justify-between gap-3">
                                  <div className="flex items-center gap-3 min-w-0">
                                    <div className="w-11 h-11 rounded-xl bg-primary-container border border-primary-container text-primary flex items-center justify-center text-[16px] font-normal shrink-0 group-hover:scale-105 transition-transform">
                                      {initial}
                                    </div>
                                    <div className="flex flex-col min-w-0">
                                      <h3 className="text-[14.5px] font-bold text-text-primary group-hover:text-primary transition-colors truncate">
                                        {store.business}
                                      </h3>
                                      <span className="text-[11px] font-normal text-text-tertiary">
                                        Code: #{store.storeCode}
                                      </span>
                                    </div>
                                  </div>

                                  {/* Rating Badge */}
                                  <div className="flex items-center gap-1 bg-warning-container border border-warning/80 text-on-warning-container px-2.5 py-1 rounded-full text-[12px] font-normal shrink-0">
                                    <Star size={12} fill="currentColor" className="text-warning" />
                                    <span>{ratingVal}</span>
                                  </div>
                                </div>

                                {/* Location Tag */}
                                <div className="flex items-center gap-1.5 text-[12px] font-normal text-text-secondary bg-bg-page border border-border-default px-3 py-1.5 rounded-xl w-fit">
                                  <MapPin size={13} className="text-text-tertiary shrink-0" />
                                  <span className="truncate">{store.city}, {store.region}</span>
                                </div>
                              </div>

                              {/* Key Insights Row on Card */}
                              <div className="flex flex-col gap-3 pt-3 border-t border-border-default">
                                <div className="grid grid-cols-3 gap-2 text-center">
                                  <div className="flex flex-col p-2 rounded-xl bg-bg-page/80 border border-border-default">
                                    <span className="text-[10px] font-normal text-text-tertiary uppercase">Reviews</span>
                                    <span className="text-[14px] font-normal text-text-primary mt-0.5">{totalRev}</span>
                                  </div>
                                  <div className="flex flex-col p-2 rounded-xl bg-success-container/60 border border-success-container/80">
                                    <span className="text-[10px] font-normal text-success-dark uppercase">Replied</span>
                                    <span className="text-[14px] font-normal text-on-success-container mt-0.5">{respondedRev}</span>
                                  </div>
                                  <div className="flex flex-col p-2 rounded-xl bg-error-container/60 border border-error-container/80">
                                    <span className="text-[10px] font-normal text-error uppercase">Pending</span>
                                    <span className="text-[14px] font-normal text-on-error-container mt-0.5">{unrespondedRev}</span>
                                  </div>
                                </div>

                                {/* CTA Button */}
                                <button
                                  type="button"
                                  className="w-full h-[36px] mt-1 rounded-xl bg-primary-container group-hover:bg-primary border border-primary/80 group-hover:border-primary text-primary group-hover:text-white text-[12px] font-normal flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-2xs"
                                >
                                  <span>View Business Reviews</span>
                                  <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      /* EMPTY SEARCH RESULTS STATE */
                      <div className="bg-bg-surface border border-border-default/80 rounded-[20px] p-12 text-center flex flex-col items-center justify-center gap-3">
                        <div className="w-14 h-14 rounded-full bg-bg-surface-secondary text-text-tertiary flex items-center justify-center">
                          <Search size={24} />
                        </div>
                        <h3 className="text-[16px] font-bold text-text-primary">
                          No business locations found
                        </h3>
                        <p className="text-[13px] font-normal text-text-secondary max-w-md">
                          We couldn't find any location matching <span className="font-normal text-text-primary">"{reviewsSearchInput}"</span>. Try searching by store name, store code (e.g. #14390), or city.
                        </p>
                        <button
                          type="button"
                          onClick={() => setReviewsSearchInput('')}
                          className="mt-2 px-4 py-2 bg-primary text-white text-[12px] font-normal rounded-xl hover:brightness-110 transition-all cursor-pointer shadow-xs"
                        >
                          Clear Search & Show All Cards
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  /* SPECIFIC STORE FILTERED DATA (When card is clicked) */
                  <div className="flex flex-col gap-6 animate-fade-in">
                    {/* Back navigation banner */}
                    <div className="flex flex-wrap items-center justify-between bg-primary-container/60 border border-primary-container rounded-xl p-4 gap-3">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedStoreCard(null)}
                          className="flex items-center gap-1.5 bg-bg-surface border border-border-default text-text-secondary hover:text-primary hover:border-primary px-3.5 py-1.5 rounded-xl text-[12px] font-normal transition-all cursor-pointer shadow-2xs"
                        >
                          <ChevronLeft size={16} />
                          <span>Back to All Business Cards</span>
                        </button>
                        <div className="h-5 w-[1px] bg-border-default hidden sm:block" />
                        <span className="text-[14px] font-normal text-text-primary">
                          Viewing: {selectedStoreCard}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedStoreCard(null)}
                        className="text-[12px] font-normal text-on-error-container hover:underline cursor-pointer"
                      >
                        Clear Selection
                      </button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    
                    {/* Left Column: Summary Metrics & Ratings Overview */}
                    <div className="lg:col-span-4 flex flex-col gap-6">
                      
                      {/* Reviews Summary Card */}
                      <div className="bg-bg-surface border border-border-default/80 rounded-xl p-6 shadow-xs flex items-center justify-between gap-6">
                        <div className="flex flex-col">
                          <span className="text-[12px] font-normal text-text-secondaryr">Reviews</span>
                          <span className="text-[26px] font-normal text-primary leading-none mt-1">
                            {reviewsFeedList.length}
                          </span>
                          <span className="text-[11px] font-normal text-text-tertiary mt-1">Total Reviews</span>
                        </div>
                        
                        <div className="flex-1 flex flex-col gap-3 font-normal text-[12px]">
                          {/* Manual Reply */}
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="text-text-secondary">
                                <span className="font-normal text-text-primary">
                                  {reviewsFeedList.filter(r => r.replies.length > 0).length}
                                </span> Manual Reply
                              </span>
                            </div>
                            <div className="w-full h-1.5 rounded-full bg-bg-surface-secondary overflow-hidden">
                              <div 
                                className="h-full bg-primary rounded-full transition-all duration-300"
                                style={{ width: `${(reviewsFeedList.filter(r => r.replies.length > 0).length / reviewsFeedList.length) * 100}%` }}
                              />
                            </div>
                          </div>

                          {/* Auto Reply */}
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="text-text-secondary">
                                <span className="font-normal text-text-primary">0</span> Auto Reply
                              </span>
                            </div>
                            <div className="w-full h-1.5 rounded-full bg-bg-surface-secondary overflow-hidden">
                              <div className="h-full bg-success rounded-full" style={{ width: '0%' }} />
                            </div>
                          </div>

                          {/* Un-replied */}
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="text-text-secondary">
                                <span className="font-normal text-text-primary">
                                  {reviewsFeedList.filter(r => r.replies.length === 0).length}
                                </span> Un-replied
                              </span>
                            </div>
                            <div className="w-full h-1.5 rounded-full bg-bg-surface-secondary overflow-hidden">
                              <div 
                                className="h-full bg-primary rounded-full transition-all duration-300"
                                style={{ width: `${(reviewsFeedList.filter(r => r.replies.length === 0).length / reviewsFeedList.length) * 100}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Ratings overview Card */}
                      <div className="bg-bg-surface border border-border-default/80 rounded-xl p-6 shadow-xs flex flex-col gap-4">
                        <div className="flex items-center gap-1.5 text-[14px] font-normal text-text-primary">
                          <span>Ratings overview</span>
                          <HelpCircle size={14} className="text-text-tertiary" />
                        </div>

                        <div className="flex items-baseline gap-2">
                          <span className="text-[26px] font-normal text-text-primary leading-none">
                            {(
                              reviewsFeedList.reduce((sum, r) => sum + r.stars, 0) /
                              Math.max(1, reviewsFeedList.length)
                            ).toFixed(1)}
                          </span>
                          <span className="text-[12px] font-normal text-text-tertiary">based on {reviewsFeedList.length} ratings</span>
                        </div>

                        <div className="flex items-center gap-1 text-warning -mt-1.5">
                          {[1, 2, 3, 4, 5].map(s => <Star key={s} size={18} fill="currentColor" />)}
                        </div>

                        <div className="flex flex-col gap-2.5 mt-2 text-[12px] font-normal">
                          {[
                            { label: 'Excellent', star: 5 },
                            { label: 'Very Good', star: 4 },
                            { label: 'Average', star: 3 },
                            { label: 'Poor', star: 2 },
                            { label: 'Terrible', star: 1 }
                          ].map((tier) => {
                            const count = reviewsFeedList.filter(r => Math.round(r.stars) === tier.star).length;
                            const pct = `${Math.round((count / Math.max(1, reviewsFeedList.length)) * 100)}%`;
                            return (
                              <div key={tier.label} className="flex items-center justify-between gap-3">
                                <span className="w-16 text-text-tertiary">{tier.label}</span>
                                <div className="flex-1 h-2 rounded-full bg-bg-surface-secondary overflow-hidden">
                                  <div className="h-full bg-primary rounded-full" style={{ width: pct }} />
                                </div>
                                <span className="w-6 text-right text-text-primary font-normal">{count}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                    </div>

                    {/* Right Column: Reviews Feed */}
                    <div className="lg:col-span-8 bg-bg-surface border border-border-default/80 rounded-xl p-6 shadow-xs flex flex-col gap-5">
                      
                      {/* Header bar within feed card */}
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h2 className="text-[16px] font-bold text-text-primary tracking-tight">
                          Reviews ({filteredSortedReviews.length})
                        </h2>
                        
                        <div className="flex flex-wrap items-center gap-3">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[12px] font-normal text-text-tertiary">Star Rating</span>
                            <select
                              value={reviewsStarFilter}
                              onChange={(e) => setReviewsStarFilter(e.target.value as any)}
                              className="h-[32px] px-2.5 rounded-lg border border-border-default bg-bg-surface text-[12px] font-normal text-text-secondary outline-none cursor-pointer"
                            >
                              <option value="ALL">All Stars</option>
                              <option value="5">5 Star</option>
                              <option value="4">4 Star</option>
                              <option value="3">3 Star</option>
                              <option value="2">2 Star</option>
                              <option value="1">1 Star</option>
                            </select>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <span className="text-[12px] font-normal text-text-tertiary">Sort By</span>
                            <select
                              value={reviewsSortBy}
                              onChange={(e) => setReviewsSortBy(e.target.value)}
                              className="h-[32px] px-2.5 rounded-lg border border-border-default bg-bg-surface text-[12px] font-normal text-text-secondary outline-none cursor-pointer"
                            >
                              <option value="Latest">Latest</option>
                              <option value="Highest">Highest</option>
                              <option value="Lowest">Lowest</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      {/* Feed elements */}
                      <div className="flex flex-col gap-4">
                        {filteredSortedReviews.map((rev) => {
                          const hasReplied = rev.replies.length > 0;
                          const isReplying = replyTarget === rev.id;

                          // Letter Avatar Styling
                          const initial = rev.author.charAt(0).toUpperCase();
                          let avatarBg = 'bg-primary-container text-primary';
                          if (initial === 'I') avatarBg = 'bg-error-container text-on-error-container';
                          if (initial === 'R') avatarBg = 'bg-success-container text-on-success-container';

                          return (
                            <div key={rev.id} className="p-5 border border-border-default rounded-xl flex flex-col gap-3.5 hover:shadow-xs transition-shadow">
                              
                              <div className="flex items-start justify-between gap-4">
                                <div className="flex items-center gap-3">
                                  {/* Avatar */}
                                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-[14px] font-normal ${avatarBg} shrink-0`}>
                                    {initial}
                                  </div>
                                  <div className="flex flex-col">
                                    <span className="text-[13px] font-normal text-text-primary">{rev.author}</span>
                                    <span className="text-[11px] font-normal text-text-tertiary">{rev.date}</span>
                                  </div>
                                </div>

                                <div className="flex items-center gap-1.5">
                                  <div className="flex items-center gap-0.5 text-warning">
                                    {Array.from({ length: 5 }).map((_, idx) => (
                                      <Star key={idx} size={14} fill={idx < rev.stars ? 'currentColor' : 'none'} className={idx < rev.stars ? '' : 'text-border-default'} />
                                    ))}
                                  </div>
                                  <span className="text-[13px] font-normal text-text-secondary">{rev.stars.toFixed(1)}</span>
                                </div>
                              </div>

                              <p className="text-[13px] font-normal text-text-secondary leading-relaxed pl-1">
                                {rev.comment}
                              </p>

                              {/* Replies feed if any exists */}
                              {hasReplied && (
                                <div className="ml-4 mt-1 pl-4 border-l-2 border-primary/20 flex flex-col gap-2">
                                  {rev.replies.map((rep, idx) => (
                                    <div key={idx} className="bg-primary-container/50 border border-primary-container/50 rounded-xl p-3 text-[12px]">
                                      <div className="flex items-center gap-1.5 mb-1 font-normal text-text-primary">
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                        <span>Our Response</span>
                                      </div>
                                      <p className="text-text-secondary font-normal leading-relaxed">{rep}</p>
                                    </div>
                                  ))}
                                </div>
                              )}

                              {/* Reply Action */}
                              <div className="flex flex-col gap-2.5">
                                {!isReplying ? (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setReplyTarget(rev.id);
                                      setReplyText('');
                                    }}
                                    className="self-start flex items-center gap-1 text-[12px] font-normal text-text-secondary hover:text-primary transition-colors cursor-pointer pl-1 mt-0.5"
                                  >
                                    <span>↩ Reply</span>
                                  </button>
                                ) : (
                                  <div className="mt-2 flex flex-col gap-2 bg-bg-page border border-border-default rounded-xl p-3">
                                    <textarea
                                      value={replyText}
                                      onChange={(e) => setReplyText(e.target.value)}
                                      placeholder="Type your reply here..."
                                      rows={2}
                                      className="w-full p-2.5 rounded-lg border border-border-default bg-bg-surface text-[13px] font-normal text-text-secondary outline-none focus:border-primary transition-all resize-none"
                                    />
                                    <div className="flex items-center justify-end gap-2 text-[11px] font-normal">
                                      <button
                                        type="button"
                                        onClick={() => setReplyTarget(null)}
                                        className="px-3 py-1.5 rounded-lg border border-border-default bg-bg-surface text-text-secondary hover:bg-bg-surface-secondary cursor-pointer"
                                      >
                                        Cancel
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          if (!replyText.trim()) {
                                            showToast('Please type a reply.');
                                            return;
                                          }
                                          setReviewsFeedList(prev => prev.map(r => 
                                            r.id === rev.id ? { ...r, replies: [...r.replies, replyText] } : r
                                          ));
                                          setReplyTarget(null);
                                          showToast('Reply submitted successfully!');
                                        }}
                                        className="px-3 py-1.5 rounded-lg bg-primary text-white hover:brightness-110 cursor-pointer"
                                      >
                                        Submit Reply
                                      </button>
                                    </div>
                                  </div>
                                )}
                              </div>

                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

            {/* TAB CONTENT: DASHBOARD REVIEW */}
            {reviewsSubTab === 'DASHBOARD_REVIEW' && (
              <div className="flex flex-col gap-6 animate-fade-in">
                
                {/* 1. Review & Rating KPI Cards Strip (matching GeoBiz Dashboard card design) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 select-none">
                  {[
                    {
                      label: 'Average Rating',
                      value: '4.5',
                      badge: 'Out of 5 Star',
                      badgeClass: 'text-on-warning-container bg-warning-container',
                      icon: Star,
                    },
                    {
                      label: 'Total Reviews',
                      value: '9,067',
                      badge: 'All reviews',
                      badgeClass: 'text-primary bg-primary-container',
                      icon: MessageSquare,
                    },
                    {
                      label: 'Responded',
                      value: '2,425',
                      badge: '26.7% replied',
                      badgeClass: 'text-on-success-container bg-success-container',
                      icon: CheckCircle2,
                    },
                    {
                      label: 'Unresponded',
                      value: '6,642',
                      badge: 'Pending reply',
                      badgeClass: 'text-on-error-container bg-error-container',
                      icon: Clock,
                    },
                  ].map((card) => {
                    const CardIcon = card.icon;
                    return (
                      <div
                        key={card.label}
                        className="bg-bg-surface border border-border-default rounded-2xl px-4 py-3.5 shadow-2xs hover:shadow-md hover:border-primary/30 transition-all flex items-center justify-between gap-3 group"
                      >
                        <div className="min-w-0 flex flex-col gap-1.5">
                          <span className="text-[12px] font-normal text-text-secondary leading-tight truncate">
                            {card.label}
                          </span>
                          <div className="flex items-center flex-wrap gap-x-2 gap-y-1">
                            <h3 className="text-[20px] leading-none font-normal text-text-primary tracking-[-0.02em] tabular-nums">
                              {card.value}
                            </h3>
                            <span className={`inline-flex items-center h-[20px] text-[11px] font-normal px-2 py-0.5 rounded-full select-none whitespace-nowrap ${card.badgeClass}`}>
                              {card.badge}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary-container text-primary shrink-0 group-hover:scale-105 transition-transform">
                          <CardIcon size={18} strokeWidth={2} />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* 2. Graphical Analysis & Trend Charts */}
                <GeoBizReviewsCharts
                  granularity={reviewsGranularity}
                  onGranularityChange={setReviewsGranularity}
                  metricType={reviewsMetricType}
                  onMetricTypeChange={setReviewsMetricType}
                  onExport={() => showToast('Downloading review trend data...')}
                />
              </div>
            )}

            {/* TAB CONTENT: SENTIMENT ANALYSIS */}
            {reviewsSubTab === 'SENTIMENT' && (
              <GeoBizSentimentAnalysis
                stores={filteredStoresList}
                searchQuery={reviewsSearchInput}
              />
            )}
          </div>
        ) : activeTab === 'geobiz-updates' ? (
          /* SUB-VIEW: UPDATES WITH INLINE FILTERS & APPLIED TAGS */
          <div className="flex flex-col gap-6 animate-fade-in">
            
            {/* Header Title & Bulk Uploads Action */}
            <div className="flex items-center justify-between border-b border-border-default/80 pb-4">
              <h1 className="text-[16px] font-bold text-text-primary tracking-tight">Uploads</h1>
              <button 
                type="button"
                onClick={() => showToast('Opening Bulk Uploads Manager...')}
                className="px-5 py-2 rounded-xl bg-primary text-white text-[13px] font-normal shadow-sm hover:brightness-110 active:scale-95 transition-all cursor-pointer"
              >
                Bulk Uploads
              </button>
            </div>

            {/* Sub-Tabs Selection Bar (UPLOADS | OFFER | EVENT) */}
            <div className="flex items-center gap-8 border-b border-border-default bg-bg-surface px-6 rounded-t-2xl mb-4">
              {[
                { id: 'UPLOADS', label: 'UPLOADS' },
                { id: 'OFFER', label: 'OFFER' },
                { id: 'EVENT', label: 'EVENT' }
              ].map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setUpdatesSubTab(tab.id as any)}
                  className={`py-3.5 px-1 border-b-2 text-[13px] font-normal uppercase tracking-wider transition-all cursor-pointer ${
                    updatesSubTab === tab.id 
                      ? 'border-primary text-primary font-normal' 
                      : 'border-transparent text-text-tertiary hover:text-text-primary'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* TAB 1: UPLOADS SCREENSHOT MATCH */}
            {updatesSubTab === 'UPLOADS' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Left Column: Form Controls */}
                <div className="lg:col-span-5 flex flex-col gap-5">
                  
                  {/* Post to * Field with Inline Filters and Applied Tags */}
                  <div className="bg-bg-surface border border-border-default/80 rounded-[20px] p-5 shadow-xs flex flex-col gap-3.5 relative">
                    <div className="flex items-center justify-between">
                      <label className="text-[13px] font-normal text-text-primary flex items-center gap-1">
                        <span>Post to</span>
                        <span className="text-error">*</span>
                      </label>
                      
                      <button 
                        type="button"
                        onClick={() => setShowInlineUpdatesFilter(!showInlineUpdatesFilter)}
                        className={`flex items-center gap-1.5 px-3 py-1 rounded-xl text-[12px] font-normal transition-all cursor-pointer ${
                          showInlineUpdatesFilter || activeUpdatesFilterTags.length > 0
                            ? 'bg-primary-container text-primary border border-primary/25 shadow-2xs' 
                            : 'text-text-tertiary hover:text-text-secondary hover:bg-bg-surface-secondary'
                        }`}
                        title="Filter Locations"
                      >
                        <Filter size={15} />
                        <span>Filter</span>
                        {activeUpdatesFilterTags.length > 0 && (
                          <span className="bg-primary text-white w-4.5 h-4.5 rounded-full text-[10px] font-normal flex items-center justify-center ml-0.5">
                            {activeUpdatesFilterTags.length}
                          </span>
                        )}
                      </button>
                    </div>

                    <select
                      value={postTargetStore}
                      onChange={(e) => setPostTargetStore(e.target.value)}
                      className="w-full h-[42px] px-4 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-secondary outline-none focus:border-primary transition-all cursor-pointer"
                    >
                      <option value="Select Business Name">Select Business Name</option>
                      <option value="All Business Locations (12)">All Business Locations (12)</option>
                      <option value="Sai Service Bajaj - Wakdewadi">Sai Service Bajaj - Wakdewadi</option>
                      <option value="JSB Bajaj - Tilak Nagar">JSB Bajaj - Tilak Nagar</option>
                      <option value="Chetak Experience Center - Indiranagar">Chetak Experience Center - Indiranagar</option>
                      <option value="KTM Central - CP">KTM Central - CP</option>
                      <option value="Triumph Imphal">Triumph Imphal</option>
                    </select>

                    {/* APPLIED FILTERS TAGS STRIP */}
                    {activeUpdatesFilterTags.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-border-default mt-1 animate-fade-in">
                        <span className="text-[12px] font-normal text-text-secondaryr">Applied Filters ({activeUpdatesFilterTags.length}):</span>
                        {activeUpdatesFilterTags.map(tag => (
                          <span 
                            key={`${tag.key}-${tag.val}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container border border-primary/25 text-primary text-[12px] font-normal shadow-2xs"
                          >
                            <span className="text-text-tertiary font-normal">{tag.label}:</span>
                            <span className="font-normal">{tag.val}</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveUpdatesFilterTag(tag.key, tag.val)}
                              className="hover:bg-primary-container rounded-full p-0.5 text-primary transition-colors cursor-pointer ml-0.5"
                            >
                              <X size={12} />
                            </button>
                          </span>
                        ))}
                        <button
                          type="button"
                          onClick={handleClearUpdatesFilters}
                          className="text-[11px] font-normal text-on-error-container hover:underline cursor-pointer ml-1"
                        >
                          Clear All
                        </button>
                      </div>
                    )}

                    {/* INLINE FILTERS EXPANDABLE POPOVER (SINGLE LINE + MULTI-SELECT + NUMBER COUNT BADGES) */}
                    {showInlineUpdatesFilter && (
                      <div className="mt-2 p-4 bg-bg-surface border border-border-default/90 rounded-xl shadow-xl flex flex-col gap-3 animate-scale-in z-30">
                        <div className="flex items-center justify-between border-b border-border-default pb-2">
                          <h3 className="text-[14.5px] font-bold text-text-primary tracking-wide uppercase">FILTERS (MULTI-SELECT)</h3>
                          <button
                            type="button"
                            onClick={() => setShowInlineUpdatesFilter(false)}
                            className="text-text-tertiary hover:text-text-secondary cursor-pointer"
                          >
                            <X size={16} />
                          </button>
                        </div>

                        {/* FILTER BAR MATCHING SHARED DESIGN */}
                        <GeoBizFilterBar
                          filters={tempUpdatesFilters}
                          setFilters={setTempUpdatesFilters}
                          filterOptions={filterOptions}
                          filterLabels={filterLabels}
                          openDropdown={inlineOpenDropdown}
                          setOpenDropdown={setInlineOpenDropdown}
                        />

                        <div className="flex items-center justify-end gap-3 pt-2.5 border-t border-border-default">
                          <button
                            type="button"
                            onClick={() => {
                              handleClearUpdatesFilters();
                              setShowInlineUpdatesFilter(false);
                            }}
                            className="px-5 py-1.5 rounded-xl border border-primary text-primary text-[12px] font-normal hover:bg-primary-container transition-all cursor-pointer bg-bg-surface"
                          >
                            Clear
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setAppliedUpdatesFilters(tempUpdatesFilters);
                              setShowInlineUpdatesFilter(false);
                              showToast('Applied location filters!');
                            }}
                            className="px-6 py-1.5 rounded-xl bg-primary text-white text-[12px] font-normal hover:brightness-110 active:scale-95 transition-all shadow-sm cursor-pointer"
                          >
                            Apply
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Media * Field */}
                  <div className="bg-bg-surface border border-border-default/80 rounded-[20px] p-5 shadow-xs flex flex-col gap-3">
                    <label className="text-[13px] font-normal text-text-primary">
                      Media <span className="text-error">*</span>
                    </label>
                    <p className="text-[12px] font-normal text-text-tertiary">
                      Share photos. Google posts can not exceed 1 photos.
                    </p>

                    <div className="flex flex-col items-center justify-center border-2 border-dashed border-border-default rounded-xl p-6 bg-bg-page/50 hover:bg-bg-surface-secondary transition-colors">
                      {postImage ? (
                        <div className="relative w-full max-w-sm h-44 rounded-xl overflow-hidden border border-border-default group">
                          <img src={postImage} alt="Post Upload" className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => setPostImage(null)}
                            className="absolute top-2 right-2 bg-slate-900/80 text-white p-1.5 rounded-full hover:bg-error-strong transition-colors cursor-pointer"
                            title="Remove Photo"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ) : (
                        <label className="flex flex-col items-center gap-3 cursor-pointer">
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              if (e.target.files && e.target.files[0]) {
                                const url = URL.createObjectURL(e.target.files[0]);
                                setPostImage(url);
                                showToast('Photo uploaded successfully!');
                              }
                            }}
                          />
                          <span className="px-5 py-2.5 rounded-xl bg-primary text-white text-[13px] font-normal shadow-xs hover:brightness-110 transition-all flex items-center gap-2">
                            <Camera size={16} />
                            ADD PHOTOS
                          </span>
                        </label>
                      )}
                    </div>
                  </div>

                  {/* Caption * & CTA Fields */}
                  <div className="bg-bg-surface border border-border-default/80 rounded-[20px] p-5 shadow-xs flex flex-col gap-5">
                    <div className="flex flex-col gap-2">
                      <label className="text-[13px] font-normal text-text-primary">
                        Caption<span className="text-error">*</span>
                      </label>
                      <textarea
                        value={postCaption}
                        onChange={(e) => setPostCaption(e.target.value)}
                        placeholder="Write your post caption..."
                        rows={4}
                        className="w-full p-4 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-secondary outline-none focus:border-primary transition-all resize-none"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-[13px] font-normal text-text-primary">CTA</label>
                      <select
                        value={postCta}
                        onChange={(e) => setPostCta(e.target.value)}
                        className="w-full h-[42px] px-4 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-secondary outline-none focus:border-primary transition-all cursor-pointer"
                      >
                        <option value="NONE">NONE</option>
                        <option value="BOOK">BOOK</option>
                        <option value="ORDER">ORDER</option>
                        <option value="BUY">BUY</option>
                        <option value="LEARN_MORE">LEARN MORE</option>
                        <option value="SIGN_UP">SIGN UP</option>
                        <option value="CALL">CALL</option>
                      </select>
                    </div>

                    {/* Footer Actions */}
                    <div className="flex items-center justify-end gap-3 pt-3 border-t border-border-default">
                      <button
                        type="button"
                        onClick={() => showToast('Opening Post Scheduler calendar...')}
                        className="px-5 py-2.5 rounded-xl border border-border-default bg-bg-surface text-text-secondary text-[13px] font-normal hover:bg-bg-surface-secondary transition-all cursor-pointer"
                      >
                        SCHEDULE POST
                      </button>
                      <button
                        type="button"
                        onClick={() => showToast('GMB Post published successfully!')}
                        className="px-6 py-2.5 rounded-xl bg-primary text-white text-[13px] font-normal hover:brightness-110 active:scale-95 transition-all shadow-sm cursor-pointer"
                      >
                        POST
                      </button>
                    </div>
                  </div>

                </div>

                {/* Right Column: Live Google Business Profile Preview */}
                <div className="lg:col-span-7 lg:sticky lg:top-6 bg-bg-surface border border-border-default/80 rounded-xl p-6 shadow-xs flex flex-col gap-5 min-h-[560px]">
                  <h3 className="text-[16px] font-bold text-text-primary border-b border-border-default pb-3">Preview</h3>
                  
                  {/* Google Business Post Mock Preview Card */}
                  <div className="border border-border-default rounded-xl overflow-hidden bg-bg-surface shadow-xs flex flex-col">
                    <div className="p-4 flex items-center gap-3 bg-bg-page/60 border-b border-border-default">
                      <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-normal text-[14px] shrink-0">
                        G
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-[14px] font-normal text-text-primary truncate">
                          {postTargetStore === 'Select Business Name' ? 'Sai Service Bajaj' : postTargetStore}
                        </span>
                        <span className="text-[11px] font-normal text-text-tertiary">Google Business Post &middot; Just now</span>
                      </div>
                    </div>

                    {postImage ? (
                      <div className="w-full h-72 bg-bg-surface-secondary overflow-hidden">
                        <img src={postImage} alt="Preview" className="w-full h-full object-cover" />
                      </div>
                    ) : (
                      <div className="w-full h-64 bg-bg-page flex items-center justify-center text-text-tertiary font-normal text-[13px]">
                        No Image Selected
                      </div>
                    )}

                    <div className="p-5 flex flex-col gap-3">
                      <p className="text-[13px] font-normal text-text-secondary leading-relaxed whitespace-pre-wrap">
                        {postCaption || 'Your post caption preview will appear here...'}
                      </p>

                      {postCta !== 'NONE' && (
                        <button
                          type="button"
                          className="self-start px-4 py-1.5 rounded-lg bg-primary text-white text-[12px] font-normal shadow-2xs hover:brightness-110 transition-all cursor-pointer"
                        >
                          {postCta.replace('_', ' ')}
                        </button>
                      )}
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* TAB 2: OFFER SCREENSHOT MATCH */}
            {updatesSubTab === 'OFFER' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-fade-in">
                
                {/* Left Column: Offer Form Controls */}
                <div className="lg:col-span-5 bg-bg-surface border border-border-default/80 rounded-xl p-6 shadow-xs flex flex-col gap-6">
                  <h2 className="text-[16px] font-bold text-text-primary border-b border-border-default pb-3">Add Offer</h2>

                  {/* Post to * Field with Inline Filters and Applied Tags */}
                  <div className="bg-bg-surface border border-border-default/80 rounded-[20px] p-5 shadow-xs flex flex-col gap-3.5 relative">
                    <div className="flex items-center justify-between">
                      <label className="text-[13px] font-normal text-text-primary flex items-center gap-1">
                        <span>Post to</span>
                        <span className="text-error">*</span>
                      </label>
                      
                      <button 
                        type="button"
                        onClick={() => setShowInlineUpdatesFilter(!showInlineUpdatesFilter)}
                        className={`flex items-center gap-1.5 px-3 py-1 rounded-xl text-[12px] font-normal transition-all cursor-pointer ${
                          showInlineUpdatesFilter || activeUpdatesFilterTags.length > 0
                            ? 'bg-primary-container text-primary border border-primary/25 shadow-2xs' 
                            : 'text-text-tertiary hover:text-text-secondary hover:bg-bg-surface-secondary'
                        }`}
                        title="Filter Locations"
                      >
                        <Filter size={15} />
                        <span>Filter</span>
                        {activeUpdatesFilterTags.length > 0 && (
                          <span className="bg-primary text-white w-4.5 h-4.5 rounded-full text-[10px] font-normal flex items-center justify-center ml-0.5">
                            {activeUpdatesFilterTags.length}
                          </span>
                        )}
                      </button>
                    </div>

                    <select
                      value={postTargetStore}
                      onChange={(e) => setPostTargetStore(e.target.value)}
                      className="w-full h-[42px] px-4 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-secondary outline-none focus:border-primary transition-all cursor-pointer"
                    >
                      <option value="Select Business Name">Select Business Name</option>
                      <option value="All Business Locations (12)">All Business Locations (12)</option>
                      <option value="Sai Service Bajaj - Wakdewadi">Sai Service Bajaj - Wakdewadi</option>
                      <option value="JSB Bajaj - Tilak Nagar">JSB Bajaj - Tilak Nagar</option>
                    </select>

                    {/* APPLIED FILTERS TAGS STRIP */}
                    {activeUpdatesFilterTags.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-border-default mt-1 animate-fade-in">
                        <span className="text-[12px] font-normal text-text-secondaryr">Applied Filters ({activeUpdatesFilterTags.length}):</span>
                        {activeUpdatesFilterTags.map(tag => (
                          <span 
                            key={`${tag.key}-${tag.val}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container border border-primary/25 text-primary text-[12px] font-normal shadow-2xs"
                          >
                            <span className="text-text-tertiary font-normal">{tag.label}:</span>
                            <span className="font-normal">{tag.val}</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveUpdatesFilterTag(tag.key, tag.val)}
                              className="hover:bg-primary-container rounded-full p-0.5 text-primary transition-colors cursor-pointer ml-0.5"
                            >
                              <X size={12} />
                            </button>
                          </span>
                        ))}
                        <button
                          type="button"
                          onClick={handleClearUpdatesFilters}
                          className="text-[11px] font-normal text-on-error-container hover:underline cursor-pointer ml-1"
                        >
                          Clear All
                        </button>
                      </div>
                    )}
                    {/* INLINE FILTERS EXPANDABLE POPOVER (MULTI-SELECT PILL BAR) */}
                    {showInlineUpdatesFilter && (
                      <div className="mt-2 p-4 bg-bg-surface border border-border-default/90 rounded-xl shadow-xl flex flex-col gap-3 animate-scale-in z-30">
                        <div className="flex items-center justify-between border-b border-border-default pb-2">
                          <h3 className="text-[14.5px] font-bold text-text-primary tracking-wide uppercase">FILTERS (MULTI-SELECT)</h3>
                          <button
                            type="button"
                            onClick={() => setShowInlineUpdatesFilter(false)}
                            className="text-text-tertiary hover:text-text-secondary cursor-pointer"
                          >
                            <X size={16} />
                          </button>
                        </div>

                        {/* FILTER BAR MATCHING SHARED DESIGN */}
                        <GeoBizFilterBar
                          filters={tempUpdatesFilters}
                          setFilters={setTempUpdatesFilters}
                          filterOptions={filterOptions}
                          filterLabels={filterLabels}
                          openDropdown={inlineOpenDropdown}
                          setOpenDropdown={setInlineOpenDropdown}
                        />

                        <div className="flex items-center justify-end gap-3 pt-2.5 border-t border-border-default">
                          <button
                            type="button"
                            onClick={() => {
                              handleClearUpdatesFilters();
                              setShowInlineUpdatesFilter(false);
                            }}
                            className="px-5 py-1.5 rounded-xl border border-primary text-primary text-[12px] font-normal hover:bg-primary-container transition-all cursor-pointer bg-bg-surface"
                          >
                            Clear
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setAppliedUpdatesFilters(tempUpdatesFilters);
                              setShowInlineUpdatesFilter(false);
                              showToast('Applied location filters!');
                            }}
                            className="px-6 py-1.5 rounded-xl bg-primary text-white text-[12px] font-normal hover:brightness-110 active:scale-95 transition-all shadow-sm cursor-pointer"
                          >
                            Apply
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Media Dropzone */}
                    <div className="flex flex-col gap-2">
                      <label className="text-[13px] font-normal text-text-primary">
                        Media <span className="text-error">*</span>
                      </label>
                      <div className="border-2 border-dashed border-border-default rounded-xl p-6 bg-bg-page/50 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-bg-surface-secondary transition-colors h-44">
                        {postImage ? (
                          <div className="relative w-full h-full rounded-xl overflow-hidden group">
                            <img src={postImage} alt="Offer Upload" className="w-full h-full object-cover" />
                            <button
                              type="button"
                              onClick={() => setPostImage(null)}
                              className="absolute top-2 right-2 bg-slate-900/80 text-white p-1 rounded-full hover:bg-error-strong transition-colors cursor-pointer"
                            >
                              <X size={12} />
                            </button>
                          </div>
                        ) : (
                          <label className="flex flex-col items-center gap-2 cursor-pointer w-full h-full justify-center">
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                if (e.target.files && e.target.files[0]) {
                                  setPostImage(URL.createObjectURL(e.target.files[0]));
                                  showToast('Offer photo uploaded!');
                                }
                              }}
                            />
                            <div className="w-10 h-10 rounded-xl bg-primary-container text-primary flex items-center justify-center">
                              <Upload size={20} />
                            </div>
                            <span className="text-[13px] font-normal text-text-primary">Click or drag file to upload</span>
                            <span className="text-[11px] font-normal text-text-tertiary">Single image upload support.</span>
                          </label>
                        )}
                      </div>
                    </div>

                    {/* Dates & Details */}
                    <div className="flex flex-col gap-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[13px] font-normal text-text-primary">
                            Start Date <span className="text-error">*</span>
                          </label>
                          <input
                            type="date"
                            value={offerStartDate}
                            onChange={(e) => setOfferStartDate(e.target.value)}
                            className="h-[40px] px-3.5 rounded-xl border border-border-default text-[13px] font-normal text-text-secondary outline-none focus:border-primary cursor-pointer"
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[13px] font-normal text-text-primary">
                            End Date <span className="text-error">*</span>
                          </label>
                          <input
                            type="date"
                            value={offerEndDate}
                            onChange={(e) => setOfferEndDate(e.target.value)}
                            className="h-[40px] px-3.5 rounded-xl border border-border-default text-[13px] font-normal text-text-secondary outline-none focus:border-primary cursor-pointer"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center justify-between">
                          <label className="text-[13px] font-normal text-text-primary">Add more details (Optional)</label>
                          <span className="text-[11px] font-normal text-text-tertiary">{offerDetails.length}/1500</span>
                        </div>
                        <textarea
                          value={offerDetails}
                          onChange={(e) => setOfferDetails(e.target.value)}
                          rows={3}
                          className="w-full p-3.5 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-secondary outline-none focus:border-primary resize-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Offer Title & Voucher Code */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between">
                        <label className="text-[13px] font-normal text-text-primary">
                          Offer Title <span className="text-error">*</span>
                        </label>
                        <span className="text-[11px] font-normal text-text-tertiary">{offerTitle.length}/58</span>
                      </div>
                      <input
                        type="text"
                        value={offerTitle}
                        onChange={(e) => setOfferTitle(e.target.value)}
                        placeholder="Example: 20% off in store"
                        className="h-[40px] px-4 rounded-xl border border-border-default text-[13px] font-normal text-text-secondary outline-none focus:border-primary"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[13px] font-normal text-text-primary">Voucher Code (Optional)</label>
                      <input
                        type="text"
                        value={offerVoucherCode}
                        onChange={(e) => setOfferVoucherCode(e.target.value)}
                        className="h-[40px] px-4 rounded-xl border border-border-default text-[13px] font-normal text-text-secondary outline-none focus:border-primary"
                      />
                    </div>
                  </div>

                  {/* Redeem Link & Terms */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[13px] font-normal text-text-primary">Link to redeem offer (Optional)</label>
                      <input
                        type="text"
                        value={offerRedeemLink}
                        onChange={(e) => setOfferRedeemLink(e.target.value)}
                        className="h-[40px] px-4 rounded-xl border border-border-default text-[13px] font-normal text-text-secondary outline-none focus:border-primary"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[13px] font-normal text-text-primary">Terms and Conditions (Optional)</label>
                      <textarea
                        value={offerTerms}
                        onChange={(e) => setOfferTerms(e.target.value)}
                        rows={2}
                        className="w-full p-3 rounded-xl border border-border-default text-[13px] font-normal text-text-secondary outline-none focus:border-primary resize-none"
                      />
                    </div>
                  </div>

                  {/* Footer Buttons (SCHEDULE POST & POST) */}
                  <div className="flex items-center justify-end gap-3 pt-4 border-t border-border-default">
                    <button
                      type="button"
                      onClick={() => showToast('Opening Offer Scheduler calendar...')}
                      className="px-5 py-2.5 rounded-xl border border-border-default bg-bg-surface text-text-secondary text-[13px] font-normal hover:bg-bg-surface-secondary transition-all cursor-pointer"
                    >
                      SCHEDULE POST
                    </button>
                    <button
                      type="button"
                      onClick={() => showToast('Offer published successfully!')}
                      className="px-6 py-2.5 rounded-xl bg-primary text-white text-[13px] font-normal hover:brightness-110 active:scale-95 transition-all shadow-sm cursor-pointer"
                    >
                      POST
                    </button>
                  </div>

                </div>

                {/* Right Column: Live Offer Preview Panel */}
                <div className="lg:col-span-7 lg:sticky lg:top-6 bg-bg-surface border border-border-default/80 rounded-xl p-6 shadow-xs flex flex-col gap-5 min-h-[560px]">
                  <h3 className="text-[16px] font-bold text-text-primary border-b border-border-default pb-3">Preview</h3>
                  
                  {/* Google Business Offer Preview Card */}
                  <div className="border border-border-default rounded-xl overflow-hidden bg-bg-surface shadow-xs flex flex-col">
                    <div className="p-4 flex items-center gap-3 bg-bg-page/60 border-b border-border-default">
                      <div className="w-10 h-10 rounded-full bg-success-dark text-white flex items-center justify-center font-normal text-[14px] shrink-0">
                        G
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-[14px] font-normal text-text-primary truncate">
                          {postTargetStore === 'Select Business Name' ? 'Sai Service Bajaj' : postTargetStore}
                        </span>
                        <span className="text-[11px] font-normal text-text-tertiary">Google Business Offer &middot; Just now</span>
                      </div>
                    </div>

                    {postImage ? (
                      <div className="w-full h-72 bg-bg-surface-secondary overflow-hidden">
                        <img src={postImage} alt="Offer Preview" className="w-full h-full object-cover" />
                      </div>
                    ) : (
                      <div className="w-full h-64 bg-bg-page flex items-center justify-center text-text-tertiary font-normal text-[13px]">
                        No Offer Media Selected
                      </div>
                    )}

                    <div className="p-4 flex flex-col gap-2.5">
                      <div className="inline-flex items-center gap-1.5 self-start px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container border border-success/25 text-[11px] font-normal uppercase">
                        <span>Special Offer</span>
                      </div>

                      <h4 className="text-[14.5px] font-bold text-text-primary leading-snug">
                        {offerTitle || 'Your Offer Title Preview'}
                      </h4>

                      {(offerStartDate || offerEndDate) && (
                        <div className="text-[11px] font-normal text-text-secondary bg-bg-page px-2.5 py-1 rounded-lg border border-border-default">
                          Valid: {offerStartDate || 'Start Date'} &ndash; {offerEndDate || 'End Date'}
                        </div>
                      )}

                      <p className="text-[12px] font-normal text-text-secondary leading-relaxed whitespace-pre-wrap mt-0.5">
                        {offerDetails || 'Offer details preview will appear here...'}
                      </p>

                      {offerVoucherCode && (
                        <div className="p-2.5 bg-warning-container border border-dashed border-warning/40 rounded-xl text-center">
                          <span className="text-[10px] font-normal uppercase text-on-warning-container block">Voucher Code</span>
                          <span className="text-[13px] font-normal text-on-warning-container">{offerVoucherCode}</span>
                        </div>
                      )}

                      <button
                        type="button"
                        className="w-full mt-2 py-2 rounded-xl bg-primary text-white text-[12px] font-normal shadow-2xs hover:brightness-110 transition-all cursor-pointer"
                      >
                        REDEEM OFFER
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {updatesSubTab === 'EVENT' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-fade-in">
                
                {/* Left Column: Event Form Controls */}
                <div className="lg:col-span-5 bg-bg-surface border border-border-default/80 rounded-xl p-6 shadow-xs flex flex-col gap-6">
                  <h2 className="text-[16px] font-bold text-text-primary border-b border-border-default pb-3">Add Event</h2>

                  {/* Post to * Field with Inline Filters and Applied Tags */}
                  <div className="bg-bg-surface border border-border-default/80 rounded-[20px] p-5 shadow-xs flex flex-col gap-3.5 relative">
                    <div className="flex items-center justify-between">
                      <label className="text-[13px] font-normal text-text-primary flex items-center gap-1">
                        <span>Post to</span>
                        <span className="text-error">*</span>
                      </label>
                      
                      <button 
                        type="button"
                        onClick={() => setShowInlineUpdatesFilter(!showInlineUpdatesFilter)}
                        className={`flex items-center gap-1.5 px-3 py-1 rounded-xl text-[12px] font-normal transition-all cursor-pointer ${
                          showInlineUpdatesFilter || activeUpdatesFilterTags.length > 0
                            ? 'bg-primary-container text-primary border border-primary/25 shadow-2xs' 
                            : 'text-text-tertiary hover:text-text-secondary hover:bg-bg-surface-secondary'
                        }`}
                        title="Filter Locations"
                      >
                        <Filter size={15} />
                        <span>Filter</span>
                        {activeUpdatesFilterTags.length > 0 && (
                          <span className="bg-primary text-white w-4.5 h-4.5 rounded-full text-[10px] font-normal flex items-center justify-center ml-0.5">
                            {activeUpdatesFilterTags.length}
                          </span>
                        )}
                      </button>
                    </div>

                    <select
                      value={postTargetStore}
                      onChange={(e) => setPostTargetStore(e.target.value)}
                      className="w-full h-[42px] px-4 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-secondary outline-none focus:border-primary transition-all cursor-pointer"
                    >
                      <option value="Select Business Name">Select Business Name</option>
                      <option value="All Business Locations (12)">All Business Locations (12)</option>
                      <option value="Sai Service Bajaj - Wakdewadi">Sai Service Bajaj - Wakdewadi</option>
                      <option value="JSB Bajaj - Tilak Nagar">JSB Bajaj - Tilak Nagar</option>
                    </select>

                    {/* APPLIED FILTERS TAGS STRIP */}
                    {activeUpdatesFilterTags.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-border-default mt-1 animate-fade-in">
                        <span className="text-[12px] font-normal text-text-secondaryr">Applied Filters ({activeUpdatesFilterTags.length}):</span>
                        {activeUpdatesFilterTags.map(tag => (
                          <span 
                            key={`${tag.key}-${tag.val}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container border border-primary/25 text-primary text-[12px] font-normal shadow-2xs"
                          >
                            <span className="text-text-tertiary font-normal">{tag.label}:</span>
                            <span className="font-normal">{tag.val}</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveUpdatesFilterTag(tag.key, tag.val)}
                              className="hover:bg-primary-container rounded-full p-0.5 text-primary transition-colors cursor-pointer ml-0.5"
                            >
                              <X size={12} />
                            </button>
                          </span>
                        ))}
                        <button
                          type="button"
                          onClick={handleClearUpdatesFilters}
                          className="text-[11px] font-normal text-on-error-container hover:underline cursor-pointer ml-1"
                        >
                          Clear All
                        </button>
                      </div>
                    )}

                    {/* INLINE FILTERS EXPANDABLE POPOVER (MULTI-SELECT PILL BAR) */}
                    {showInlineUpdatesFilter && (
                      <div className="mt-2 p-4 bg-bg-surface border border-border-default/90 rounded-xl shadow-xl flex flex-col gap-3 animate-scale-in z-30">
                        <div className="flex items-center justify-between border-b border-border-default pb-2">
                          <h3 className="text-[14.5px] font-bold text-text-primary tracking-wide uppercase">FILTERS (MULTI-SELECT)</h3>
                          <button
                            type="button"
                            onClick={() => setShowInlineUpdatesFilter(false)}
                            className="text-text-tertiary hover:text-text-secondary cursor-pointer"
                          >
                            <X size={16} />
                          </button>
                        </div>

                        {/* FILTER BAR MATCHING SHARED DESIGN */}
                        <GeoBizFilterBar
                          filters={tempUpdatesFilters}
                          setFilters={setTempUpdatesFilters}
                          filterOptions={filterOptions}
                          filterLabels={filterLabels}
                          openDropdown={inlineOpenDropdown}
                          setOpenDropdown={setInlineOpenDropdown}
                        />

                        <div className="flex items-center justify-end gap-3 pt-2.5 border-t border-border-default">
                          <button
                            type="button"
                            onClick={() => {
                              handleClearUpdatesFilters();
                              setShowInlineUpdatesFilter(false);
                            }}
                            className="px-5 py-1.5 rounded-xl border border-primary text-primary text-[12px] font-normal hover:bg-primary-container transition-all cursor-pointer bg-bg-surface"
                          >
                            Clear
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setAppliedUpdatesFilters(tempUpdatesFilters);
                              setShowInlineUpdatesFilter(false);
                              showToast('Applied location filters!');
                            }}
                            className="px-6 py-1.5 rounded-xl bg-primary text-white text-[12px] font-normal hover:brightness-110 active:scale-95 transition-all shadow-sm cursor-pointer"
                          >
                            Apply
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Media Dropzone */}
                    <div className="flex flex-col gap-2">
                      <label className="text-[13px] font-normal text-text-primary">
                        Media <span className="text-error">*</span>
                      </label>
                      <div className="border-2 border-dashed border-border-default rounded-xl p-6 bg-bg-page/50 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-bg-surface-secondary transition-colors h-44">
                        {postImage ? (
                          <div className="relative w-full h-full rounded-xl overflow-hidden group">
                            <img src={postImage} alt="Event Upload" className="w-full h-full object-cover" />
                            <button
                              type="button"
                              onClick={() => setPostImage(null)}
                              className="absolute top-2 right-2 bg-slate-900/80 text-white p-1 rounded-full hover:bg-error-strong transition-colors cursor-pointer"
                            >
                              <X size={12} />
                            </button>
                          </div>
                        ) : (
                          <label className="flex flex-col items-center gap-2 cursor-pointer w-full h-full justify-center">
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                if (e.target.files && e.target.files[0]) {
                                  setPostImage(URL.createObjectURL(e.target.files[0]));
                                  showToast('Event photo uploaded!');
                                }
                              }}
                            />
                            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                              <Upload size={20} />
                            </div>
                            <span className="text-[13px] font-normal text-text-primary">Click or drag file to upload</span>
                            <span className="text-[11px] font-normal text-text-tertiary">Single image upload support.</span>
                          </label>
                        )}
                      </div>
                    </div>

                    {/* Dates & Times */}
                    <div className="flex flex-col gap-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[13px] font-normal text-text-primary">
                            Start Date <span className="text-error">*</span>
                          </label>
                          <input
                            type="date"
                            value={eventStartDate}
                            onChange={(e) => setEventStartDate(e.target.value)}
                            className="h-[40px] px-3.5 rounded-xl border border-border-default text-[13px] font-normal text-text-secondary outline-none focus:border-primary cursor-pointer"
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[13px] font-normal text-text-primary">
                            End Date <span className="text-error">*</span>
                          </label>
                          <input
                            type="date"
                            value={eventEndDate}
                            onChange={(e) => setEventEndDate(e.target.value)}
                            className="h-[40px] px-3.5 rounded-xl border border-border-default text-[13px] font-normal text-text-secondary outline-none focus:border-primary cursor-pointer"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[13px] font-normal text-text-primary">Start Time</label>
                          <input
                            type="text"
                            value={eventStartTime}
                            onChange={(e) => setEventStartTime(e.target.value)}
                            placeholder="e.g. 10:00 AM"
                            className="h-[40px] px-3.5 rounded-xl border border-border-default text-[13px] font-normal text-text-secondary outline-none focus:border-primary"
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[13px] font-normal text-text-primary">End Time</label>
                          <input
                            type="text"
                            value={eventEndTime}
                            onChange={(e) => setEventEndTime(e.target.value)}
                            placeholder="e.g. 06:00 PM"
                            className="h-[40px] px-3.5 rounded-xl border border-border-default text-[13px] font-normal text-text-secondary outline-none focus:border-primary"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Event Title & Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[13px] font-normal text-text-primary">
                        Event Title <span className="text-error">*</span>
                      </label>
                      <input
                        type="text"
                        value={eventTitle}
                        onChange={(e) => setEventTitle(e.target.value)}
                        placeholder="e.g. Test Ride Camp"
                        className="h-[40px] px-4 rounded-xl border border-border-default text-[13px] font-normal text-text-secondary outline-none focus:border-primary"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[13px] font-normal text-text-primary">Add Button (CTA)</label>
                      <select
                        value={eventCta}
                        onChange={(e) => setEventCta(e.target.value)}
                        className="w-full h-[40px] px-4 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-secondary outline-none focus:border-primary cursor-pointer"
                      >
                        <option value="NONE">NONE</option>
                        <option value="BOOK">BOOK</option>
                        <option value="ORDER">ORDER</option>
                        <option value="BUY">BUY</option>
                        <option value="LEARN_MORE">LEARN MORE</option>
                        <option value="SIGN_UP">SIGN UP</option>
                        <option value="CALL">CALL</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[13px] font-normal text-text-primary">Add more details (Optional)</label>
                    <textarea
                      value={eventDetails}
                      onChange={(e) => setEventDetails(e.target.value)}
                      rows={3}
                      placeholder="Write event description..."
                      className="w-full p-3.5 rounded-xl border border-border-default text-[13px] font-normal text-text-secondary outline-none focus:border-primary resize-none"
                    />
                  </div>

                  {/* Footer Buttons (SCHEDULE POST & POST) */}
                  <div className="flex items-center justify-end gap-3 pt-4 border-t border-border-default">
                    <button
                      type="button"
                      onClick={() => showToast('Opening Event Scheduler calendar...')}
                      className="px-5 py-2.5 rounded-xl border border-border-default bg-bg-surface text-text-secondary text-[13px] font-normal hover:bg-bg-surface-secondary transition-all cursor-pointer"
                    >
                      SCHEDULE POST
                    </button>
                    <button
                      type="button"
                      onClick={() => showToast('Event published successfully!')}
                      className="px-6 py-2.5 rounded-xl bg-primary text-white text-[13px] font-normal hover:brightness-110 active:scale-95 transition-all shadow-sm cursor-pointer"
                    >
                      POST
                    </button>
                  </div>

                </div>

                {/* Right Column: Live Event Preview Panel */}
                <div className="lg:col-span-7 lg:sticky lg:top-6 bg-bg-surface border border-border-default/80 rounded-xl p-6 shadow-xs flex flex-col gap-5 min-h-[560px]">
                  <h3 className="text-[16px] font-bold text-text-primary border-b border-border-default pb-3">Preview</h3>
                  
                  {/* Google Business Event Preview Card */}
                  <div className="border border-border-default rounded-xl overflow-hidden bg-bg-surface shadow-xs flex flex-col">
                    <div className="p-4 flex items-center gap-3 bg-bg-page/60 border-b border-border-default">
                      <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-normal text-[14px] shrink-0">
                        G
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-[14px] font-normal text-text-primary truncate">
                          {postTargetStore === 'Select Business Name' ? 'Sai Service Bajaj' : postTargetStore}
                        </span>
                        <span className="text-[11px] font-normal text-text-tertiary">Google Business Event &middot; Just now</span>
                      </div>
                    </div>

                    {postImage ? (
                      <div className="w-full h-72 bg-bg-surface-secondary overflow-hidden">
                        <img src={postImage} alt="Event Preview" className="w-full h-full object-cover" />
                      </div>
                    ) : (
                      <div className="w-full h-64 bg-bg-page flex items-center justify-center text-text-tertiary font-normal text-[13px]">
                        No Event Media Selected
                      </div>
                    )}

                    <div className="p-4 flex flex-col gap-2.5">
                      <div className="inline-flex items-center gap-1.5 self-start px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-[11px] font-normal uppercase">
                        <span>Event</span>
                      </div>

                      <h4 className="text-[14.5px] font-bold text-text-primary leading-snug">
                        {eventTitle || 'Your Event Title Preview'}
                      </h4>

                      {(eventStartDate || eventEndDate || eventStartTime || eventEndTime) && (
                        <div className="text-[11px] font-normal text-indigo-800 bg-indigo-50/70 px-2.5 py-1.5 rounded-xl border border-indigo-100 flex flex-col gap-0.5">
                          <span>📅 {eventStartDate || 'Start'} &ndash; {eventEndDate || 'End'}</span>
                          {(eventStartTime || eventEndTime) && (
                            <span className="text-[10px] font-normal text-indigo-600">⏰ {eventStartTime} - {eventEndTime}</span>
                          )}
                        </div>
                      )}

                      <p className="text-[12px] font-normal text-text-secondary leading-relaxed whitespace-pre-wrap mt-0.5">
                        {eventDetails || 'Event details preview will appear here...'}
                      </p>

                      {eventCta !== 'NONE' && (
                        <button
                          type="button"
                          className="w-full mt-2 py-2 rounded-xl bg-primary text-white text-[12px] font-normal shadow-2xs hover:brightness-110 transition-all cursor-pointer"
                        >
                          {eventCta.replace('_', ' ')}
                        </button>
                      )}
                    </div>
                  </div>
                </div>

              </div>
            )}

          </div>
        ) : activeTab === 'geobiz-audit' ? (
          /* SUB-VIEW: AUDIT REPORT MATCHING PRODUCT DESIGN SCREENSHOTS 100% */
          <div className="flex flex-col gap-5 animate-fade-in">
            
            {/* 1. CLEAN PAGE HEADER WITH SEGMENTED VIEW SWITCHER */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#1867FF] to-indigo-500 flex items-center justify-center text-white shadow-md shadow-blue-500/15 shrink-0">
                  <FileCheck size={20} />
                </div>
                <div>
                  <h1 className="text-[16px] font-bold text-text-primary leading-tight tracking-tight">Audit Report</h1>
                  <p className="text-[12px] text-text-tertiary font-normal mt-0.5">
                    Monitor Google Business Profile completeness scores and profile change logs across all outlets.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                {auditSubTab === 'PROFILE CRAWLER' && (
                  <button
                    type="button"
                    onClick={() => showToast('Opening Email Recipients configuration...')}
                    className="flex h-[40px] items-center gap-1.5 px-4 rounded-xl bg-primary text-white text-[12px] font-normal shadow-2xs hover:bg-primary-dark active:scale-95 transition-all cursor-pointer"
                  >
                    <span>⚙</span>
                    <span>Email Recipients</span>
                  </button>
                )}

                {/* Segmented Sub-Tab Switcher */}
                <div className="flex items-center bg-bg-surface-secondary/90 border border-border-default/80 p-1 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setAuditSubTab('SCORES')}
                    className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-[12px] font-normal tracking-wide transition-all cursor-pointer ${
                      auditSubTab === 'SCORES'
                        ? 'bg-bg-surface text-primary shadow-2xs'
                        : 'text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    <span>Scores</span>
                    <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-normal ${
                      auditSubTab === 'SCORES' ? 'bg-primary-container text-primary' : 'bg-border-default/70 text-text-secondary'
                    }`}>
                      {tableAuditStores.length}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuditSubTab('PROFILE CRAWLER')}
                    className={`px-4 py-1.5 rounded-lg text-[12px] font-normal tracking-wide transition-all cursor-pointer ${
                      auditSubTab === 'PROFILE CRAWLER'
                        ? 'bg-bg-surface text-primary shadow-2xs'
                        : 'text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    Profile Crawler
                  </button>
                </div>
              </div>
            </div>

            {/* 2. TOP LOCATION FILTERS BAR */}
            <GeoBizFilterBar
              filters={filters}
              setFilters={setFilters}
              filterOptions={filterOptions}
              filterLabels={filterLabels}
              openDropdown={openDropdown}
              setOpenDropdown={setOpenDropdown}
              onClearFilters={handleClearFilters}
            />

            {/* 3A. SCORES SUB-TAB: CONTENT DASHBOARD + UNIFIED TABLE CARD */}
            {auditSubTab === 'SCORES' && (
              <div className="flex flex-col gap-5 animate-fade-in">

                {/* Content Dashboard Summary (Product-Matched Multi-Select Insights Grid) */}
                <div className="flex flex-col gap-3.5 select-none">
                  {/* Section Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <h2 className="text-[16px] font-bold text-text-primary tracking-tight">Content Dashboard</h2>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-normal bg-bg-surface-secondary text-text-secondary border border-border-default/80">
                        {filteredAuditStores.length} {filteredAuditStores.length === 1 ? 'Listing' : 'Listings'}
                      </span>
                      {activeAuditMetrics.length > 0 && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-normal bg-primary-container text-primary border border-primary/80">
                          {activeAuditMetrics.length} Selected
                        </span>
                      )}
                    </div>

                    {activeAuditMetrics.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setSelectedAuditMetrics([])}
                        className="text-[12px] font-normal text-on-error-container hover:underline cursor-pointer"
                      >
                        Clear Filter (Show All)
                      </button>
                    )}
                  </div>

                  {/* Unified 5-Col Parallel Metric Card Grid matching GeoBiz Insights */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
                    {auditDashboardCards.map(card => {
                      const missingCount = filteredAuditStores.filter(card.isMissing).length;
                      const isSelected = selectedAuditMetrics.includes(card.key);
                      const IconComp = card.icon;
                      return (
                        <button
                          key={card.key}
                          type="button"
                          onClick={() => toggleAuditMetric(card.key)}
                          aria-pressed={isSelected}
                          className={`group relative text-left bg-bg-surface rounded-[20px] p-3.5 px-4 border transition-all duration-200 cursor-pointer flex items-center gap-3 ${
                            isSelected
                              ? 'border-primary ring-2 ring-primary/20 shadow-md -translate-y-0.5 bg-primary-container/20'
                              : 'border-border-default/90 shadow-2xs hover:border-border-emphasis hover:shadow-xs'
                          }`}
                        >
                          {/* Icon Badge */}
                          <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${card.iconColor}`}>
                            <IconComp size={17} strokeWidth={2.4} />
                          </div>

                          {/* Parallel Label + Value Stack */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-1.5">
                              <span className="text-[12px] font-normal text-text-secondaryr leading-tight whitespace-nowrap">
                                {card.label}
                              </span>
                              {isSelected ? (
                                <span className="w-4 h-4 rounded-full bg-primary text-white flex items-center justify-center shadow-xs shrink-0">
                                  <Check size={9.5} strokeWidth={3} />
                                </span>
                              ) : (
                                <span className="w-4 h-4 rounded-full border-2 border-border-default group-hover:border-border-emphasis transition-colors shrink-0" />
                              )}
                            </div>

                            <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                              <span className={`text-[20px] font-normal tracking-tight tabular-nums leading-none ${
                                missingCount > 0 ? 'text-text-primary' : 'text-success-dark'
                              }`}>
                                {missingCount}
                              </span>
                              <span className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[10px] font-normal border leading-none whitespace-nowrap ${
                                missingCount > 0
                                  ? 'bg-error-container text-on-error-container border-error/70'
                                  : 'bg-success-container text-on-success-container border-success/70'
                              }`}>
                                {missingCount === 0 && <Check size={9} strokeWidth={3} />}
                                {missingCount > 0 ? card.issueBadge : card.okBadge}
                              </span>
                              {card.avgLabel && (
                                <span className="text-[10px] font-normal text-text-tertiary whitespace-nowrap">
                                  {card.avgLabel.replace('.', '.').toLowerCase()}
                                </span>
                              )}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Unified Scores Table Card */}
                <div className="bg-bg-surface border border-border-default/90 rounded-[20px] overflow-hidden shadow-2xs">
                {/* Integrated Search & Download Toolbar */}
                <div className="px-5 py-3.5 border-b border-border-default flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3 flex-1 min-w-[240px]">
                    <div className="relative w-full max-w-xs min-w-[220px]">
                      <Search className="w-3.5 h-3.5 text-text-tertiary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        placeholder="Search outlet name, code, city..."
                        value={scoresSearch}
                        onChange={(e) => setScoresSearch(e.target.value)}
                        className="w-full h-[38px] pl-9 pr-8 rounded-xl border border-border-default bg-bg-page/70 focus:bg-bg-surface text-[12px] font-normal text-text-secondary outline-none focus:border-primary transition-colors"
                      />
                      {scoresSearch && (
                        <button
                          type="button"
                          onClick={() => setScoresSearch('')}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-tertiary hover:text-text-secondary cursor-pointer"
                        >
                          <X size={13} />
                        </button>
                      )}
                    </div>

                    <div className="hidden sm:flex flex-wrap items-center gap-2 text-[12px] font-normal text-text-secondary">
                      <span className="px-2.5 py-1 rounded-lg bg-bg-page border border-border-default/70 text-text-secondary font-normal">
                        {tableAuditStores.length} {tableAuditStores.length === 1 ? 'Outlet' : 'Outlets'}
                      </span>
                      {activeAuditMetrics.map(m => (
                        <button
                          key={m.key}
                          type="button"
                          onClick={() => toggleAuditMetric(m.key)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-primary-container border border-primary/25 text-primary font-normal hover:bg-primary-container/80 transition-colors cursor-pointer"
                        >
                          <span>{m.filterLabel}</span>
                          <X size={12} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleDownloadScoresCSV}
                    className="w-[38px] h-[38px] rounded-xl border border-border-default bg-bg-surface flex items-center justify-center text-text-secondary hover:bg-bg-surface-secondary hover:text-primary hover:border-primary/25 transition-colors cursor-pointer shrink-0"
                    title="Download Table (CSV)"
                    aria-label="Download Data"
                  >
                    <Download size={16} />
                  </button>
                </div>

                {/* All Outlets Audit Scores Data Table */}
                <div className="overflow-x-auto custom-scrollbar">
                  <table className="w-full text-left border-collapse min-w-[1650px]">
                      <thead>
                        <tr className="bg-bg-page border-b border-border-default text-[12.5px] font-bold text-text-secondary whitespace-nowrap">
                          <th className="py-3.5 px-3 text-center sticky left-0 z-20 bg-bg-page w-12">S.No.</th>
                          <th className="py-3.5 px-4 sticky left-12 z-20 bg-bg-page min-w-[230px] border-r border-border-default/80">Outlet Name & Code</th>
                          <th className="py-3.5 px-3 text-center">Grade</th>
                          <th className="py-3.5 px-3 text-center">Verified</th>
                          <th className="py-3.5 px-3 text-center">Logo</th>
                          <th className="py-3.5 px-3 text-center">Cover</th>
                          <th className="py-3.5 px-3 text-center">Cust. Images</th>
                          <th className="py-3.5 px-3 text-center">Name</th>
                          <th className="py-3.5 px-3 text-center">Category</th>
                          <th className="py-3.5 px-3 text-center">Address</th>
                          <th className="py-3.5 px-3 text-center">Hours</th>
                          <th className="py-3.5 px-3 text-center">Website</th>
                          <th className="py-3.5 px-3 text-center">Phone</th>
                          <th className="py-3.5 px-3 text-center">Description</th>
                          <th className="py-3.5 px-3 text-center">Rating</th>
                          <th className="py-3.5 px-3 text-center">Resp. %</th>
                          <th className="py-3.5 px-3 text-center">Rev 7d</th>
                          <th className="py-3.5 px-3 text-center">Rev 15d</th>
                          <th className="py-3.5 px-3 text-center">Rev 30d</th>
                          <th className="py-3.5 px-3 text-center">Post</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border-default text-[12px]">
                        {tableAuditStores.length > 0 ? (
                          tableAuditStores.map((store, idx) => (
                            <tr
                              key={store.code}
                              className="bg-bg-surface hover:bg-bg-surface-secondary/80 transition-colors"
                            >
                              <td className="py-3 px-3 text-center font-sans tabular-nums font-normal text-text-secondary sticky left-0 z-10 bg-bg-surface">
                                {idx + 1}
                              </td>
                              <td className="py-3 px-4 sticky left-12 z-10 border-r border-border-default bg-bg-surface">
                                <div className="flex flex-col">
                                  <span className="font-normal text-text-primary text-[13px] leading-snug">{store.name}</span>
                                  <span className="text-[11px] text-text-tertiary font-normal">
                                    Code: <span className="font-sans tabular-nums text-text-secondary">{store.code}</span> • {store.city}
                                  </span>
                                </div>
                              </td>
                              <td className="py-3 px-3 text-center whitespace-nowrap font-normal text-text-primary">
                                {store.grade} ({store.percent}%)
                              </td>
                              <td className="py-3 px-3 text-center font-normal text-text-secondary whitespace-nowrap">{store.verified}</td>
                              <td className="py-3 px-3 text-center font-normal text-text-secondary whitespace-nowrap">{store.logo}</td>
                              <td className="py-3 px-3 text-center font-normal text-text-secondary whitespace-nowrap">{store.cover}</td>
                              <td className="py-3 px-3 text-center font-normal text-text-secondary whitespace-nowrap">{store.customerImages}</td>
                              <td className="py-3 px-3 text-center font-normal text-text-secondary whitespace-nowrap">{store.nameCheck}</td>
                              <td className="py-3 px-3 text-center font-normal text-text-secondary whitespace-nowrap">{store.categoryCheck}</td>
                              <td className="py-3 px-3 text-center font-normal text-text-secondary whitespace-nowrap">{store.addressCheck}</td>
                              <td className="py-3 px-3 text-center font-normal text-text-secondary whitespace-nowrap">{store.hours}</td>
                              <td className="py-3 px-3 text-center font-normal text-text-secondary whitespace-nowrap">{store.website}</td>
                              <td className="py-3 px-3 text-center font-normal text-text-secondary whitespace-nowrap">{store.phone}</td>
                              <td className="py-3 px-3 text-center font-normal text-text-secondary whitespace-nowrap">{store.description}</td>
                              <td className="py-3 px-3 text-center font-normal text-text-secondary whitespace-nowrap tabular-nums">{store.rating}</td>
                              <td className="py-3 px-3 text-center font-normal text-text-secondary whitespace-nowrap tabular-nums">{store.resp}</td>
                              <td className="py-3 px-3 text-center font-normal text-text-secondary whitespace-nowrap tabular-nums">{store.rev7}</td>
                              <td className="py-3 px-3 text-center font-normal text-text-secondary whitespace-nowrap tabular-nums">{store.rev15}</td>
                              <td className="py-3 px-3 text-center font-normal text-text-secondary whitespace-nowrap tabular-nums">{store.rev30}</td>
                              <td className="py-3 px-3 text-center font-normal text-text-secondary whitespace-nowrap">{store.post}</td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan={20} className="py-10 text-center text-text-tertiary text-[13px] font-normal">
                              No outlets match your current filters or search.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* 3B. PROFILE CRAWLER SUB-TAB VIEW */}
            {auditSubTab === 'PROFILE CRAWLER' && (
              <div className="flex flex-col gap-5 animate-fade-in">

                {/* 4 Metric Summary Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'Name Changes', val: 165, icon: '✨', bg: 'bg-pink-50 text-pink-500' },
                    { label: 'Address Changes', val: 618, icon: '📍', bg: 'bg-success-container text-success-dark' },
                    { label: 'Website Changes', val: 63, icon: '🌐', bg: 'bg-primary-container text-primary' },
                    { label: 'Phone Changes', val: 117, icon: '📞', bg: 'bg-sky-50 text-sky-600' }
                  ].map((card, idx) => (
                    <div key={idx} className="bg-bg-surface border border-border-default/90 rounded-[20px] p-5 shadow-2xs flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-[16px] shrink-0 ${card.bg}`}>
                        {card.icon}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[13px] font-normal text-text-secondary">{card.label}</span>
                        <span className="text-[20px] font-normal text-text-primary tracking-tight">{card.val}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Unified Crawler Table Card */}
                <div className="bg-bg-surface border border-border-default/90 rounded-[20px] overflow-hidden shadow-2xs">
                  {/* Integrated Search & Toggle Toolbar */}
                  <div className="px-5 py-3.5 border-b border-border-default flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="relative w-full sm:w-72">
                      <Search className="w-3.5 h-3.5 text-text-tertiary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        placeholder="Search crawler records..."
                        value={crawlerSearch}
                        onChange={(e) => setCrawlerSearch(e.target.value)}
                        className="w-full h-[38px] pl-9 pr-4 rounded-xl border border-border-default bg-bg-page/70 focus:bg-bg-surface text-[12px] font-normal text-text-secondary outline-none focus:border-primary transition-colors"
                      />
                    </div>

                    <div className="flex items-center gap-4 self-end sm:self-auto">
                      <div className="flex items-center gap-2.5">
                        <span className="text-[12px] font-normal text-text-secondary">Hide All Matched Records</span>
                        <button
                          type="button"
                          onClick={() => setHideMatchedRecords(!hideMatchedRecords)}
                          className={`w-10 h-5 rounded-full p-0.5 transition-colors cursor-pointer ${
                            hideMatchedRecords ? 'bg-primary' : 'bg-border-emphasis'
                          }`}
                        >
                          <div className={`w-4 h-4 rounded-full bg-bg-surface shadow-2xs transition-transform ${
                            hideMatchedRecords ? 'translate-x-5' : 'translate-x-0'
                          }`} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => showToast('Exporting crawler report dataset...')}
                        className="w-[38px] h-[38px] rounded-xl border border-border-default bg-bg-surface flex items-center justify-center text-text-secondary hover:bg-bg-surface-secondary hover:text-primary hover:border-primary/25 transition-colors cursor-pointer"
                        title="Download Data"
                      >
                        <Download size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Data Table */}
                  <div className="overflow-x-auto custom-scrollbar">
                    <table className="w-full text-left border-collapse min-w-[1100px]">
                      <thead>
                        <tr className="bg-bg-page border-b border-border-default text-[12.5px] font-bold text-text-primary">
                          <th className="p-3.5">Master Store Code</th>
                          <th className="p-3.5">Master Name</th>
                          <th className="p-3.5">Crawled Name</th>
                          <th className="p-3.5">Master Address</th>
                          <th className="p-3.5">Crawled Address</th>
                          <th className="p-3.5">Master Phone</th>
                          <th className="p-3.5">Crawled Phone</th>
                          <th className="p-3.5">Master URL</th>
                          <th className="p-3.5">Crawled URL</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border-default text-[12px] font-normal text-text-secondary">
                        {mockCrawlerRows
                          .filter(r => {
                            // Apply active quick filters
                            const matchingStore = auditStoresList.find(s => s.code === r.code);
                            if (matchingStore) {
                              if (filters.zone && filters.zone.length > 0 && !filters.zone.map(z => z.toUpperCase()).includes(matchingStore.zone.toUpperCase())) return false;
                              if (filters.region && filters.region.length > 0 && !filters.region.map(r => r.toUpperCase()).includes(matchingStore.region.toUpperCase())) return false;
                              if (filters.city && filters.city.length > 0 && !filters.city.map(c => c.toUpperCase()).includes(matchingStore.city.toUpperCase())) return false;
                              if (filters.parentDealer && filters.parentDealer.length > 0 && !filters.parentDealer.map(d => d.toLowerCase()).some(d => matchingStore.parentDealer.toLowerCase().includes(d))) return false;
                              if (filters.outlet && filters.outlet.length > 0 && !filters.outlet.map(o => o.toUpperCase()).includes(matchingStore.outlet.toUpperCase())) return false;
                            }
                            return true;
                          })
                          .filter(r => !hideMatchedRecords || !r.matched)
                          .filter(r => crawlerSearch === '' || r.masterName.toLowerCase().includes(crawlerSearch.toLowerCase()) || r.code.includes(crawlerSearch))
                          .map((row, idx) => (
                            <tr key={idx} className="hover:bg-bg-surface-secondary/70 transition-colors">
                              <td className="p-3.5 font-normal text-text-primary">{row.code}</td>
                              <td className="p-3.5 font-normal text-text-primary">{row.masterName}</td>
                              <td className="p-3.5 font-normal text-text-primary">{row.crawledName}</td>
                              <td className="p-3.5 text-text-secondary max-w-xs">{row.masterAddress}</td>
                              <td className="p-3.5 font-normal text-text-primary max-w-xs">{row.crawledAddress}</td>
                              <td className="p-3.5 text-text-secondary">{row.masterPhone}</td>
                              <td className="p-3.5">
                                {row.crawledPhone === 'Matched' ? (
                                  <span className="px-2.5 py-0.5 rounded-full bg-[#E8F5E9] text-[#2E7D32] text-[11px] font-normal">
                                    Matched
                                  </span>
                                ) : (
                                  <span className="font-normal text-text-primary">{row.crawledPhone}</span>
                                )}
                              </td>
                              <td className="p-3.5 text-text-secondary">{row.masterUrl}</td>
                              <td className="p-3.5">
                                {row.crawledUrl === 'Matched' ? (
                                  <span className="px-2.5 py-0.5 rounded-full bg-[#E8F5E9] text-[#2E7D32] text-[11px] font-normal">
                                    Matched
                                  </span>
                                ) : (
                                  <span className="font-normal text-text-primary">{row.crawledUrl}</span>
                                )}
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            )}

          </div>
        ) : activeTab === 'geobiz-keywords' || activeTab === 'geobiz-keyword-tracker' || isKeywordTrackerView ? (
          /* SUB-VIEW: KEYWORD TRACKER & HYPERLOCAL RANKING SECTION */
          <div className="flex flex-col gap-4 animate-fade-in -m-6 p-6 min-h-[calc(100vh-80px)] bg-[#f8f9fa]">
            {isKeywordTrackerView && (
              <div className="flex items-center gap-2 mb-1">
                <button
                  type="button"
                  onClick={() => setIsKeywordTrackerView(false)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border-emphasis bg-bg-surface text-text-secondary hover:bg-bg-surface-secondary text-[12px] font-normal shadow-2xs transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to GeoBiz Insights</span>
                </button>
              </div>
            )}
            <GeoBizKeywordTracker />
          </div>
        ) : (
          /* DEFAULT: INSIGHTS DASHBOARD VIEW WITH QUICK FILTERS BAR */
          <>
            {/* HEADER BAR */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary-container text-primary flex items-center justify-center shrink-0">
                  <MapPin size={20} strokeWidth={2} />
                </div>
                <div>
                  <h1 className="text-[16px] font-bold text-text-primary leading-tight tracking-tight">GeoBiz Insights</h1>
                  <p className="text-[12px] text-text-tertiary font-normal mt-0.5">Google Business Profile metrics and GMB location analytics.</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Product Standard Date Range Filter */}
                <ProductDateRangePicker 
                  value={dateRange} 
                  onChange={setDateRange} 
                  onApplyToast={showToast} 
                />

                {/* Create Report Button */}
                <button
                  type="button"
                  onClick={() => setIsCreateReportView(true)}
                  className="inline-flex h-[40px] items-center gap-2 rounded-full border border-border-default bg-bg-surface px-4.5 text-[13px] font-normal text-text-primary hover:border-primary hover:text-primary transition-all cursor-pointer shadow-2xs focus:outline-none"
                >
                  <BarChart2 className="w-4 h-4 text-primary shrink-0" />
                  <span>Create Report</span>
                </button>
              </div>
            </div>

            {/* ⚡ QUICK FILTERS BAR */}
            <GeoBizFilterBar
              filters={filters}
              setFilters={setFilters}
              filterOptions={filterOptions}
              filterLabels={filterLabels}
              openDropdown={openDropdown}
              setOpenDropdown={setOpenDropdown}
              onClearFilters={handleClearFilters}
            />

            {/* 3. INSIGHTS 8-METRIC CARDS GRID (MULTI-SELECT) */}
            <div className="mb-8">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h2 className="text-[16px] font-bold text-text-primary tracking-tight">Insights</h2>
                {selectedMetrics.length > 0 && (
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedMetrics([])}
                      className="text-[12px] font-normal text-on-error-container hover:underline cursor-pointer"
                    >
                      Clear Selection (Show All)
                    </button>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {metrics.map((m) => {
                  const isSelected = selectedMetrics.includes(m.id);
                  const IconComp = m.icon;

                  return (
                    <div
                      key={m.id}
                      onClick={() => {
                        setSelectedMetrics(prev => {
                          if (prev.includes(m.id)) {
                            return prev.filter(id => id !== m.id);
                          } else {
                            return [...prev, m.id];
                          }
                        });
                      }}
                      className={`relative bg-bg-surface rounded-2xl px-4 py-3.5 border transition-all duration-200 cursor-pointer flex items-center justify-between gap-3 select-none group ${
                        isSelected 
                          ? 'border-primary ring-2 ring-primary/20 shadow-md bg-primary-container/20' 
                          : 'border-border-default shadow-2xs hover:shadow-md hover:border-primary/30'
                      }`}
                    >
                      <div className="min-w-0 flex flex-col gap-1.5">
                        <span className="text-[12px] font-normal text-text-secondary leading-tight truncate">{m.label}</span>
                        <h3 className="text-[20px] leading-none font-normal text-text-primary tracking-[-0.02em] tabular-nums">{m.value}</h3>
                      </div>
                      <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary-container text-primary shrink-0 group-hover:scale-105 transition-transform">
                        <IconComp size={18} strokeWidth={2} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 4. MIDDLE SECTION: BREAKDOWN DONUT + GRAPHICAL ANALYSIS LINE CHART */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
              
              {/* Platform and Device Breakdown Horizontal Bar Chart Card */}
              {(() => {
                const breakdownItems = [
                  {
                    id: 'search-mobile',
                    label: 'Google Search',
                    device: 'Mobile',
                    views: '2,080,429',
                    pct: 49,
                    barGradient: 'from-rose-500 to-red-500',
                    iconBg: 'bg-error-container text-on-error-container border-error-container',
                    pillClass: 'bg-error-container text-on-error-container border-error/80',
                    channelIcon: Search
                  },
                  {
                    id: 'maps-mobile',
                    label: 'Google Maps',
                    device: 'Mobile',
                    views: '1,927,513',
                    pct: 45,
                    barGradient: 'from-blue-500 to-indigo-600',
                    iconBg: 'bg-primary-container text-primary border-primary-container',
                    pillClass: 'bg-primary-container text-primary border-primary/80',
                    channelIcon: MapPin
                  },
                  {
                    id: 'search-desktop',
                    label: 'Google Search',
                    device: 'Desktop',
                    views: '169,301',
                    pct: 4,
                    barGradient: 'from-amber-400 to-orange-500',
                    iconBg: 'bg-warning-container text-on-warning-container border-warning-container',
                    pillClass: 'bg-warning-container text-on-warning-container border-warning/80',
                    channelIcon: Search
                  },
                  {
                    id: 'maps-desktop',
                    label: 'Google Maps',
                    device: 'Desktop',
                    views: '64,636',
                    pct: 2,
                    barGradient: 'from-emerald-400 to-teal-500',
                    iconBg: 'bg-success-container text-success-dark border-success-container',
                    pillClass: 'bg-success-container text-on-success-container border-success/80',
                    channelIcon: MapPin
                  }
                ];

                return (
                  <div className="lg:col-span-5 bg-bg-surface border border-border-default/80 rounded-xl p-6 shadow-[0_4px_24px_-6px_rgba(0,0,0,0.03)] flex flex-col justify-between gap-5">
                    {/* Card Header + Total Views Hero Stat */}
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-[16px] font-bold text-text-primary tracking-tight">
                          Platform and device breakdown
                        </h3>
                        <p className="text-[12px] text-text-tertiary font-normal mt-1">
                          Platform and devices that people used to find your profile
                        </p>
                      </div>
                      <div className="shrink-0 bg-bg-page border border-border-default/80 rounded-xl px-3.5 py-2 text-right">
                        <span className="block text-[20px] font-normal text-text-primary leading-none tracking-tight tabular-nums">
                          4.24M
                        </span>
                        <span className="block text-[12px] font-normal text-text-secondaryr mt-1">
                          Total Views
                        </span>
                      </div>
                    </div>

                    {/* Stacked Proportional Overview Bar + Mobile vs Desktop Split */}
                    <div className="bg-bg-page/80 border border-border-default/70 rounded-xl p-3.5 space-y-2.5">
                      <div className="flex items-center justify-between text-[11px] font-normal">
                        <span className="inline-flex items-center gap-1.5 text-text-secondary">
                          <Smartphone className="w-3.5 h-3.5 text-primary" />
                          Mobile Share <strong className="text-text-primary font-normal tabular-nums">94%</strong>
                          <span className="text-text-tertiary font-normal">(4.01M)</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-text-secondary">
                          <Laptop className="w-3.5 h-3.5 text-on-warning-container" />
                          Desktop <strong className="text-text-primary font-normal tabular-nums">6%</strong>
                          <span className="text-text-tertiary font-normal">(234K)</span>
                        </span>
                      </div>

                      <div className="flex h-3.5 w-full rounded-full overflow-hidden gap-1 bg-bg-surface p-0.5 border border-border-default/80">
                        {breakdownItems.map(item => {
                          const isDimmed = hoveredDeviceSegment !== null && hoveredDeviceSegment !== item.id;
                          return (
                            <div
                              key={item.id}
                              onMouseEnter={() => setHoveredDeviceSegment(item.id)}
                              onMouseLeave={() => setHoveredDeviceSegment(null)}
                              style={{ width: `${item.pct}%` }}
                              title={`${item.label} (${item.device}): ${item.views} (${item.pct}%)`}
                              className={`h-full rounded-full bg-gradient-to-r ${item.barGradient} transition-all duration-200 cursor-pointer ${
                                isDimmed ? 'opacity-30' : 'opacity-100 hover:brightness-110'
                              }`}
                            />
                          );
                        })}
                      </div>
                    </div>

                    {/* Horizontal Ranked Bar Chart Rows */}
                    <div className="flex flex-col gap-2.5">
                      {breakdownItems.map(item => {
                        const ChannelIcon = item.channelIcon;
                        const isHovered = hoveredDeviceSegment === item.id;
                        const isDimmed = hoveredDeviceSegment !== null && !isHovered;

                        return (
                          <div
                            key={item.id}
                            onMouseEnter={() => setHoveredDeviceSegment(item.id)}
                            onMouseLeave={() => setHoveredDeviceSegment(null)}
                            className={`rounded-xl border p-3 transition-all duration-200 cursor-pointer ${
                              isHovered
                                ? 'bg-bg-page/95 border-border-emphasis shadow-xs -translate-y-0.5'
                                : 'bg-bg-surface border-border-default hover:border-border-default'
                            } ${isDimmed ? 'opacity-55' : 'opacity-100'}`}
                          >
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <div className={`w-7 h-7 rounded-xl border flex items-center justify-center shrink-0 ${item.iconBg}`}>
                                  <ChannelIcon size={14} strokeWidth={2.3} />
                                </div>
                                <div className="flex items-center gap-1.5 min-w-0">
                                  <span className="text-[13px] font-normal text-text-primary truncate">
                                    {item.label}
                                  </span>
                                  <span className="px-1.5 py-0.5 rounded-md bg-bg-surface-secondary text-text-secondary text-[10px] font-normal shrink-0">
                                    {item.device}
                                  </span>
                                </div>
                              </div>

                              <div className="flex items-center gap-2 shrink-0">
                                <span className="text-[13px] font-normal text-text-primary tabular-nums">
                                  {item.views}
                                </span>
                                <span className={`px-2 py-0.5 rounded-full border text-[11px] font-normal tabular-nums ${item.pillClass}`}>
                                  {item.pct}%
                                </span>
                              </div>
                            </div>

                            <div className="w-full h-2 rounded-full bg-bg-surface-secondary overflow-hidden">
                              <div
                                style={{ width: `${item.pct}%` }}
                                className={`h-full min-w-[10px] rounded-full bg-gradient-to-r ${item.barGradient} transition-all duration-500`}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}

              {/* Graphical Analysis Line Chart Card */}
              {(() => {
                const metricColors: Record<string, string> = {
                  search: '#3B82F6',
                  websiteClicks: '#10B981',
                  reviews: '#F59E0B',
                  ratings: '#8B5CF6',
                  call: '#EC4899',
                  directions: '#06B6D4',
                  postCount: '#6366F1',
                  gmbCount: '#14B8A6',
                };

                const bucketSpecs =
                  chartGranularity === 'Weekly'
                    ? [
                        { label: 'May 21–27', start: 0, end: 3 },
                        { label: 'Jun 1–11', start: 3, end: 6 },
                        { label: 'Jun 16–26', start: 6, end: 9 },
                        { label: 'Jul 1–6', start: 9, end: 12 },
                        { label: 'Jul 8–11', start: 12, end: 15 },
                        { label: 'Jul 13–15', start: 15, end: 18 },
                      ]
                    : chartGranularity === 'Monthly'
                    ? [
                        { label: 'May 2026', start: 0, end: 3 },
                        { label: 'Jun 2026', start: 3, end: 9 },
                        { label: 'Jul 2026', start: 9, end: 18 },
                      ]
                    : chartDates.map((d, i) => ({ label: d, start: i, end: i + 1 }));

                const displayedDates = bucketSpecs.map((b) => b.label);

                const transformedMetrics = activeMetrics.map((mObj) => {
                  const isAvg = mObj.id === 'ratings' || mObj.id === 'gmbCount';
                  const series = bucketSpecs.map((b) => {
                    const slice = mObj.chartData.slice(b.start, b.end);
                    if (slice.length === 0) return 0;
                    if (isAvg) {
                      const avg = slice.reduce((acc, v) => acc + v, 0) / slice.length;
                      return mObj.id === 'ratings' ? Number(avg.toFixed(2)) : Math.round(avg);
                    }
                    return slice.reduce((acc, v) => acc + v, 0);
                  });
                  return {
                    ...mObj,
                    strokeColor: metricColors[mObj.id] || '#3B82F6',
                    series,
                  };
                });

                const maxPerMetric = transformedMetrics.map((m) =>
                  Math.max(...m.series, 0)
                );
                const rawMax = Math.max(...maxPerMetric, 1);
                const positiveMinMax = Math.min(
                  ...maxPerMetric.filter((v) => v > 0),
                  rawMax
                );
                const useNormalized =
                  transformedMetrics.length > 1 &&
                  rawMax / Math.max(positiveMinMax, 1) > 4;

                const getNiceMax = (val: number) => {
                  if (val <= 5) return 5;
                  if (val <= 10) return 10;
                  const exp = Math.pow(10, Math.floor(Math.log10(val)));
                  const frac = val / exp;
                  const niceFrac =
                    frac <= 1.2
                      ? 1.2
                      : frac <= 1.5
                      ? 1.5
                      : frac <= 2
                      ? 2
                      : frac <= 2.5
                      ? 2.5
                      : frac <= 3
                      ? 3
                      : frac <= 4
                      ? 4
                      : frac <= 5
                      ? 5
                      : frac <= 6
                      ? 6
                      : frac <= 8
                      ? 8
                      : 10;
                  return Math.ceil(niceFrac * exp);
                };

                const yMax = useNormalized ? 100 : getNiceMax(rawMax);
                const formatTick = (v: number) => {
                  if (useNormalized) return `${Math.round(v)}%`;
                  if (v === 0) return '0';
                  if (yMax <= 10) return Number.isInteger(v) ? String(v) : v.toFixed(1);
                  if (v >= 1000000) return `${Number((v / 1000000).toFixed(1))}M`;
                  if (v >= 1000) return `${Number((v / 1000).toFixed(v % 1000 === 0 ? 0 : 1))}k`;
                  return Math.round(v).toLocaleString();
                };

                const svgW = 680;
                const svgH = 350;
                const padLeft = 48;
                const padRight = 664;
                const plotTop = 14;
                const plotBottom = 314;
                const plotHeight = plotBottom - plotTop;
                const startX = 64;
                const endX = 650;
                const rangeX = endX - startX;
                const pointCount = Math.max(displayedDates.length, 1);
                const getX = (idx: number) =>
                  pointCount === 1
                    ? (startX + endX) / 2
                    : startX + (idx * rangeX) / (pointCount - 1);
                const getPlotValue = (val: number, metricSeries: number[]) => {
                  if (!useNormalized) return val;
                  const mPeak = Math.max(...metricSeries, 1);
                  const mMin = Math.min(...metricSeries, mPeak);
                  if (mPeak === mMin) return 50;
                  // Scale each series within 22%–92% so all active metrics stay clearly separated above zero
                  const ratio = (val - mMin) / (mPeak - mMin);
                  return 22 + ratio * 70;
                };
                const getY = (val: number, metricSeries?: number[]) => {
                  const plotted = metricSeries ? getPlotValue(val, metricSeries) : val;
                  return plotBottom - Math.min(1, Math.max(0, plotted / yMax)) * plotHeight;
                };

                const primaryMetric = transformedMetrics[0];
                const primaryPeak = primaryMetric
                  ? Math.max(...primaryMetric.series, 0)
                  : 0;
                const primaryAvg = primaryMetric
                  ? primaryMetric.series.reduce((a, b) => a + b, 0) /
                    Math.max(primaryMetric.series.length, 1)
                  : 0;
                const primaryLatest = primaryMetric
                  ? primaryMetric.series[primaryMetric.series.length - 1] ?? 0
                  : 0;

                const handleExportChartCsv = () => {
                  const headers = ['Period', ...transformedMetrics.map((m) => m.label)];
                  const rows = displayedDates.map((d, i) => [
                    `"${d}"`,
                    ...transformedMetrics.map((m) => m.series[i] ?? 0),
                  ]);
                  const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
                  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `graphical_analysis_${chartGranularity.toLowerCase()}.csv`;
                  document.body.appendChild(a);
                  a.click();
                  document.body.removeChild(a);
                  URL.revokeObjectURL(url);
                  showToast(
                    `Exported ${chartGranularity.toLowerCase()} graphical analysis (${displayedDates.length} periods).`
                  );
                };

                const activeTooltipIdx =
                  hoveredChartIdx !== null && hoveredChartIdx < displayedDates.length
                    ? hoveredChartIdx
                    : null;

                return (
                  <div className="lg:col-span-7 bg-bg-surface border border-border-default/80 rounded-xl p-6 shadow-[0_4px_24px_-6px_rgba(0,0,0,0.03)] flex flex-col gap-3">
                    {/* Header Row: Title + Granularity + Export */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-default pb-3.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-[16px] font-bold text-text-primary tracking-tight">
                          Graphical Analysis
                        </h3>
                        <span className="px-2 py-0.5 rounded-full bg-bg-surface-secondary text-[11px] font-normal text-text-secondary">
                          {chartGranularity} · {displayedDates.length}{' '}
                          {displayedDates.length === 1 ? 'period' : 'periods'}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <div className="relative">
                          {isGranularityMenuOpen && (
                            <div
                              className="fixed inset-0 z-30"
                              onClick={() => setIsGranularityMenuOpen(false)}
                            />
                          )}
                          <button
                            type="button"
                            aria-label="Chart granularity"
                            aria-haspopup="listbox"
                            aria-expanded={isGranularityMenuOpen}
                            onClick={() => setIsGranularityMenuOpen((prev) => !prev)}
                            className={`relative z-40 h-[34px] px-3 rounded-xl border text-[12px] font-normal inline-flex items-center gap-2 transition-all cursor-pointer ${
                              isGranularityMenuOpen
                                ? 'bg-bg-surface border-primary ring-2 ring-primary/15 text-primary'
                                : 'bg-bg-page/90 border-border-default text-text-secondary hover:bg-bg-surface hover:border-border-emphasis'
                            }`}
                          >
                            <span>{chartGranularity}</span>
                            <ChevronDown
                              size={13}
                              className={`transition-transform duration-150 ${
                                isGranularityMenuOpen
                                  ? 'rotate-180 text-primary'
                                  : 'text-text-secondary'
                              }`}
                            />
                          </button>

                          {isGranularityMenuOpen && (
                            <div
                              role="listbox"
                              aria-label="Granularity options"
                              className="absolute right-0 top-full mt-1.5 w-32 bg-bg-surface border border-border-default/90 rounded-xl shadow-xl py-1 z-40"
                            >
                              {(['Daily', 'Weekly', 'Monthly'] as const).map((g) => {
                                const isActive = chartGranularity === g;
                                return (
                                  <button
                                    key={g}
                                    type="button"
                                    role="option"
                                    aria-selected={isActive}
                                    onClick={() => {
                                      setChartGranularity(g);
                                      setHoveredChartIdx(null);
                                      setIsGranularityMenuOpen(false);
                                    }}
                                    className={`w-full px-3 py-1.5 text-left text-[12px] flex items-center justify-between transition-colors cursor-pointer ${
                                      isActive
                                        ? 'bg-primary-container text-primary font-normal'
                                        : 'text-text-secondary font-normal hover:bg-bg-surface-secondary'
                                    }`}
                                  >
                                    <span>{g}</span>
                                    {isActive && <Check size={12} className="text-primary" />}
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={handleExportChartCsv}
                          className="w-[34px] h-[34px] rounded-xl border border-border-default bg-bg-surface flex items-center justify-center text-text-secondary hover:bg-bg-surface-secondary hover:border-border-emphasis transition-colors cursor-pointer"
                          title="Download Data"
                        >
                          <Download size={14} />
                        </button>
                      </div>
                    </div>

                    {/* Chart Plot Area */}
                    <div
                      className="relative w-full flex-1 flex flex-col justify-center"
                      onMouseLeave={() => setHoveredChartIdx(null)}
                    >
                      <svg
                        viewBox={`0 0 ${svgW} ${svgH}`}
                        preserveAspectRatio="xMidYMid meet"
                        className="w-full h-full max-h-[380px]"
                      >
                        <defs>
                          {transformedMetrics.map((mObj) => (
                            <linearGradient
                              key={`grad-${mObj.id}`}
                              id={`grad-${mObj.id}`}
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="1"
                            >
                              <stop offset="0%" stopColor={mObj.strokeColor} stopOpacity="0.16" />
                              <stop offset="100%" stopColor={mObj.strokeColor} stopOpacity="0.01" />
                            </linearGradient>
                          ))}
                        </defs>

                        {/* Y-axis grid lines & labels */}
                        {[0, 1, 2, 3, 4].map((idx) => {
                          const y = plotTop + (idx * plotHeight) / 4;
                          const tickVal = yMax * (1 - idx / 4);
                          return (
                            <g key={idx}>
                              <line
                                x1={padLeft}
                                x2={padRight}
                                y1={y}
                                y2={y}
                                stroke={idx === 4 ? '#E2E8F0' : '#F1F5F9'}
                                strokeWidth="1"
                              />
                              <text
                                x={padLeft - 10}
                                y={y + 4}
                                textAnchor="end"
                                className="text-[11px] font-normal fill-slate-400"
                              >
                                {formatTick(tickVal)}
                              </text>
                            </g>
                          );
                        })}

                        {/* Vertical hover guide line */}
                        {activeTooltipIdx !== null && (
                          <line
                            x1={getX(activeTooltipIdx)}
                            x2={getX(activeTooltipIdx)}
                            y1={plotTop}
                            y2={plotBottom}
                            stroke="#CBD5E1"
                            strokeWidth="1.5"
                            strokeDasharray="4 4"
                          />
                        )}

                        {/* Subtle area fill for the top-most visible series */}
                        {transformedMetrics.length <= 2 &&
                          transformedMetrics.map((mObj) => {
                            const coords = mObj.series.map((val, idx) => ({
                              x: getX(idx),
                              y: getY(val, mObj.series),
                            }));
                            if (coords.length < 2) return null;
                            const areaPath = [
                              `M ${coords[0].x},${plotBottom}`,
                              ...coords.map((c) => `L ${c.x},${c.y}`),
                              `L ${coords[coords.length - 1].x},${plotBottom}`,
                              'Z',
                            ].join(' ');
                            return (
                              <path
                                key={`area-${mObj.id}`}
                                d={areaPath}
                                fill={`url(#grad-${mObj.id})`}
                              />
                            );
                          })}

                        {/* Metric Polylines & Data Points */}
                        {transformedMetrics.map((mObj) => {
                          const points = mObj.series
                            .map((val, idx) => `${getX(idx)},${getY(val, mObj.series)}`)
                            .join(' ');
                          return (
                            <g key={mObj.id}>
                              <polyline
                                fill="none"
                                stroke={mObj.strokeColor}
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                points={points}
                              />
                              {mObj.series.map((val, idx) => {
                                const cx = getX(idx);
                                const cy = getY(val, mObj.series);
                                const isHovered = activeTooltipIdx === idx;
                                return (
                                  <circle
                                    key={idx}
                                    cx={cx}
                                    cy={cy}
                                    r={isHovered ? 5.5 : 3.5}
                                    fill={isHovered ? mObj.strokeColor : '#FFFFFF'}
                                    stroke={mObj.strokeColor}
                                    strokeWidth="2.25"
                                  />
                                );
                              })}
                            </g>
                          );
                        })}

                        {/* X-axis period labels */}
                        {displayedDates.map((d, idx) => {
                          const showLabel =
                            chartGranularity !== 'Daily' ||
                            idx === displayedDates.length - 1 ||
                            (idx % 2 === 0 && idx < displayedDates.length - 2);
                          if (!showLabel) return null;
                          return (
                            <text
                              key={d}
                              x={getX(idx)}
                              y="336"
                              textAnchor="middle"
                              className={`text-[11px] font-normal ${
                                activeTooltipIdx === idx ? 'fill-slate-800' : 'fill-slate-400'
                              }`}
                            >
                              {d}
                            </text>
                          );
                        })}

                        {/* Interactive column hit targets for smooth multi-metric hover */}
                        {displayedDates.map((d, idx) => {
                          const colStep =
                            pointCount > 1 ? rangeX / (pointCount - 1) : rangeX;
                          const hitX = Math.max(padLeft, getX(idx) - colStep / 2);
                          const hitW =
                            pointCount === 1
                              ? rangeX
                              : Math.min(colStep, padRight - hitX);
                          return (
                            <rect
                              key={`hit-${d}`}
                              x={hitX}
                              y={plotTop}
                              width={Math.max(hitW, 20)}
                              height={plotHeight}
                              fill="transparent"
                              className="cursor-crosshair"
                              onMouseEnter={() => setHoveredChartIdx(idx)}
                            />
                          );
                        })}
                      </svg>

                      {activeTooltipIdx !== null && (
                        <div
                          className="absolute z-30 bg-slate-900/95 text-white border border-slate-700 shadow-2xl rounded-xl p-3 text-[11px] font-normal pointer-events-none min-w-[170px]"
                          style={{
                            left: `${Math.min(
                              78,
                              Math.max(18, (getX(activeTooltipIdx) / svgW) * 100)
                            )}%`,
                            top: '8px',
                            transform: 'translateX(-50%)',
                          }}
                        >
                          <div className="text-text-tertiary text-[10px] font-normal uppercase tracking-wider mb-1.5 border-b border-slate-700/80 pb-1">
                            {displayedDates[activeTooltipIdx]} ({chartGranularity})
                          </div>
                          <div className="space-y-1">
                            {transformedMetrics.slice(0, 5).map((mObj) => (
                              <div
                                key={mObj.id}
                                className="flex items-center justify-between gap-4"
                              >
                                <span className="inline-flex items-center gap-1.5 text-border-default">
                                  <span
                                    className="w-2 h-2 rounded-full"
                                    style={{ backgroundColor: mObj.strokeColor }}
                                  />
                                  <span>{mObj.label}</span>
                                </span>
                                <span className="font-normal text-white tabular-nums">
                                  {mObj.id === 'ratings'
                                    ? (mObj.series[activeTooltipIdx] ?? 0).toFixed(2)
                                    : (mObj.series[activeTooltipIdx] ?? 0).toLocaleString()}
                                </span>
                              </div>
                            ))}
                            {transformedMetrics.length > 5 && (
                              <div className="text-[10px] text-text-tertiary pt-0.5">
                                +{transformedMetrics.length - 5} more selected metrics
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Compact Bottom Summary Strip */}
                    {primaryMetric && (
                      <div className="pt-3 border-t border-border-default flex flex-wrap items-center justify-between gap-3 text-[12px]">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ backgroundColor: primaryMetric.strokeColor }}
                          />
                          <span className="font-normal text-text-secondary">
                            {primaryMetric.label} ({chartGranularity})
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-text-secondary font-normal">
                          <span>
                            Latest:{' '}
                            <strong className="text-text-primary tabular-nums">
                              {primaryMetric.id === 'ratings'
                                ? primaryLatest.toFixed(2)
                                : primaryLatest.toLocaleString()}
                            </strong>
                          </span>
                          <span>
                            Avg:{' '}
                            <strong className="text-text-primary tabular-nums">
                              {primaryMetric.id === 'ratings'
                                ? primaryAvg.toFixed(2)
                                : Math.round(primaryAvg).toLocaleString()}
                            </strong>
                          </span>
                          <span>
                            Peak:{' '}
                            <strong className="text-text-primary tabular-nums">
                              {primaryMetric.id === 'ratings'
                                ? primaryPeak.toFixed(2)
                                : primaryPeak.toLocaleString()}
                            </strong>
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>

            {/* 5. STORE / BUSINESS PERFORMANCE TABLE SECTION */}
            <div className="bg-bg-surface border border-border-default/80 rounded-xl p-6 shadow-[0_4px_24px_-6px_rgba(0,0,0,0.03)] select-none">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-default pb-4 mb-5">
                <div className="flex items-center gap-3">
                  <h3 className="text-[16px] font-bold text-text-primary tracking-tight">Location Store Directory</h3>
                  <span className="bg-bg-surface-secondary text-text-secondary px-2.5 py-0.5 rounded-full text-[11px] font-normal">
                    {sortedStores.length} Verified Stores
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
                  {(() => {
                    const tableFilterOptions = [
                      { id: 'business' as const, label: 'Business' },
                      { id: 'storeCode' as const, label: 'Store code' },
                      { id: 'verificationStatus' as const, label: 'Verification Status' },
                      { id: 'search' as const, label: 'Search' },
                      { id: 'websiteClicks' as const, label: 'Website Clicks' },
                      { id: 'reviews' as const, label: 'Reviews' },
                      { id: 'ratings' as const, label: 'Ratings' },
                      { id: 'call' as const, label: 'Call' },
                      { id: 'directions' as const, label: 'Directions' },
                    ];
                    const activeFieldMeta = tableFilterOptions.find(
                      (o) => o.id === tableFilterField
                    );

                    return (
                      <div className="relative flex-1 sm:flex-initial w-full sm:w-72 min-w-[200px]">
                        {isTableFilterOpen && (
                          <div
                            className="fixed inset-0 z-30"
                            onClick={() => setIsTableFilterOpen(false)}
                          />
                        )}
                        <div
                          className={`relative z-40 flex items-center gap-1.5 h-[36px] px-2.5 rounded-xl border bg-bg-page/50 transition-all ${
                            isTableFilterOpen
                              ? 'border-primary ring-2 ring-primary/20 bg-bg-surface'
                              : 'border-border-default hover:border-border-emphasis'
                          }`}
                        >
                          <Search className="w-4 h-4 text-text-tertiary shrink-0" />
                          {activeFieldMeta && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-primary-container border border-primary/80 text-[11px] font-normal text-primary shrink-0">
                              <span>{activeFieldMeta.label}</span>
                              <button
                                type="button"
                                aria-label="Clear filter field"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setTableFilterField('all');
                                  setTableSearch('');
                                }}
                                className="hover:text-blue-900 cursor-pointer"
                              >
                                <X size={11} />
                              </button>
                            </span>
                          )}
                          <input
                            type="text"
                            aria-label="Search and Filter"
                            placeholder={
                              activeFieldMeta
                                ? `Filter ${activeFieldMeta.label}...`
                                : 'Search and Filter'
                            }
                            value={tableSearch}
                            onFocus={() => setIsTableFilterOpen(true)}
                            onChange={(e) => setTableSearch(e.target.value)}
                            className="flex-1 min-w-0 h-full bg-transparent text-[13px] font-normal text-text-primary outline-none placeholder:text-text-tertiary"
                          />
                          {(tableSearch || tableFilterField !== 'all') && (
                            <button
                              type="button"
                              aria-label="Clear table search"
                              onClick={() => {
                                setTableSearch('');
                                setTableFilterField('all');
                              }}
                              className="p-0.5 text-text-tertiary hover:text-text-secondary cursor-pointer shrink-0"
                            >
                              <X size={13} />
                            </button>
                          )}
                          <button
                            type="button"
                            aria-label="Toggle search filter fields"
                            onClick={() => setIsTableFilterOpen((prev) => !prev)}
                            className="p-1 text-text-tertiary hover:text-text-secondary cursor-pointer shrink-0"
                          >
                            <ChevronDown
                              size={14}
                              className={`transition-transform duration-150 ${
                                isTableFilterOpen ? 'rotate-180 text-primary' : ''
                              }`}
                            />
                          </button>
                        </div>

                        {isTableFilterOpen && (
                          <div
                            role="listbox"
                            aria-label="Search filter columns"
                            className="absolute left-0 right-0 top-full mt-1.5 z-40 bg-bg-surface border border-border-default/90 rounded-xl shadow-xl py-1.5 max-h-96 overflow-y-auto"
                          >
                            {tableFilterOptions.map((opt) => {
                              const isSelected = tableFilterField === opt.id;
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  role="option"
                                  aria-selected={isSelected}
                                  onClick={() => {
                                    setTableFilterField(opt.id);
                                    if (opt.id === 'verificationStatus' && !tableSearch) {
                                      setTableSearch('Verified');
                                    }
                                    setIsTableFilterOpen(false);
                                  }}
                                  className={`w-full px-3.5 py-2 text-left text-[13px] font-normal flex items-center justify-between transition-colors cursor-pointer ${
                                    isSelected
                                      ? 'bg-primary-container text-primary font-normal'
                                      : 'text-text-primary hover:bg-bg-surface-secondary'
                                  }`}
                                >
                                  <span>{opt.label}</span>
                                  {isSelected && <Check size={14} className="text-primary" />}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  <button 
                    onClick={() => showToast('Exporting store directory CSV...')}
                    className="w-9 h-9 rounded-xl border border-border-default bg-bg-surface flex items-center justify-center text-text-secondary hover:bg-bg-surface-secondary transition-colors cursor-pointer"
                    title="Export Data"
                  >
                    <Download size={15} />
                  </button>

                  <button
                    onClick={() => { setTempVisibleColumns(visibleColumns); setColumnSearchText(''); setShowCustomizeModal(true); }}
                    className="flex h-[36px] items-center gap-1.5 rounded-xl border border-border-default bg-bg-surface px-3 text-[12px] font-normal text-text-primary hover:bg-bg-surface-secondary transition-all cursor-pointer"
                  >
                    <SlidersHorizontal size={14} />
                    <span>CUSTOMIZE</span>
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto custom-scrollbar border border-border-default/60 rounded-xl">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="bg-bg-page/80 border-b border-border-default text-[12.5px] font-bold text-text-secondary">
                      {visibleColumns.business && (
                        <th className="py-3 px-4 cursor-pointer hover:bg-bg-surface-secondary transition-colors" onClick={() => handleSort('business')}>
                          <span className="flex items-center gap-1">Business <ArrowUpDown size={12} /></span>
                        </th>
                      )}
                      {visibleColumns.storeCode && (
                        <th className="py-3 px-4 cursor-pointer hover:bg-bg-surface-secondary transition-colors" onClick={() => handleSort('storeCode')}>
                          <span className="flex items-center gap-1">Store code <ArrowUpDown size={12} /></span>
                        </th>
                      )}
                      {visibleColumns.phoneNumber && (
                        <th className="py-3 px-4 cursor-pointer hover:bg-bg-surface-secondary transition-colors whitespace-nowrap" onClick={() => handleSort('phoneNumber')}>
                          <span className="flex items-center gap-1">Phone Number <ArrowUpDown size={12} /></span>
                        </th>
                      )}
                      {visibleColumns.verificationStatus && (
                        <th className="py-3 px-4">Verification Status</th>
                      )}
                      {visibleColumns.search && (
                        <th className="py-3 px-4 cursor-pointer hover:bg-bg-surface-secondary transition-colors" onClick={() => handleSort('search')}>
                          <span className="flex items-center gap-1">Search <ArrowUpDown size={12} /></span>
                        </th>
                      )}
                      {visibleColumns.websiteClicks && (
                        <th className="py-3 px-4 cursor-pointer hover:bg-bg-surface-secondary transition-colors" onClick={() => handleSort('websiteClicks')}>
                          <span className="flex items-center gap-1">Website Clicks <ArrowUpDown size={12} /></span>
                        </th>
                      )}
                      {visibleColumns.reviews && (
                        <th className="py-3 px-4 cursor-pointer hover:bg-bg-surface-secondary transition-colors" onClick={() => handleSort('reviews')}>
                          <span className="flex items-center gap-1">Reviews <ArrowUpDown size={12} /></span>
                        </th>
                      )}
                      {visibleColumns.ratings && (
                        <th className="py-3 px-4 cursor-pointer hover:bg-bg-surface-secondary transition-colors" onClick={() => handleSort('ratings')}>
                          <span className="flex items-center gap-1">Ratings <ArrowUpDown size={12} /></span>
                        </th>
                      )}
                      {visibleColumns.call && (
                        <th className="py-3 px-4 cursor-pointer hover:bg-bg-surface-secondary transition-colors" onClick={() => handleSort('call')}>
                          <span className="flex items-center gap-1">Call <ArrowUpDown size={12} /></span>
                        </th>
                      )}
                      {visibleColumns.directions && (
                        <th className="py-3 px-4 cursor-pointer hover:bg-bg-surface-secondary transition-colors" onClick={() => handleSort('directions')}>
                          <span className="flex items-center gap-1">Directions <ArrowUpDown size={12} /></span>
                        </th>
                      )}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-default/60 text-[13px] font-normal text-text-secondary">
                    {sortedStores.map((store) => (
                      <tr key={store.id} className="hover:bg-bg-surface-secondary/50 transition-colors">
                          {visibleColumns.business && (
                            <td className="py-3.5 px-4 font-normal text-text-primary text-[13px]">{store.business}</td>
                          )}
                          {visibleColumns.storeCode && (
                            <td className="py-3.5 px-4 font-normal text-text-secondary">{store.storeCode}</td>
                          )}
                          {visibleColumns.phoneNumber && (
                            <td className="py-3.5 px-4 font-normal text-text-secondary whitespace-nowrap tabular-nums">{store.phoneNumber}</td>
                          )}
                          {visibleColumns.verificationStatus && (
                            <td className="py-3.5 px-4">
                              <span className="inline-flex items-center gap-1 text-[11px] font-normal text-on-success-container bg-success-container px-2 py-0.5 rounded-full border border-success/50">
                                <CheckCircle2 size={12} />
                                Verified
                              </span>
                            </td>
                          )}
                          {visibleColumns.search && (
                            <td className="py-3.5 px-4 font-normal text-primary">{store.search.toLocaleString()}</td>
                          )}
                          {visibleColumns.websiteClicks && (
                            <td className="py-3.5 px-4 font-normal text-text-secondary">{store.websiteClicks}</td>
                          )}
                          {visibleColumns.reviews && (
                            <td className="py-3.5 px-4 font-normal text-text-secondary">{store.reviews}</td>
                          )}
                          {visibleColumns.ratings && (
                            <td className="py-3.5 px-4 font-normal text-on-warning-container">{store.ratings.toFixed(1)}</td>
                          )}
                          {visibleColumns.call && (
                            <td className="py-3.5 px-4 font-normal text-indigo-600">{store.call.toLocaleString()}</td>
                          )}
                          {visibleColumns.directions && (
                            <td className="py-3.5 px-4 font-normal text-purple-600">{store.directions.toLocaleString()}</td>
                          )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

      </div>

      {/* REVIEW QR CODE GENERATOR MODAL */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 animate-fade-in">
          <div className="bg-bg-surface border border-border-default shadow-2xl rounded-xl w-full max-w-md overflow-hidden flex flex-col p-6 gap-5">
            <div className="flex items-center justify-between border-b border-border-default pb-3">
              <h3 className="text-[16px] font-bold text-text-primary tracking-tight">Review QR Code</h3>
              <button 
                onClick={() => setShowQrModal(false)}
                className="w-8 h-8 rounded-full hover:bg-bg-surface-secondary flex items-center justify-center text-text-secondary cursor-pointer transition-colors text-[16px] font-normal"
              >
                ✖
              </button>
            </div>

            <div className="flex flex-col items-center justify-center text-center gap-4 py-3">
              <span className="text-[13px] font-normal text-text-secondary uppercase tracking-wider">
                Scan to leave a Google Review
              </span>

              {/* Beautiful Mock SVG QR Code with Triumph center logo icon */}
              <div className="p-4 bg-bg-page border border-border-default rounded-xl relative shadow-inner">
                <svg width="180" height="180" viewBox="0 0 180 180" className="text-primary">
                  {/* Outer square borders */}
                  <rect x="10" y="10" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="6" rx="4" />
                  <rect x="20" y="20" width="20" height="20" fill="currentColor" rx="2" />
                  
                  <rect x="130" y="10" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="6" rx="4" />
                  <rect x="140" y="20" width="20" height="20" fill="currentColor" rx="2" />

                  <rect x="10" y="130" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="6" rx="4" />
                  <rect x="20" y="140" width="20" height="20" fill="currentColor" rx="2" />

                  {/* QR Dots simulation pattern */}
                  <rect x="65" y="15" width="10" height="10" fill="currentColor" rx="2" />
                  <rect x="95" y="15" width="20" height="10" fill="currentColor" rx="2" />
                  <rect x="65" y="35" width="30" height="10" fill="currentColor" rx="2" />
                  <rect x="105" y="35" width="10" height="20" fill="currentColor" rx="2" />

                  <rect x="15" y="65" width="10" height="30" fill="currentColor" rx="2" />
                  <rect x="35" y="65" width="20" height="10" fill="currentColor" rx="2" />
                  <rect x="15" y="105" width="30" height="10" fill="currentColor" rx="2" />

                  <rect x="135" y="65" width="10" height="25" fill="currentColor" rx="2" />
                  <rect x="155" y="80" width="15" height="10" fill="currentColor" rx="2" />
                  <rect x="135" y="105" width="30" height="10" fill="currentColor" rx="2" />

                  <rect x="65" y="135" width="15" height="15" fill="currentColor" rx="3" />
                  <rect x="95" y="135" width="15" height="30" fill="currentColor" rx="3" />
                  <rect x="65" y="155" width="20" height="10" fill="currentColor" rx="2" />

                  {/* Center Badge Icon */}
                  <rect x="70" y="70" width="40" height="40" fill="white" rx="8" className="shadow-md" />
                  <circle cx="90" cy="90" r="12" fill="#1867FF" />
                  <path d="M87 90l2 2 4-4" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>

              <div className="flex flex-col">
                <span className="text-[14px] font-normal text-text-primary">
                  {reviewsSearchInput || 'All GMB Locations'}
                </span>
                <span className="text-[12px] text-text-tertiary font-normal mt-0.5">
                  google.com/maps/place/triumph-imphal
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-1">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText('https://g.page/r/triumph-imphal-review');
                  showToast('Google Review shortlink copied to clipboard!');
                }}
                className="py-2.5 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-secondary hover:bg-bg-surface-secondary transition-all cursor-pointer text-center"
              >
                Copy Link
              </button>
              <button
                type="button"
                onClick={() => {
                  showToast('Downloaded High-Res Review QR Code!');
                  setShowQrModal(false);
                }}
                className="py-2.5 rounded-xl bg-primary text-white text-[13px] font-normal hover:brightness-110 transition-all cursor-pointer text-center"
              >
                Download PNG
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STREAMLINED HIGH-UX REPORT CONFIGURATION MODAL */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 animate-fade-in">
          <div className="bg-bg-surface border border-border-default shadow-2xl rounded-xl w-full max-w-xl overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Modal Header matching screenshots with close button */}
            <div className="bg-bg-surface-secondary/80 px-6 py-4 border-b border-border-default flex items-center justify-between">
              <h3 className="text-[16px] font-bold text-text-primary tracking-tight">
                {reportModalType === 'Custom' ? 'Create Custom Report' : `${reportModalType} Report`}
              </h3>
              <button 
                onClick={() => setShowReportModal(false)}
                className="w-8 h-8 rounded-full hover:bg-border-default/60 flex items-center justify-center text-text-secondary cursor-pointer transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleGenerateReportSubmit} className="p-6 flex flex-col gap-5 overflow-y-auto custom-scrollbar">
              
              {/* Field 1: Report Name */}
              <div>
                <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                  Report Name <span className="text-error">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter custom report name..."
                  value={reportFormName}
                  onChange={(e) => setReportFormName(e.target.value)}
                  className="w-full h-[40px] px-3.5 rounded-xl border border-border-emphasis bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-text-tertiary"
                />
              </div>

              {/* Field 2: Select GMBs with UX Quick Select Shortcuts */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-[13px] font-normal text-text-primary">
                    Select GMBs <span className="text-error">*</span>
                  </label>

                  {/* UX Quick Select Shortcuts */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedGmbIds(mockStores.map(s => s.id))}
                      className="text-[11px] font-normal text-primary hover:underline cursor-pointer"
                    >
                      Select All ({mockStores.length})
                    </button>
                    <span className="text-text-tertiary">•</span>
                    <button
                      type="button"
                      onClick={() => setSelectedGmbIds([])}
                      className="text-[11px] font-normal text-text-secondary hover:text-text-primary cursor-pointer"
                    >
                      Clear All
                    </button>
                  </div>
                </div>

                {/* Search & Brand Filter Bar */}
                <div className="flex items-center gap-2 mb-2.5">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-tertiary pointer-events-none" />
                    <input
                      type="text"
                      placeholder="Search store code, name, or city..."
                      value={reportModalSearch}
                      onChange={(e) => setReportModalSearch(e.target.value)}
                      className="w-full h-[34px] pl-8 pr-3 rounded-lg border border-border-default bg-bg-page text-[12px] font-normal text-text-primary outline-none focus:bg-bg-surface focus:border-primary transition-all placeholder:text-text-tertiary"
                    />
                  </div>

                  <select
                    value={selectedBrandFilter}
                    onChange={(e) => setSelectedBrandFilter(e.target.value)}
                    className="h-[34px] px-2.5 rounded-lg border border-border-default bg-bg-page text-[12px] font-normal text-text-secondary outline-none cursor-pointer"
                  >
                    <option value="All">All Brands</option>
                    <option value="bajaj">Bajaj</option>
                    <option value="triumph">Triumph</option>
                    <option value="ktm">KTM</option>
                    <option value="chetak">Chetak</option>
                  </select>
                </div>

                {/* GMB Selection Box List matching screenshot but styled beautifully */}
                <div className="border border-border-default rounded-xl max-h-36 overflow-y-auto custom-scrollbar bg-bg-page/50 divide-y divide-border-default">
                  <div className="p-3 bg-bg-surface-secondary/80 font-normal text-text-primary text-[12px] flex items-center justify-between sticky top-0 z-10">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedGmbIds.length === mockStores.length}
                        onChange={() => {
                          if (selectedGmbIds.length === mockStores.length) setSelectedGmbIds([]);
                          else setSelectedGmbIds(mockStores.map(s => s.id));
                        }}
                        className="rounded border-border-emphasis text-primary focus:ring-primary/20 cursor-pointer"
                      />
                      <span>Businesses (Select All)</span>
                    </label>
                    <span className="text-[11px] text-primary font-normal">
                      {selectedGmbIds.length} of {mockStores.length} selected
                    </span>
                  </div>

                  {mockStores
                    .filter(s => {
                      if (selectedBrandFilter !== 'All' && !s.brand.toLowerCase().includes(selectedBrandFilter.toLowerCase())) return false;
                      if (reportModalSearch.trim() !== '') {
                        const q = reportModalSearch.toLowerCase();
                        return s.business.toLowerCase().includes(q) || s.storeCode.toLowerCase().includes(q) || (s.city && s.city.toLowerCase().includes(q));
                      }
                      return true;
                    })
                    .map(store => {
                      const isChecked = selectedGmbIds.includes(store.id);
                      return (
                        <label key={store.id} className={`p-3 flex items-center justify-between hover:bg-bg-surface-secondary/80 cursor-pointer transition-colors ${isChecked ? 'bg-primary-container/40' : ''}`}>
                          <div className="flex items-center gap-3">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => {
                                setSelectedGmbIds(prev => prev.includes(store.id) ? prev.filter(i => i !== store.id) : [...prev, store.id]);
                              }}
                              className="rounded border-border-emphasis text-primary focus:ring-primary/20 cursor-pointer"
                            />
                            <span className="font-normal text-text-primary text-[13px]">{store.business}</span>
                          </div>
                          <span className="text-[11px] font-sans tabular-nums font-normal text-text-secondary bg-bg-surface px-2 py-0.5 rounded border border-border-default">
                            {store.storeCode}
                          </span>
                        </label>
                      );
                    })}
                </div>
              </div>

              {/* Field 3: Delivery & Schedule Report Options (replaces removed PDF / CSV Report buttons) */}
              <div className="space-y-4 border-t border-border-default pt-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-normal text-text-primary">Report Delivery</span>
                  <div className="inline-flex items-center rounded-xl bg-bg-page p-1 border border-border-default">
                    <button
                      type="button"
                      onClick={() => {
                        setReportDeliveryMode('schedule');
                        setOpenScheduleDropdown(null);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-[12px] font-normal transition-all cursor-pointer ${
                        reportDeliveryMode === 'schedule'
                          ? 'bg-bg-surface text-primary shadow-xs border border-border-default/80'
                          : 'text-text-secondary hover:text-text-primary'
                      }`}
                    >
                      Schedule Report
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setReportDeliveryMode('send');
                        setOpenScheduleDropdown(null);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-[12px] font-normal transition-all cursor-pointer ${
                        reportDeliveryMode === 'send'
                          ? 'bg-bg-surface text-primary shadow-xs border border-border-default/80'
                          : 'text-text-secondary hover:text-text-primary'
                      }`}
                    >
                      Send via Email
                    </button>
                  </div>
                </div>

                {reportDeliveryMode === 'schedule' ? (
                  <div className="space-y-4">
                    {/* Frequency + Date/Day Selectors matching Schedule Report popup */}
                    <div>
                      <div className="grid grid-cols-[150px_1fr] gap-3">
                        {/* Left: Frequency Dropdown with floating outlined label */}
                        <div className="relative">
                          <span className="absolute -top-2 left-2.5 px-1 bg-bg-surface text-[11px] font-normal text-text-secondary z-10">
                            Frequency
                          </span>
                          <button
                            type="button"
                            onClick={() => setOpenScheduleDropdown((prev) => (prev === 'frequency' ? null : 'frequency'))}
                            className={`w-full h-[42px] px-3 rounded-lg border text-left text-[13px] font-normal flex items-center justify-between transition-all cursor-pointer bg-bg-surface ${
                              openScheduleDropdown === 'frequency'
                                ? 'border-primary ring-2 ring-primary/15 text-text-primary'
                                : 'border-border-emphasis text-text-primary hover:border-primary/60'
                            }`}
                          >
                            <span>{scheduleFrequency}</span>
                            <ChevronDown
                              size={14}
                              className={`text-text-tertiary transition-transform ${openScheduleDropdown === 'frequency' ? 'rotate-180 text-primary' : ''}`}
                            />
                          </button>

                          {openScheduleDropdown === 'frequency' && (
                            <div className="absolute left-0 top-full mt-1 w-full bg-bg-surface border border-border-default rounded-lg shadow-xl py-1 z-30">
                              {(['Daily', 'Monthly', 'Weekly'] as const).map((freq) => (
                                <button
                                  key={freq}
                                  type="button"
                                  onClick={() => {
                                    setScheduleFrequency(freq);
                                    setScheduleWhen(freq === 'Daily' ? 'Every Day at 6:00 AM' : '');
                                    setOpenScheduleDropdown(null);
                                  }}
                                  className={`w-full px-3.5 py-2 text-left text-[13px] font-normal transition-colors cursor-pointer ${
                                    scheduleFrequency === freq
                                      ? 'bg-primary-container/60 text-primary'
                                      : 'text-text-primary hover:bg-bg-surface-secondary'
                                  }`}
                                >
                                  {freq}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Right: Select Date / Day Dropdown */}
                        <div className="relative">
                          <button
                            type="button"
                            disabled={scheduleFrequency === 'Daily'}
                            onClick={() => setOpenScheduleDropdown((prev) => (prev === 'when' ? null : 'when'))}
                            className={`w-full h-[42px] px-3.5 rounded-lg border text-left text-[13px] font-normal flex items-center justify-between transition-all bg-bg-surface ${
                              scheduleFrequency === 'Daily'
                                ? 'border-border-default bg-bg-page text-text-secondary cursor-default'
                                : openScheduleDropdown === 'when'
                                ? 'border-primary ring-2 ring-primary/15 text-text-primary cursor-pointer'
                                : 'border-border-emphasis text-text-primary hover:border-primary/60 cursor-pointer'
                            }`}
                          >
                            <span className={scheduleWhen ? 'text-text-primary' : 'text-text-tertiary'}>
                              {scheduleFrequency === 'Daily'
                                ? 'Every Day at 6:00 AM'
                                : scheduleWhen || 'Select'}
                            </span>
                            <ChevronDown
                              size={14}
                              className={`text-text-tertiary transition-transform ${openScheduleDropdown === 'when' ? 'rotate-180 text-primary' : ''}`}
                            />
                          </button>

                          {openScheduleDropdown === 'when' && scheduleFrequency !== 'Daily' && (
                            <div className="absolute left-0 top-full mt-1 w-full max-h-56 overflow-y-auto custom-scrollbar bg-bg-surface border border-border-default rounded-lg shadow-xl py-1 z-30">
                              {(scheduleFrequency === 'Monthly' ? monthlyScheduleOptions : weeklyScheduleOptions).map((opt) => (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() => {
                                    setScheduleWhen(opt);
                                    setOpenScheduleDropdown(null);
                                  }}
                                  className={`w-full px-3.5 py-2 text-left text-[13px] font-normal transition-colors cursor-pointer ${
                                    scheduleWhen === opt
                                      ? 'bg-primary-container/60 text-primary'
                                      : 'text-text-primary hover:bg-bg-surface-secondary'
                                  }`}
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      <p className="mt-1.5 text-[11.5px] font-normal text-text-secondary">
                        {scheduleFrequency === 'Monthly'
                          ? 'Note: Report To Be Sent On The Selected Date Of Every Month At 6:00 AM.'
                          : scheduleFrequency === 'Weekly'
                          ? 'Note: Report To Be Sent On The Selected Day Of Every Week At 6:00 AM.'
                          : 'Note: Report To Be Sent Every Day At 6:00 AM.'}
                      </p>
                    </div>

                    {/* Format Dropdown (CSV only) with floating outlined label */}
                    <div className="relative">
                      <span className="absolute -top-2 left-2.5 px-1 bg-bg-surface text-[11px] font-normal text-text-secondary z-10">
                        Format
                      </span>
                      <button
                        type="button"
                        onClick={() => setOpenScheduleDropdown((prev) => (prev === 'format' ? null : 'format'))}
                        className={`w-full h-[42px] px-3.5 rounded-lg border text-left text-[13px] font-normal flex items-center justify-between transition-all cursor-pointer bg-bg-surface ${
                          openScheduleDropdown === 'format'
                            ? 'border-primary ring-2 ring-primary/15 text-text-primary'
                            : 'border-border-emphasis text-text-primary hover:border-primary/60'
                        }`}
                      >
                        <span>{scheduleFormat}</span>
                        <ChevronDown
                          size={14}
                          className={`text-text-tertiary transition-transform ${openScheduleDropdown === 'format' ? 'rotate-180 text-primary' : ''}`}
                        />
                      </button>

                      {openScheduleDropdown === 'format' && (
                        <div className="absolute left-0 top-full mt-1 w-full bg-bg-surface border border-border-default rounded-lg shadow-xl py-1 z-30">
                          <button
                            type="button"
                            onClick={() => {
                              setScheduleFormat('CSV');
                              setOpenScheduleDropdown(null);
                            }}
                            className="w-full px-3.5 py-2 text-left text-[13px] font-normal bg-primary-container/60 text-primary cursor-pointer"
                          >
                            CSV
                          </button>
                        </div>
                      )}
                    </div>

                    {/* E-mail Input with floating outlined label */}
                    <div className="relative">
                      <label
                        htmlFor="schedule-report-email"
                        className="absolute -top-2 left-2.5 px-1 bg-bg-surface text-[11px] font-normal text-text-secondary z-10"
                      >
                        E-mail
                      </label>
                      <input
                        id="schedule-report-email"
                        type="email"
                        required
                        placeholder="Enter recipient email address..."
                        value={scheduleEmail}
                        onChange={(e) => setScheduleEmail(e.target.value)}
                        className="w-full h-[42px] px-3.5 rounded-lg border border-border-emphasis bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary transition-all placeholder:text-text-tertiary"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3 bg-bg-page/60 rounded-xl p-4 border border-border-default">
                    <div className="relative">
                      <label
                        htmlFor="send-report-email"
                        className="block text-[13px] font-normal text-text-primary mb-1.5"
                      >
                        Enter email to send report <span className="text-error">*</span>
                      </label>
                      <input
                        id="send-report-email"
                        type="email"
                        required
                        placeholder="name@company.com"
                        value={scheduleEmail}
                        onChange={(e) => setScheduleEmail(e.target.value)}
                        className="w-full h-[42px] px-3.5 rounded-lg border border-border-emphasis bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary transition-all placeholder:text-text-tertiary"
                      />
                    </div>
                    <p className="text-[11.5px] font-normal text-text-secondary">
                      Report will be compiled as a CSV file and sent immediately to the email above.
                    </p>
                  </div>
                )}
              </div>

              {/* Modal Actions matching CANCEL / CREATE or SEND */}
              <div className="flex justify-end gap-3 border-t border-border-default pt-4 mt-1">
                <button
                  type="button"
                  onClick={() => {
                    setOpenScheduleDropdown(null);
                    setShowReportModal(false);
                  }}
                  className="px-5 py-2.5 rounded-lg border border-border-emphasis bg-bg-surface text-text-secondary text-[13px] font-normal hover:bg-bg-surface-secondary transition-all cursor-pointer uppercase tracking-wider"
                >
                  CANCEL
                </button>

                <button
                  type="submit"
                  disabled={selectedGmbIds.length === 0}
                  className="px-6 py-2.5 rounded-lg bg-primary text-white text-[13px] font-normal hover:bg-primary-dark active:scale-95 transition-all shadow-md cursor-pointer uppercase tracking-wider disabled:opacity-50"
                >
                  {reportDeliveryMode === 'schedule' ? (editingScheduledId ? 'UPDATE' : 'CREATE') : 'SEND'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* STANDALONE "ENTER EMAIL TO SEND REPORT" MODAL */}
      {emailSendModalTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 animate-fade-in">
          <div className="bg-bg-surface border border-border-default shadow-2xl rounded-xl w-full max-w-md overflow-hidden flex flex-col animate-scale-in">
            <div className="bg-bg-surface-secondary/90 px-6 py-4 border-b border-border-default flex items-center justify-between">
              <h3 className="text-[15px] font-bold text-text-primary tracking-tight">
                Enter email to send report
              </h3>
              <button
                type="button"
                aria-label="Close"
                onClick={() => {
                  setEmailSendModalTarget(null);
                  setEmailSendInput('');
                }}
                className="w-7 h-7 rounded-full hover:bg-border-default/60 flex items-center justify-center text-text-secondary cursor-pointer transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleConfirmEmailSend} className="p-6 space-y-5">
              <div>
                <input
                  type="email"
                  required
                  autoFocus
                  placeholder="Enter recipient email address"
                  value={emailSendInput}
                  onChange={(e) => setEmailSendInput(e.target.value)}
                  className="w-full h-[42px] px-3.5 rounded-lg border border-border-emphasis bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary transition-all placeholder:text-text-tertiary"
                />
              </div>

              <div className="flex justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setEmailSendModalTarget(null);
                    setEmailSendInput('');
                  }}
                  className="px-5 py-2.5 rounded-lg border border-border-default bg-bg-surface text-text-secondary text-[13px] font-normal hover:bg-bg-surface-secondary transition-all cursor-pointer uppercase tracking-wider shadow-2xs"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-lg bg-primary text-white text-[13px] font-normal hover:bg-primary-dark active:scale-95 transition-all shadow-sm cursor-pointer uppercase tracking-wider"
                >
                  SEND
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CUSTOMIZE COLUMNS MODAL - PRODUCT DESIGN EXACT MATCH */}
      {showCustomizeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs p-4 animate-fade-in">
          <div className="bg-bg-page border-2 border-primary shadow-2xl rounded-xl p-6 w-full max-w-2xl text-text-primary animate-scale-in">
            
            {/* HEADER */}
            <div className="flex items-center justify-between pb-2 mb-3">
              <h3 className="text-[16px] font-bold text-text-primary tracking-tight">Customize Columns</h3>
            </div>

            {/* 2-COLUMN CONTENT */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-2">
              
              {/* LEFT COLUMN: SEARCH BAR + PERFORMANCE METRICS CHECKBOX LIST */}
              <div className="flex flex-col">
                {/* SEARCH INPUT */}
                <div className="bg-bg-surface border border-border-emphasis rounded-lg h-[40px] px-3 flex items-center gap-2 mb-3 shadow-2xs focus-within:border-primary transition-all">
                  <Search size={16} className="text-text-tertiary shrink-0" />
                  <input 
                    type="text"
                    placeholder="Search"
                    value={columnSearchText}
                    onChange={(e) => setColumnSearchText(e.target.value)}
                    className="w-full text-[13px] font-normal outline-none text-text-primary placeholder:text-text-tertiary bg-transparent"
                  />
                </div>

                <span className="text-[14px] font-normal text-text-primary mb-2 block">Performance metrics</span>

                {/* CHECKBOXES LIST AREA */}
                <div className="bg-bg-surface border border-border-default/80 rounded-xl p-3.5 h-[260px] overflow-y-auto custom-scrollbar flex flex-col gap-2.5 shadow-2xs">
                  {(() => {
                    const columnsMap: Record<string, string> = {
                      search: 'Search',
                      websiteClicks: 'Website Clicks',
                      call: 'Call',
                      directions: 'Directions',
                      googleSearchDesktop: 'Google Search- Desktop',
                      googleSearchMobile: 'Google Search- Mobile',
                      googleMapsDesktop: 'Google Maps- Desktop',
                      googleMapsMobile: 'Google Maps- Mobile',
                      reviews: 'Reviews',
                      ratings: 'Ratings',
                      business: 'Business Name',
                      storeCode: 'Store code',
                      phoneNumber: 'Phone Number',
                      verificationStatus: 'Verification Status'
                    };

                    return Object.keys(columnsMap)
                      .filter(colKey => columnsMap[colKey].toLowerCase().includes(columnSearchText.toLowerCase()))
                      .map((colKey) => {
                        const isChecked = !!(tempVisibleColumns as any)[colKey];
                        const label = columnsMap[colKey];

                        return (
                          <label key={colKey} className="flex items-center gap-3 cursor-pointer select-none py-0.5 hover:text-primary transition-colors">
                            <input 
                              type="checkbox"
                              checked={isChecked}
                              onChange={(e) => {
                                setTempVisibleColumns(prev => ({ ...prev, [colKey]: e.target.checked }));
                              }}
                              className="w-4 h-4 rounded border-border-emphasis text-primary focus:ring-primary/20 cursor-pointer"
                            />
                            <span className="text-[13px] font-normal text-text-primary">{label}</span>
                          </label>
                        );
                      });
                  })()}
                </div>
              </div>

              {/* RIGHT COLUMN: SELECTED COLUMNS COUNTER + CARDS */}
              <div className="flex flex-col">
                <span className="text-[14px] font-normal text-text-primary mb-3 block">
                  {Object.keys(tempVisibleColumns).filter(k => (tempVisibleColumns as any)[k]).length} Columns Selected
                </span>

                <div className="h-[310px] overflow-y-auto custom-scrollbar flex flex-col gap-2.5 pr-1">
                  {(() => {
                    const columnsMap: Record<string, string> = {
                      search: 'Search',
                      websiteClicks: 'Website Clicks',
                      call: 'Call',
                      directions: 'Directions',
                      googleSearchDesktop: 'Google Search- Desktop',
                      googleSearchMobile: 'Google Search- Mobile',
                      googleMapsDesktop: 'Google Maps- Desktop',
                      googleMapsMobile: 'Google Maps- Mobile',
                      reviews: 'Reviews',
                      ratings: 'Ratings',
                      business: 'Business Name',
                      storeCode: 'Store code',
                      phoneNumber: 'Phone Number',
                      verificationStatus: 'Verification Status'
                    };

                    return Object.keys(tempVisibleColumns)
                      .filter(k => (tempVisibleColumns as any)[k])
                      .map((colKey) => {
                        const label = columnsMap[colKey] || colKey;

                        return (
                          <div key={colKey} className="bg-bg-surface border border-border-default rounded-lg px-4 py-2.5 flex items-center justify-between shadow-2xs transition-all hover:border-border-emphasis">
                            <span className="text-[14px] font-normal text-text-primary">{label}</span>
                            <button
                              type="button"
                              onClick={() => {
                                setTempVisibleColumns(prev => ({ ...prev, [colKey]: false }));
                              }}
                              className="w-6 h-6 rounded-md hover:bg-bg-surface-secondary flex items-center justify-center text-text-tertiary hover:text-text-secondary transition-colors cursor-pointer"
                            >
                              <X size={15} />
                            </button>
                          </div>
                        );
                      });
                  })()}
                </div>
              </div>
            </div>

            {/* FOOTER ACTION BUTTONS */}
            <div className="flex items-center justify-end gap-3 border-t border-border-default/60 pt-4 mt-2">
              <button
                type="button"
                onClick={() => setShowCustomizeModal(false)}
                className="px-6 py-2.5 bg-bg-surface border border-border-emphasis rounded-lg text-[13px] font-normal text-text-secondary hover:bg-bg-surface-secondary transition-all cursor-pointer uppercase shadow-2xs"
              >
                CANCEL
              </button>
              <button
                type="button"
                onClick={() => {
                  setVisibleColumns(tempVisibleColumns);
                  setShowCustomizeModal(false);
                  showToast('Table columns updated successfully.');
                }}
                className="px-6 py-2.5 bg-primary text-white rounded-lg text-[13px] font-normal hover:bg-primary-dark transition-all cursor-pointer uppercase shadow-sm"
              >
                APPLY
              </button>
            </div>

          </div>
        </div>
      )}

      {/* AUTO RESPONDER DRAWER (REVIEWS SECTION) */}
      {showAutoResponderDrawer && (() => {
        const activeCode = selectedStoreCard?.split(' - ').pop() || '14390';
        const activeStore = mockStores.find((s) => s.storeCode === activeCode);
        return (
          <AutoResponderDrawer
            storeCode={activeCode}
            dealerName={activeStore?.business || selectedStoreCard?.split(' - ')[0] || 'Triumph Imphal'}
            contactNumber={activeStore?.phoneNumber || '092333 93927'}
            tiers={autoResponderTiers}
            onClose={() => setShowAutoResponderDrawer(false)}
            onSaveTiers={(updated, savedTitle) => {
              setAutoResponderTiers(updated);
              setAutoResponderActive(updated.some((t) => t.enabled));
              if (savedTitle) {
                showToast(`Saved ${savedTitle} responder (${updated.find((t) => t.title === savedTitle)?.mode === 'ai' ? 'AI Auto-Reply' : 'Manual Template'}).`);
              }
            }}
          />
        );
      })()}

      {/* ADD SINGLE BUSINESS FULL CREATE BUSINESS PROFILE FORM */}
      {showSingleBusinessModal && (
        <CreateBusinessProfileForm
          onClose={() => setShowSingleBusinessModal(false)}
          onShowToast={showToast}
          onSubmitBusiness={(payload: CreatedBusinessPayload) => {
            const formattedAddress =
              payload.visitLocation === 'yes'
                ? [payload.streetAddress, payload.landmarkPosition && payload.landmark ? `${payload.landmarkPosition} ${payload.landmark}` : payload.landmark, payload.city, payload.stateName, payload.pincode, payload.country]
                    .filter(Boolean)
                    .join(', ')
                : payload.serviceAreas.length > 0
                  ? `Service Areas: ${payload.serviceAreas.join(', ')}`
                  : 'Service Area Business';
            const hasHours = Object.values(payload.businessHours).some((d) => d.enabled);
            const newRecord: StatusRecord = {
              id: `stat-${Date.now()}`,
              businessName: payload.businessName,
              storeCode: payload.storeCode,
              address: formattedAddress || 'Address pending verification',
              status: 'Unverified',
              matchStatus: false,
              category: payload.categories[0] || 'Two Wheeler Dealer',
              phoneNumber: payload.phone || 'Not provided',
              openingHours: hasHours ? 'Open Hours' : 'Hours not specified',
              websiteUrl: payload.website || 'https://www.triumphmotorcycles.in/',
            };
            setStatusRecords((prev) => [newRecord, ...prev]);
            setStatusTab('UNVERIFIED');
            setShowSingleBusinessModal(false);
            showToast(`Business "${payload.businessName}" created successfully.`);
          }}
        />
      )}

      {/* BULK IMPORT MODAL (MAX 50) */}
      {showBulkImportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 animate-fade-in">
          <div className="bg-bg-surface border border-border-default shadow-2xl rounded-xl w-full max-w-md overflow-hidden flex flex-col">
            <div className="bg-bg-surface-secondary/80 px-6 py-4 border-b border-border-default flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-primary-container text-primary flex items-center justify-center border border-primary-container">
                  <Upload size={16} />
                </div>
                <h3 className="text-[16px] font-bold text-text-primary tracking-tight">Bulk Import (max. 50)</h3>
              </div>
              <button 
                onClick={() => setShowBulkImportModal(false)}
                className="w-8 h-8 rounded-full hover:bg-border-default/60 flex items-center justify-center text-text-secondary cursor-pointer transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-6 flex flex-col gap-4 text-[13px]">
              <p className="text-text-secondary font-normal leading-relaxed">
                Upload a `.csv` or `.xlsx` spreadsheet containing up to <strong>50 store locations</strong> at a time.
              </p>

              {/* Drag and drop box */}
              <div 
                onClick={() => showToast('File picker opened. Select CSV/XLSX file.')}
                className="border-2 border-dashed border-primary/40 hover:border-primary bg-primary-container/40 hover:bg-primary-container transition-all rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-xl bg-bg-surface text-primary shadow-sm border border-primary-container flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform">
                  <Upload size={22} />
                </div>
                <span className="font-normal text-text-primary text-[13px]">Click to upload or drag & drop</span>
                <span className="text-[11px] text-text-secondary font-normal mt-1">CSV, XLSX (max 50 locations per file)</span>
              </div>

              <div className="flex items-center justify-between text-[12px] font-normal text-primary pt-1">
                <button 
                  onClick={() => showToast('Downloaded GMB_Bulk_Import_Template.csv')}
                  className="hover:underline cursor-pointer flex items-center gap-1"
                >
                  <Download size={13} />
                  <span>Download Sample CSV Template</span>
                </button>
                <span className="text-text-tertiary font-normal">Max. 50 rows</span>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-border-default mt-2">
                <button
                  type="button"
                  onClick={() => setShowBulkImportModal(false)}
                  className="px-4 py-2 rounded-xl border border-border-emphasis bg-bg-surface text-text-secondary font-normal hover:bg-bg-surface-secondary transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    showToast('Bulk import of 50 location stores completed.');
                    setShowBulkImportModal(false);
                  }}
                  className="px-5 py-2 rounded-xl bg-primary text-white font-normal hover:bg-primary-dark transition-colors cursor-pointer shadow-sm"
                >
                  Upload & Process
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
