import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { BarChart3, CheckCircle2, Clock, XCircle, AlertCircle, ChevronLeft, ChevronRight, ListFilter, Calendar, ChevronDown, Eye, X, Search, Check, LayoutGrid, List, Store, Activity } from 'lucide-react';
import { DayPicker, DateRange } from 'react-day-picker';
import 'react-day-picker/style.css';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'motion/react';

interface ApprovalItem {
  sNo: number;
  requestedDate: string;
  publishedDate?: string;
  scheduledDate?: string;
  previewImage: string;
  type: string;
  platform: 'instagram' | 'facebook';
  category: string;
  zone: string;
  region: string;
  outletName: string;
  requestedBy: string;
  status: 'Published' | 'Failed' | 'Pending' | 'Rejected';
}

const baseApprovals: ApprovalItem[] = [
  {
    sNo: 1,
    requestedDate: '11/08/2026, 12:19 PM',
    scheduledDate: '11/08/2026, 12:21 PM',
    previewImage: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=200',
    type: 'Image',
    platform: 'facebook',
    category: 'Dealer',
    zone: 'WEST',
    region: 'ARIZONA',
    outletName: 'Highway Motors Mesa - 12426',
    requestedBy: 'Andrew Collins',
    status: 'Pending',
  },
  {
    sNo: 2,
    requestedDate: '10/08/2026, 12:15 PM',
    previewImage: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=200',
    type: 'Image',
    platform: 'facebook',
    category: 'AGL',
    zone: 'WEST',
    region: 'ARIZONA',
    outletName: 'Highway Motors Mesa - 12426',
    requestedBy: 'Andrew Collins',
    status: 'Rejected',
  },
  {
    sNo: 3,
    requestedDate: '08/08/2026, 4:32 PM',
    publishedDate: '08/08/2026, 4:35 PM',
    previewImage: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=200',
    type: 'Carousel',
    platform: 'instagram',
    category: 'Brands',
    zone: 'SOUTH',
    region: 'FLORIDA',
    outletName: 'Kin Automotive Wynwood - U12382',
    requestedBy: 'Super Admin',
    status: 'Published',
  },
  {
    sNo: 4,
    requestedDate: '05/08/2026, 3:48 PM',
    publishedDate: '05/08/2026, 3:51 PM',
    previewImage: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=200',
    type: 'Carousel',
    platform: 'instagram',
    category: 'Brands',
    zone: 'SOUTH',
    region: 'FLORIDA',
    outletName: 'Kin Automotive Wynwood - U12382',
    requestedBy: 'Giriraj Vyas',
    status: 'Published',
  },
  {
    sNo: 5,
    requestedDate: '02/08/2026, 3:35 PM',
    publishedDate: '02/08/2026, 3:38 PM',
    previewImage: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=200',
    type: 'Image',
    platform: 'instagram',
    category: 'Brands',
    zone: 'SOUTH',
    region: 'FLORIDA',
    outletName: 'Kin Automotive Wynwood - U12382',
    requestedBy: 'Giriraj Vyas',
    status: 'Published',
  },
  {
    sNo: 6,
    requestedDate: '01/08/2026, 3:26 PM',
    previewImage: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=200',
    type: 'Carousel',
    platform: 'instagram',
    category: 'Brands',
    zone: 'SOUTH',
    region: 'FLORIDA',
    outletName: 'Kin Automotive Wynwood - U12382',
    requestedBy: 'Giriraj Vyas',
    status: 'Failed',
  }
];

const approvalsData: ApprovalItem[] = baseApprovals;

const FILTER_OPTIONS = {
  platform: ['Facebook', 'Instagram'],
  postType: ['Carousel', 'Image'],
  status: ['Published', 'Pending Approval', 'Rejected', 'Failed'],
  category: ['Dealer', 'AGL', 'Brands', 'Corporate'],
  zone: ['NORTH', 'SOUTH', 'EAST', 'WEST'],
  region: ['ARIZONA', 'CALIFORNIA', 'FLORIDA', 'GEORGIA', 'ILLINOIS', 'NEW YORK', 'NORTH CAROLINA', 'OHIO', 'PENNSYLVANIA', 'TEXAS', 'VIRGINIA'],
  dealer: [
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
  ],
  outlet: [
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
  ]
};

const initialFilters = {
  category: [] as string[],
  zone: [] as string[],
  region: [] as string[],
  dealer: [] as string[],
  outlet: [] as string[]
};

interface FilterDropdownProps {
  label: string;
  options: string[];
  selected: string[];
  onChange: (selected: string[]) => void;
  searchPlaceholder?: string;
}

function FilterDropdown({ label, options, selected, onChange, searchPlaceholder }: FilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchQuery('');
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredOptions = options.filter(opt =>
    opt.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectAll = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange([...new Set([...selected, ...filteredOptions])]);
  };

  const handleClearAll = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(selected.filter(o => !filteredOptions.includes(o)));
  };

  const handleToggleOption = (option: string) => {
    if (selected.includes(option)) {
      onChange(selected.filter(o => o !== option));
    } else {
      onChange([...selected, option]);
    }
  };

  const hasSelections = selected.length > 0;
  const isFloating = isOpen || hasSelections;

  return (
    <div className="relative w-full font-sans" ref={containerRef}>
      {/* Dropdown Header */}
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className={`relative flex h-[40px] items-center justify-between gap-2 px-3.5 rounded-xl border text-[12px] font-normal leading-[18px] tracking-normal cursor-pointer select-none transition-all ${
          isOpen 
            ? 'border-primary ring-2 ring-primary/20 bg-primary-container/30' 
            : hasSelections 
              ? 'border-primary/40 bg-primary-container/90 text-primary shadow-2xs' 
              : 'border-border-default/80 bg-bg-surface text-text-primary hover:border-border-emphasis hover:bg-bg-surface-secondary/80'
        }`}
      >
        {/* Label */}
        <span className="text-[12px] font-normal leading-[18px] tracking-normal text-text-primary truncate pr-2">
          {hasSelections ? `${label}: ${selected.join(', ')}` : label}
        </span>

        {/* Arrow Icon */}
        <span className="text-text-tertiary shrink-0">
          <ChevronDown size={14} className={`transition-transform duration-200 ${isOpen ? 'rotate-180 text-primary' : ''}`} />
        </span>
      </div>

      {/* Dropdown Options Popover */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 min-w-[240px] bg-bg-surface border border-border-default/90 shadow-lg shadow-slate-900/10 rounded-xl overflow-hidden z-50 animate-scale-in">
          {/* Header */}
          <div className="px-5 pt-4 pb-3 border-b border-border-default/90 flex items-center justify-between">
            <span className="text-[12px] font-normal uppercase text-text-tertiary tracking-wider block">
              {label}
            </span>
            <div className="flex items-center gap-2">
              <button 
                type="button" 
                onClick={handleSelectAll}
                className="text-[11px] font-normal text-primary hover:underline cursor-pointer"
              >
                All
              </button>
              {selected.length > 0 && (
                <button 
                  type="button" 
                  onClick={handleClearAll}
                  className="text-[11px] font-normal text-error hover:underline cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Search Box (if needed) */}
          {searchPlaceholder && (
            <div className="px-4 pt-3 pb-1">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full h-8.5 px-3 border border-border-default rounded-xl bg-bg-surface text-[13px] font-normal placeholder:text-text-tertiary text-text-secondary outline-none focus:border-primary transition-all"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          )}

          {/* Options List */}
          <div className="p-3 max-h-[260px] overflow-y-auto flex flex-col gap-0.5 custom-scrollbar">
            {filteredOptions.length > 0 ? (
              filteredOptions.map(option => {
                const isChecked = selected.includes(option);
                return (
                  <label 
                    key={option}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleOption(option);
                    }}
                    className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-bg-surface-secondary cursor-pointer select-none transition-colors"
                  >
                    <span className="text-[14px] font-normal text-text-primary">{option}</span>
                    <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all shrink-0 ${
                      isChecked 
                        ? 'bg-primary border-primary text-white shadow-2xs' 
                        : 'border-border-emphasis bg-bg-surface hover:border-border-emphasis'
                    }`}>
                      {isChecked && <Check size={13} strokeWidth={3} />}
                    </div>
                  </label>
                );
              })
            ) : (
              <span className="px-3.5 py-3 text-center text-text-tertiary text-[12px] font-normal">
                No results found
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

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
        className={`flex h-[40px] items-center justify-between gap-2 px-3.5 rounded-xl border socionix-filter-font transition-all cursor-pointer select-none ${
          selected.length > 0 
            ? 'bg-primary-container/90 border-primary/40 text-primary shadow-2xs' 
            : 'bg-bg-surface border-border-default/80 text-text-primary hover:bg-bg-surface-secondary/80 hover:border-border-emphasis'
        }`}
      >
        <span className="font-normal socionix-filter-font">{label}</span>
        {selected.length > 0 && (
          <span className="flex items-center justify-center w-4 h-4 rounded-full bg-primary text-white text-[10px] font-normal">
            {selected.length}
          </span>
        )}
        <ChevronDown size={14} className={`text-text-tertiary shrink-0 transition-transform ${isOpen ? 'rotate-180 text-primary' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute top-full left-0 mt-2 min-w-[220px] bg-bg-surface border border-border-default/90 shadow-lg shadow-slate-900/10 rounded-xl overflow-hidden z-50"
          >
            {/* Dropdown Header */}
            <div className="px-5 pt-4 pb-3 border-b border-border-default/90 flex items-center justify-between">
              <span className="text-[11px] font-normal uppercase text-text-tertiary tracking-wider block">
                {label}
              </span>
              {selected.length > 0 && (
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); onChange([]); }}
                  className="text-[12px] font-normal text-error hover:underline cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Options List */}
            <div className="p-2.5 flex flex-col gap-0.5 max-h-[220px] overflow-y-auto custom-scrollbar">
              {options.map(option => {
                const isChecked = selected.includes(option);
                return (
                  <label 
                    key={option} 
                    className={`flex items-center justify-between px-3 py-2.5 rounded-xl cursor-pointer select-none transition-colors ${
                      isChecked ? 'bg-primary-container/70 hover:bg-primary-container' : 'hover:bg-bg-surface-secondary'
                    }`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span className="text-[13px] font-normal text-text-primary">{option}</span>
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={isChecked}
                      onChange={() => toggleOption(option)}
                    />
                    <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                      isChecked 
                        ? 'bg-primary border-primary text-white shadow-2xs' 
                        : 'border-border-emphasis bg-bg-surface hover:border-border-emphasis'
                    }`}>
                      {isChecked && <Check size={13} strokeWidth={3} />}
                    </div>
                  </label>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DateFilter({ selected, onChange }: { selected: string, onChange: (selected: string) => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const options = ['All Time', 'Today', 'Last 7 Days', 'Last 30 Days', 'Last 90 Days', 'Custom Date'];
  const [range, setRange] = useState<DateRange | undefined>();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getRangeForPreset = (preset: string): DateRange | undefined => {
    const now = new Date();
    switch (preset) {
      case 'Today':
        return { from: now, to: now };
      case 'Last 7 Days': {
        const from = new Date();
        from.setDate(now.getDate() - 7);
        return { from, to: now };
      }
      case 'Last 30 Days': {
        const from = new Date();
        from.setDate(now.getDate() - 30);
        return { from, to: now };
      }
      case 'Last 90 Days': {
        const from = new Date();
        from.setDate(now.getDate() - 90);
        return { from, to: now };
      }
      case 'All Time':
      default:
        return undefined;
    }
  };

  const getActivePreset = (): string => {
    if (!range?.from) return 'All Time';
    
    const formatD = (d: Date) => format(d, 'yyyy-MM-dd');
    const nowStr = formatD(new Date());
    
    const fromStr = formatD(range.from);
    const toStr = range.to ? formatD(range.to) : '';
    
    if (fromStr === nowStr && toStr === nowStr) return 'Today';
    
    const d7 = new Date();
    d7.setDate(new Date().getDate() - 7);
    if (fromStr === formatD(d7) && toStr === nowStr) return 'Last 7 Days';
    
    const d30 = new Date();
    d30.setDate(new Date().getDate() - 30);
    if (fromStr === formatD(d30) && toStr === nowStr) return 'Last 30 Days';
    
    const d90 = new Date();
    d90.setDate(new Date().getDate() - 90);
    if (fromStr === formatD(d90) && toStr === nowStr) return 'Last 90 Days';
    
    return 'Custom Date';
  };

  const activePreset = getActivePreset();

  useEffect(() => {
    if (isOpen) {
      if (selected.startsWith('Custom:')) {
        const rangeStr = selected.replace('Custom: ', '');
        const [startStr, endStr] = rangeStr.split(' to ');
        if (startStr && endStr) {
          setRange({
            from: new Date(startStr),
            to: new Date(endStr)
          });
        }
      } else {
        const calculated = getRangeForPreset(selected);
        setRange(calculated);
      }
    }
  }, [isOpen, selected]);

  const handleApplyCustom = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (range?.from && range?.to) {
      onChange(`Custom: ${format(range.from, 'yyyy-MM-dd')} to ${format(range.to, 'yyyy-MM-dd')}`);
      setIsOpen(false);
    }
  };

  const handlePresetClick = (option: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (option === 'All Time') {
      setRange(undefined);
      onChange('All Time');
      setIsOpen(false);
    } else if (option === 'Custom Date') {
      // Allow custom select on calendar
    } else {
      const calculated = getRangeForPreset(option);
      setRange(calculated);
      if (calculated?.from && calculated?.to) {
        onChange(`Custom: ${format(calculated.from, 'yyyy-MM-dd')} to ${format(calculated.to, 'yyyy-MM-dd')}`);
      }
      setIsOpen(false);
    }
  };

  const labelText = selected.startsWith('Custom:') ? selected.replace('Custom: ', '') : selected;

  const renderOptionList = () => (
    <div className="flex flex-col gap-0.5 shrink-0 w-full">
      {options.map(option => {
        const active = activePreset === option;
        return (
          <button 
            key={option} 
            type="button"
            className={`flex items-center justify-between py-3 cursor-pointer text-[13px] font-normal transition-all text-left focus:outline-none ${
              active 
                ? 'bg-primary-container/70 text-primary border-l-[4px] border-primary pl-3.5 pr-4' 
                : 'text-text-secondary hover:bg-bg-surface-secondary border-l-[4px] border-transparent pl-4.5 pr-4'
            }`}
            onClick={(e) => handlePresetClick(option, e)}
          >
            <span>{option}</span>
            {active && <Check className="w-4 h-4 text-primary shrink-0" strokeWidth={2.5} />}
          </button>
        );
      })}
    </div>
  );

  return (
    <div className={`relative ${isOpen ? 'z-50' : 'z-20'} font-sans`} ref={ref}>
      <button 
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-[40px] items-center justify-between gap-2.5 px-3.5 rounded-xl border border-border-default/80 bg-bg-surface text-text-primary hover:bg-bg-surface-secondary/80 hover:border-border-emphasis socionix-filter-font transition-all cursor-pointer select-none focus:outline-none whitespace-nowrap"
      >
        <Calendar className="w-4 h-4 text-primary shrink-0" />
        <span className="font-normal socionix-filter-font">{labelText}</span>
        <ChevronDown className={`w-3.5 h-3.5 text-text-tertiary transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180 text-primary' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute top-full left-0 sm:left-auto sm:right-0 mt-2 bg-bg-surface border border-border-default shadow-lg shadow-slate-900/15 rounded-[20px] z-50 overflow-hidden date-range-popover flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-border-default w-[min(340px,calc(100vw-2rem))] md:w-[580px] max-h-[80dvh] overflow-y-auto md:max-h-none md:overflow-visible"
          >
            {/* Left Side: Preset List */}
            <div className="w-full md:w-[200px] bg-bg-surface-secondary/70 py-5 flex flex-col shrink-0">
              <div className="px-4.5 pb-3.5 text-[10px] font-normal text-text-tertiary uppercase tracking-widest">
                Preset Periods
              </div>
              {renderOptionList()}
            </div>

            {/* Right Side: Calendar View */}
            <div className="p-5 flex flex-col bg-bg-surface flex-1 relative overflow-visible" onClick={(e) => e.stopPropagation()}>
              
              {/* Header with Title and Inputs */}
              <div className="flex flex-col gap-3 mb-4 pb-3.5 border-b border-border-default shrink-0">
                <div className="text-left">
                  <h4 className="text-[14px] font-normal text-text-primary whitespace-nowrap">Select custom range</h4>
                  <p className="text-[11px] text-text-tertiary font-normal mt-0.5 whitespace-nowrap">Pick a start and end date</p>
                </div>

                {/* Date Input Boxes */}
                <div className="flex items-center gap-1.5 justify-start">
                  <div className="flex flex-col gap-0.5">
                    <label className="text-[10px] font-normal text-text-tertiary uppercase tracking-wider pl-0.5">
                      Start Date
                    </label>
                    <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[11px] font-normal transition-all w-[115px] h-8.5 ${
                      range?.from 
                        ? 'border-primary-light/30 bg-primary-container/20 text-primary-dark shadow-sm' 
                        : 'border-border-default bg-bg-surface-secondary text-text-tertiary'
                    }`}>
                      <Calendar className="w-3.5 h-3.5 text-primary-light shrink-0" />
                      <span className="truncate">
                        {range?.from ? format(range.from, 'yyyy-MM-dd') : 'Select'}
                      </span>
                    </div>
                  </div>
                  
                  <span className="text-text-tertiary self-end mb-2.5 font-normal text-[12px]">→</span>
                  
                  <div className="flex flex-col gap-0.5">
                    <label className="text-[10px] font-normal text-text-tertiary uppercase tracking-wider pl-0.5">
                      End Date
                    </label>
                    <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[11px] font-normal transition-all w-[115px] h-8.5 ${
                      range?.to 
                        ? 'border-primary-light/30 bg-primary-container/20 text-primary-dark shadow-sm' 
                        : 'border-border-default bg-bg-surface-secondary text-text-tertiary'
                    }`}>
                      <Calendar className="w-3.5 h-3.5 text-primary-light shrink-0" />
                      <span className="truncate">
                        {range?.to ? format(range.to, 'yyyy-MM-dd') : 'Select'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Calendar Wrapper */}
              <div className="custom-calendar-wrapper relative">
                <style>{`
                  .custom-calendar-wrapper .rdp-root {
                    margin: 0;
                    font-family: inherit;
                    --rdp-accent-color: #1976D2;
                    --rdp-accent-background-color: #eff6ff;
                  }
                  .custom-calendar-wrapper .rdp-months {
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                  }
                  .custom-calendar-wrapper .rdp-month {
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                  }
                  /* Left-align month caption headers */
                  .custom-calendar-wrapper .rdp-month_caption {
                    font-size: 13.5px;
                    font-weight: 400;
                    color: #334155;
                    text-align: left;
                    margin-left: 10px;
                    margin-bottom: 2px;
                    text-transform: capitalize;
                  }
                  .custom-calendar-wrapper .rdp-weekday {
                    font-size: 10.5px;
                    font-weight: 400;
                    color: #94a3b8;
                    width: 36px;
                    height: 36px;
                    text-align: center;
                    text-transform: uppercase;
                  }
                  .custom-calendar-wrapper .rdp-day {
                    width: 36px;
                    height: 36px;
                    padding: 0;
                  }
                  .custom-calendar-wrapper .rdp-day_button {
                    font-size: 12px;
                    font-weight: 400;
                    color: #334155;
                    width: 36px;
                    height: 36px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: transparent;
                    border: none;
                    cursor: pointer;
                    transition: all 120ms ease;
                    position: relative;
                    border-radius: 9999px;
                  }
                  
                  /* Range highlighting overrides */
                  .custom-calendar-wrapper .rdp-range_middle .rdp-day_button {
                    background-color: #eff6ff !important;
                    color: #1d4ed8 !important;
                    border-radius: 0px !important;
                  }
                  .custom-calendar-wrapper .rdp-range_start .rdp-day_button {
                    background-color: #1976D2 !important;
                    color: white !important;
                    border-radius: 9999px !important;
                    font-weight: 400 !important;
                    border: none !important;
                  }
                  .custom-calendar-wrapper .rdp-range_end .rdp-day_button {
                    background-color: #1976D2 !important;
                    color: white !important;
                    border-radius: 9999px !important;
                    font-weight: 400 !important;
                    border: none !important;
                  }
                  .custom-calendar-wrapper .rdp-selected .rdp-day_button {
                    background-color: #1976D2 !important;
                    color: white !important;
                    font-weight: 400 !important;
                    border-radius: 9999px !important;
                    border: none !important;
                  }
                  .custom-calendar-wrapper .rdp-selected {
                    background-color: transparent !important;
                  }
                  .custom-calendar-wrapper .rdp-day_button:hover:not(.rdp-range_start):not(.rdp-range_end):not(.rdp-range_middle) {
                    background-color: #f1f5f9;
                    color: #0f172a;
                  }
                  
                  .custom-calendar-wrapper .rdp-root .rdp-nav {
                    position: absolute;
                    right: 12px;
                    top: 8px;
                    display: flex;
                    gap: 8px;
                    z-index: 20;
                  }
                  .custom-calendar-wrapper .rdp-button_next,
                  .custom-calendar-wrapper .rdp-button_previous {
                    position: static !important;
                    width: 28px !important;
                    height: 28px !important;
                    display: flex !important;
                    align-items: center !important;
                    justify-content: center !important;
                    background: white !important;
                    border: 1px solid #e2e8f0 !important;
                    border-radius: 8px !important;
                    color: #1976D2 !important;
                    cursor: pointer !important;
                    transition: all 120ms ease !important;
                  }
                  .custom-calendar-wrapper .rdp-button_next:hover,
                  .custom-calendar-wrapper .rdp-button_previous:hover {
                    background: #f8fafc !important;
                    border-color: #cbd5e1 !important;
                  }
                `}</style>
                <DayPicker
                  mode="range"
                  selected={range}
                  onSelect={setRange}
                  numberOfMonths={1}
                  pagedNavigation
                  className="text-[13px]"
                  components={{
                    Chevron: (props) => {
                      const Icon = props.orientation === 'left' 
                        ? ChevronLeft 
                        : props.orientation === 'right' 
                          ? ChevronRight 
                          : ChevronDown;
                      return <Icon className={props.className} />;
                    }
                  }}
                />
              </div>
              
              {/* Footer Actions */}
              <div className="flex justify-end w-full gap-3 mt-5 pt-4 border-t border-border-default shrink-0">
                <button 
                  type="button"
                  onClick={() => { setRange(undefined); setIsOpen(false); }}
                  className="px-4.5 py-2 rounded-xl text-[13px] font-normal text-text-secondary hover:bg-bg-surface-secondary hover:text-text-primary transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="button"
                  onClick={handleApplyCustom}
                  disabled={!range?.from || !range?.to}
                  className="bg-gradient-to-r from-primary to-primary disabled:from-slate-200 disabled:to-slate-200 disabled:text-text-tertiary disabled:cursor-not-allowed text-white px-5.5 py-2 rounded-xl text-[13px] font-normal hover:brightness-110 active:scale-[0.98] transition-all shadow-md shadow-primary/10 cursor-pointer"
                >
                  Apply Range
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const parseRequestedDate = (dateStr: string): Date => {
  // format: '15/05/2026, 4:32 PM'
  const [datePart] = dateStr.split(', ');
  if (!datePart) return new Date();
  const [day, month, year] = datePart.split('/').map(Number);
  return new Date(year, month - 1, day);
};

type StatusVal = 'Published' | 'Failed' | 'Pending' | 'Rejected';

function StatusBadge({ status }: { status: StatusVal }) {
  const config: Record<StatusVal, { bg: string; text: string; dot: string; label: string }> = {
    Published: { bg: 'bg-success-container/80 border-success-dark/15', text: 'text-on-success-container', dot: 'bg-success', label: 'Published' },
    Pending:   { bg: 'bg-warning-container/85 border-warning/15', text: 'text-on-warning-container', dot: 'bg-warning', label: 'Approval Pending' },
    Failed:    { bg: 'bg-error-container border-error/15', text: 'text-on-error-container', dot: 'bg-error', label: 'Failed' },
    Rejected:  { bg: 'bg-bg-surface-secondary border-border-emphasis/25', text: 'text-text-secondary', dot: 'bg-text-tertiary', label: 'Rejected' },
  };
  const c = config[status];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-normal border ${c.bg} ${c.text} leading-none whitespace-nowrap`}>
      <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
      {c.label}
    </span>
  );
}

// ─── Platform SVG Icons ───────────────────────────────────────────────────────
function InstagramIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <defs>
        <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f09433" />
          <stop offset="25%" stopColor="#e6683c" />
          <stop offset="50%" stopColor="#dc2743" />
          <stop offset="75%" stopColor="#cc2366" />
          <stop offset="100%" stopColor="#bc1888" />
        </linearGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill="url(#ig-grad)" />
      <circle cx="12" cy="12" r="4" stroke="white" strokeWidth="1.8" fill="none" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="white" />
    </svg>
  );
}
function FacebookIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="6" fill="#1877F2" />
      <path d="M13.5 8.5H15V6h-1.5C12.1 6 11 7.1 11 8.5V10H9.5v2.5H11V18h2.5v-5.5H15l.5-2.5h-2V8.5z" fill="white" />
    </svg>
  );
}
function PlatformIcon({ platform, size = 32 }: { platform: string; size?: number }) {
  switch (platform) {
    case 'instagram': return <InstagramIcon size={size} />;
    case 'facebook':  return <FacebookIcon size={size} />;
    default: return null;
  }
}

// ─── Post Preview Modal ───────────────────────────────────────────────────────
const POST_CAPTIONS: Record<number, string> = {
  1: `Following the media launch of the ADV 390 in Bangalore, we collaborated with an FMSCI-promoted Enduro cross racing event that brought together biking enthusiasts from across the city for the official unveil and premiere of the new ADV 390. To elevate the experience, we curated a dedicated Test Ride Experience Zone, allowing riders and potential customers to explore the bike's capability firsthand. The event witnessed 100+ test rides, generating strong awareness and engagement around the new ADV 390. Riders shared highly positive feedback, especially appreciating the bike's refinement and impressive low-end torque. #KTMAdventure #ADV390 #ReadyToRace #EnduroExperience #RideTheExtreme . . .`,
  2: `Experience the thrill of the open road with our latest showcase event on the California coast. We brought together automotive enthusiasts for a day of test drives and community. #NorthAutomotive #DriveMore #AutomotiveCommunity . . .`,
  3: `Discover the future of performance at our Mesa showroom. Come in, explore our latest lineup, and take the wheel of something extraordinary. #HighwayMotors #MesaDrive #PerformanceFirst . . .`,
  4: `New York City's finest automotive experience is here. Visit us at Midtown and explore the best in luxury and performance vehicles. #VegasMotor #Midtown #LuxuryCars . . .`,
};

function PostPreviewModal({ item, onClose }: { item: ApprovalItem; onClose: () => void }) {
  const [imgIdx, setImgIdx] = useState(0);
  // For the demo we use just the single image, treat as 1-slide carousel
  const images = [item.previewImage];
  const total = images.length;

  const caption = POST_CAPTIONS[item.sNo] ?? 'No caption available for this post.';

  const statusConfig = {
    Published: { text: 'This post has been published', color: 'text-success-dark', bg: 'bg-success-container' },
    Pending:   { text: 'This post is pending approval', color: 'text-on-warning-container',  bg: 'bg-warning-container' },
    Failed:    { text: 'This post failed to publish', color: 'text-on-error-container',    bg: 'bg-error-container' },
    Rejected:  { text: 'This post has been rejected', color: 'text-text-secondary',  bg: 'bg-bg-page' },
  };
  const sc = statusConfig[item.status];

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        key="modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-transparent"
      />
      <motion.div
        key="modal-panel"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 28, stiffness: 240 }}
        className="fixed top-0 right-0 h-full w-full max-w-[520px] bg-bg-surface shadow-xl z-50 flex flex-col font-sans"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border-default shrink-0">
          <h2 className="text-[16px] font-normal text-text-primary">Post Preview</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full text-text-tertiary hover:bg-bg-surface-secondary hover:text-text-primary transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto flex flex-col">
          
          {/* Outlet info row */}
          <div className="flex items-start justify-between px-6 py-4 gap-4 shrink-0">
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              {/* Avatar */}
              <div className="w-10 h-10 rounded-full bg-primary-container border-2 border-primary/10 flex items-center justify-center shrink-0">
                <Store size={18} className="text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-[14px] font-normal text-text-primary leading-tight">{item.outletName}</span>
                <span className="text-[11px] text-text-tertiary font-normal mt-0.5">
                  Requested On: {item.requestedDate}
                </span>
                {item.publishedDate && (
                  <span className="text-[11px] text-text-tertiary font-normal">
                    Published On: {item.publishedDate}
                  </span>
                )}
              </div>
            </div>
            <div className="shrink-0 mt-0.5">
              <PlatformIcon platform={item.platform} size={28} />
            </div>
          </div>

          {/* Caption */}
          <div className="px-6 pb-4 shrink-0">
            <p className="text-[13px] text-text-secondary leading-relaxed font-normal whitespace-pre-wrap">{caption}</p>
          </div>

          {/* Image Carousel (optimized compact height with blurred ambient background glow) */}
          <div className="relative w-full h-[280px] bg-bg-surface-secondary flex items-center justify-center shrink-0 overflow-hidden border-t border-b border-border-default/50">
            {/* Ambient Blurred Background Glow */}
            <div 
              className="absolute inset-0 bg-cover bg-center blur-md opacity-20 scale-110 select-none pointer-events-none" 
              style={{ backgroundImage: `url(${images[imgIdx]})` }}
            />
            
            {/* Main sharp image preview */}
            <img
              src={images[imgIdx]}
              alt="Post preview"
              className="relative z-10 max-h-full max-w-full object-contain"
              onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=600'; }}
            />
            {total > 1 && (
              <>
                <button
                  onClick={() => setImgIdx(i => Math.max(0, i - 1))}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-bg-surface/80 backdrop-blur border border-border-default shadow flex items-center justify-center text-text-secondary hover:bg-bg-surface transition cursor-pointer z-20"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={() => setImgIdx(i => Math.min(total - 1, i + 1))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-bg-surface/80 backdrop-blur border border-border-default shadow flex items-center justify-center text-text-secondary hover:bg-bg-surface transition cursor-pointer z-20"
                >
                  <ChevronRight size={16} />
                </button>
                {/* Dots */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1 z-20">
                  {images.map((_, i) => (
                    <button key={i} onClick={() => setImgIdx(i)} className={`w-1.5 h-1.5 rounded-full transition-all ${ i === imgIdx ? 'bg-primary w-2.5' : 'bg-bg-surface/60' }`} />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Post Activity (fills the remaining vertical space cleanly) */}
          <div className="px-6 py-5 flex-1 bg-bg-surface flex flex-col">
            <div className="flex items-center gap-2 mb-3 shrink-0">
              <Activity size={14} className="text-text-secondary" />
              <h3 className="text-[13px] font-normal text-text-primary">Post Activity</h3>
            </div>
            <div className="border border-border-default rounded-xl p-4 bg-bg-surface-secondary/40 text-center flex-1 flex flex-col justify-center items-center min-h-[120px]">
              <p className="text-[13px] text-text-tertiary font-normal">No activity logs found for this post</p>
              <p className="text-[11px] text-text-tertiary mt-0.5">Approval logs and tracking updates will appear here once actions are triggered.</p>
            </div>
          </div>

        </div>

        {/* Sticky Status Footer (anchors the bottom of the drawer panel) */}
        <div className={`px-6 py-4 ${sc.bg} border-t border-border-default/80 shrink-0 shadow-[0_-4px_12px_rgba(0,0,0,0.02)]`}>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-normal text-text-tertiary uppercase tracking-wider">Approval Status</span>
            <span className={`text-[13px] font-normal ${sc.color}`}>{sc.text}</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

interface SocionixFilterBarProps {
  filters: typeof initialFilters;
  setFilters: React.Dispatch<React.SetStateAction<typeof initialFilters>>;
}

function SocionixFilterBar({ filters, setFilters }: SocionixFilterBarProps) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [dropdownSearch, setDropdownSearch] = useState('');

  const filterConfigs = [
    { key: 'category', label: 'Categories', options: FILTER_OPTIONS.category },
    { key: 'zone', label: 'Zone', options: FILTER_OPTIONS.zone },
    { key: 'region', label: 'Regions', options: FILTER_OPTIONS.region },
    { key: 'dealer', label: 'Dealers', options: FILTER_OPTIONS.dealer },
    { key: 'outlet', label: 'Outlets', options: FILTER_OPTIONS.outlet }
  ] as const;

  return (
    <div className="bg-bg-surface border border-border-default/90 rounded-[20px] p-3 px-4 shadow-2xs mb-6">
      <div className="flex flex-wrap lg:flex-nowrap items-center gap-3 w-full">
        {filterConfigs.map(({ key, label, options }, idx) => {
          const selectedArr = filters[key] || [];
          const selectedCount = selectedArr.length;
          const isOpen = openDropdown === key;
          const isRightAligned = idx >= 3 || key === 'outlet' || key === 'dealer';

          // Filtered options based on inline search
          const filteredOptions = options.filter(opt =>
            opt.toLowerCase().includes(dropdownSearch.toLowerCase())
          );

          return (
            <div key={key} className={`relative flex-1 min-w-[130px] ${isOpen ? 'z-50' : 'z-10'}`}>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setDropdownSearch('');
                  setOpenDropdown(isOpen ? null : key);
                }}
                className={`w-full flex h-[40px] items-center justify-between gap-2 px-3.5 rounded-xl border socionix-filter-font transition-all cursor-pointer select-none ${
                  selectedCount > 0 
                    ? 'bg-primary-container/90 border-primary/40 text-primary shadow-2xs' 
                    : 'bg-bg-surface border-border-default/80 text-text-primary hover:bg-bg-surface-secondary/80 hover:border-border-emphasis'
                }`}
              >
                <span className="truncate font-normal socionix-filter-font">{label}</span>
                <div className="flex items-center gap-1.5 shrink-0">
                  {selectedCount > 0 && (
                    <span className="flex items-center justify-center w-4 h-4 rounded-full bg-primary text-white text-[10px] font-normal">
                      {selectedCount}
                    </span>
                  )}
                  <ChevronDown size={14} className={`text-text-tertiary shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-primary' : ''}`} />
                </div>
              </button>

              {/* Dropdown Menu */}
              {isOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => { setOpenDropdown(null); setDropdownSearch(''); }} />
                  <div className={`absolute top-full mt-2 ${isRightAligned ? 'right-0 left-auto' : 'left-0 right-auto'} min-w-[280px] max-w-[340px] w-max bg-bg-surface border border-border-default/90 shadow-lg shadow-slate-900/15 rounded-xl overflow-hidden z-50 animate-scale-in flex flex-col`}>
                    
                    {/* Header */}
                    <div className="px-5 pt-4 pb-3 border-b border-border-default/90 flex items-center justify-between bg-bg-surface shrink-0">
                      <span className="text-[11px] font-normal uppercase text-text-tertiary tracking-wider block">
                        {label}
                      </span>
                      {selectedCount > 0 && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setFilters(prev => ({ ...prev, [key]: [] }));
                          }}
                          className="text-[12px] font-normal text-error hover:underline cursor-pointer"
                        >
                          Clear ({selectedCount})
                        </button>
                      )}
                    </div>

                    {/* Search Input for dropdowns with multiple options */}
                    {options.length > 4 && (
                      <div className="p-2.5 pb-1 border-b border-border-default/80 bg-bg-page/50 shrink-0">
                        <div className="relative">
                          <input
                            type="text"
                            placeholder={`Search ${label.toLowerCase()}...`}
                            value={dropdownSearch}
                            onChange={(e) => setDropdownSearch(e.target.value)}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full h-8 pl-8 pr-3 bg-bg-surface border border-border-default rounded-lg text-[12px] font-normal text-text-primary placeholder:text-text-tertiary outline-none focus:border-primary transition-all"
                          />
                          <Search className="w-3.5 h-3.5 text-text-tertiary absolute left-2.5 top-1/2 -translate-y-1/2" />
                        </div>
                      </div>
                    )}

                    {/* Options List with explicit Scrollbar */}
                    <div className="p-2.5 max-h-[220px] overflow-y-auto flex flex-col gap-1 custom-scrollbar">
                      {filteredOptions.length > 0 ? (
                        filteredOptions.map(opt => {
                          const isChecked = selectedArr.includes(opt);
                          return (
                            <label
                              key={opt}
                              className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl cursor-pointer select-none transition-colors ${
                                isChecked ? 'bg-primary-container/70 hover:bg-primary-container' : 'hover:bg-bg-surface-secondary'
                              }`}
                              onClick={(e) => e.stopPropagation()}
                            >
                              <span className="text-[13px] font-normal text-text-primary leading-snug break-words flex-1 pr-1">
                                {opt}
                              </span>
                              <input
                                type="checkbox"
                                className="sr-only"
                                checked={isChecked}
                                onChange={() => {
                                  setFilters(prev => {
                                    const current = prev[key] || [];
                                    const updated = current.includes(opt)
                                      ? current.filter(item => item !== opt)
                                      : [...current, opt];
                                    return { ...prev, [key]: updated };
                                  });
                                }}
                              />
                              <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all shrink-0 ${
                                isChecked 
                                  ? 'bg-primary border-primary text-white shadow-2xs' 
                                  : 'border-border-emphasis bg-bg-surface hover:border-border-emphasis'
                              }`}>
                                {isChecked && <Check size={13} strokeWidth={3} />}
                              </div>
                            </label>
                          );
                        })
                      ) : (
                        <div className="py-4 text-center text-[13px] text-text-tertiary font-normal">
                          No matching options found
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
    </div>
  );
}

interface ApprovalsViewProps {
  onCreatePost?: (view: 'create-image-post') => void;
}

export function ApprovalsView({ onCreatePost }: ApprovalsViewProps) {
  const [filters, setFilters] = useState(initialFilters);
  const [activeAppliedFilters, setActiveAppliedFilters] = useState(initialFilters);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [dateRange, setDateRange] = useState<string>('Last 30 Days');
  const [platformFilter, setPlatformFilter] = useState<string[]>([]);
  const [postTypeFilter, setPostTypeFilter] = useState<string[]>([]);
  const [statusFilter, setStatusFilter] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'card' | 'table'>('table');
  const [selectedItem, setSelectedItem] = useState<ApprovalItem | null>(null);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isPageDropdownOpen, setIsPageDropdownOpen] = useState(false);
  const pageDropdownRef = useRef<HTMLDivElement>(null);

  // Click outside to close page size options dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (pageDropdownRef.current && !pageDropdownRef.current.contains(event.target as Node)) {
        setIsPageDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Reset page number on filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchText, dateRange, platformFilter, postTypeFilter, statusFilter, activeAppliedFilters]);

  const openPreview = (item: ApprovalItem) => setSelectedItem(item);
  const closePreview = () => setSelectedItem(null);

  const tableContainerRef = useRef<HTMLDivElement>(null);
  const [showTableShadow, setShowTableShadow] = useState(false);

  const checkTableScroll = useCallback(() => {
    const container = tableContainerRef.current;
    if (!container) return;
    const { scrollLeft, scrollWidth, clientWidth } = container;
    const canScrollRight = scrollWidth > clientWidth && scrollLeft < scrollWidth - clientWidth - 5;
    setShowTableShadow(canScrollRight);
  }, []);

  const handleApply = () => {
    setActiveAppliedFilters(filters);
    setIsFilterDrawerOpen(false);
  };

  const handleClear = () => {
    setFilters(initialFilters);
    setActiveAppliedFilters(initialFilters);
    setPlatformFilter([]);
    setPostTypeFilter([]);
    setStatusFilter([]);
    setSearchText('');
    setDateRange('Last 30 Days');
    setIsFilterDrawerOpen(false);
  };

  const filteredApprovals = approvalsData.filter(item => {
    // Search text filter
    if (searchText.trim() !== '') {
      const q = searchText.toLowerCase();
      const match = 
        item.outletName.toLowerCase().includes(q) ||
        item.requestedBy.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q) ||
        item.region.toLowerCase().includes(q) ||
        item.status.toLowerCase().includes(q);
      if (!match) return false;
    }

    // Date range filter
    if (dateRange && dateRange !== 'All Time') {
      let fromDate: Date | null = null;
      let toDate: Date | null = null;
      const now = new Date();

      if (dateRange.startsWith('Custom:')) {
        const rangeStr = dateRange.replace('Custom: ', '');
        const [startStr, endStr] = rangeStr.split(' to ');
        if (startStr && endStr) {
          fromDate = new Date(startStr);
          toDate = new Date(endStr);
        }
      } else {
        toDate = now;
        fromDate = new Date();
        if (dateRange === 'Today') {
          // fromDate remains today
        } else if (dateRange === 'Last 7 Days') {
          fromDate.setDate(now.getDate() - 7);
        } else if (dateRange === 'Last 30 Days') {
          fromDate.setDate(now.getDate() - 30);
        } else if (dateRange === 'Last 90 Days') {
          fromDate.setDate(now.getDate() - 90);
        }
      }

      if (fromDate && toDate) {
        const start = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate()).getTime();
        const end = new Date(toDate.getFullYear(), toDate.getMonth(), toDate.getDate(), 23, 59, 59, 999).getTime();
        const itemTime = parseRequestedDate(item.requestedDate).getTime();
        if (itemTime < start || itemTime > end) {
          return false;
        }
      }
    }

    // Platform filter
    if (platformFilter.length > 0) {
      if (!platformFilter.map(p => p.toLowerCase()).includes(item.platform)) {
        return false;
      }
    }
    
    // Post Type filter
    if (postTypeFilter.length > 0) {
      const match = postTypeFilter.some(t => {
        if (t === 'Reels') return item.type === 'Reel' || item.type === 'REEL' || item.type === 'Carousel';
        if (t === 'Cover Image') return item.type === 'Cover Image' || item.type === 'COVER_IMAGE';
        return item.type.toLowerCase() === t.toLowerCase();
      });
      if (!match) return false;
    }
    
    // Status filter
    if (statusFilter.length > 0) {
      const match = statusFilter.some(s => {
        if (s === 'Pending Approval') return item.status === 'Pending';
        if (s === 'Approved') return item.status === 'Published';
        return item.status.toLowerCase() === s.toLowerCase();
      });
      if (!match) return false;
    }
    
    // Categories filter
    if (activeAppliedFilters.category && activeAppliedFilters.category.length > 0) {
      const match = activeAppliedFilters.category.some(c => 
        item.category.toLowerCase() === c.toLowerCase()
      );
      if (!match) return false;
    }
    
    // Zone filter
    if (activeAppliedFilters.zone && activeAppliedFilters.zone.length > 0) {
      if (!activeAppliedFilters.zone.map(z => z.toLowerCase()).includes(item.zone.toLowerCase())) {
        return false;
      }
    }
    
    // Region filter
    if (activeAppliedFilters.region && activeAppliedFilters.region.length > 0) {
      if (!activeAppliedFilters.region.map(r => r.toLowerCase()).includes(item.region.toLowerCase())) {
        return false;
      }
    }

    // Dealer filter
    if (activeAppliedFilters.dealer && activeAppliedFilters.dealer.length > 0) {
      if (!activeAppliedFilters.dealer.map(d => d.toLowerCase()).includes(item.requestedBy.toLowerCase())) {
        return false;
      }
    }
    
    // Outlet filter
    if (activeAppliedFilters.outlet && activeAppliedFilters.outlet.length > 0) {
      const match = activeAppliedFilters.outlet.some(o => 
        item.outletName.toLowerCase().includes(o.toLowerCase())
      );
      if (!match) return false;
    }
    
    return true;
  });

  const visibleApprovals = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredApprovals.slice(start, start + pageSize);
  }, [filteredApprovals, currentPage, pageSize]);

  const totalPages = useMemo(() => {
    return Math.ceil(filteredApprovals.length / pageSize);
  }, [filteredApprovals, pageSize]);

  useEffect(() => {
    const container = tableContainerRef.current;
    if (!container) return;

    checkTableScroll();

    container.addEventListener('scroll', checkTableScroll, { passive: true });
    window.addEventListener('resize', checkTableScroll);

    const resizeObserver = new ResizeObserver(() => {
      checkTableScroll();
    });
    resizeObserver.observe(container);

    return () => {
      container.removeEventListener('scroll', checkTableScroll);
      window.removeEventListener('resize', checkTableScroll);
      resizeObserver.disconnect();
    };
  }, [viewMode, visibleApprovals, checkTableScroll]);

  const getPlatformPill = (platform: string) => {
    switch (platform) {
      case 'instagram':
        return (
          <div className="flex items-center gap-1 px-2 py-0.5 bg-[#FFF0F6] text-[#D0176F] border border-[#FFD6E8]/40 rounded-full w-fit text-[11px] font-normal select-none whitespace-nowrap">
            <PlatformIcon platform="instagram" size={13} />
            <span>Instagram</span>
          </div>
        );
      case 'facebook':
        return (
          <div className="flex items-center gap-1 px-2 py-0.5 bg-primary-container text-primary border border-[#BAE0FF]/40 rounded-full w-fit text-[11px] font-normal select-none whitespace-nowrap">
            <PlatformIcon platform="facebook" size={13} />
            <span>Facebook</span>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-bg-page overflow-hidden text-text-primary">
      {/* Title Header - matching Topbar styling */}
      <header className="min-h-[64px] lg:h-[72px] px-4 sm:px-6 lg:px-8 py-3 lg:py-0 flex flex-wrap items-center justify-between gap-3 bg-bg-surface shrink-0 border-b border-border-default z-20 relative select-none">
        <h1 className="text-[24px] leading-[30px] sm:text-[24px] leading-[30px] font-normal tracking-tight">Approvals</h1>
        <button 
          className="flex h-[40px] items-center gap-1.5 rounded-full bg-primary px-4 sm:px-5 text-[13px] sm:text-[14px] font-normal text-white transition-all hover:bg-primary-dark active:scale-95 cursor-pointer shadow-sm shadow-primary/10 hover:shadow-md shrink-0 whitespace-nowrap"
          onClick={() => onCreatePost && onCreatePost('create-image-post')}
        >
          <span>+ New Post</span>
        </button>
      </header>

      <div className="flex-1 overflow-y-auto flex flex-col min-h-0">
      {/* Horizontal 5-Filter Card Bar (Categories, Zone, Regions, Dealers, Outlets) — TOP POSITION */}
      <div className="bg-bg-surface px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-2 shrink-0 select-none">
        <SocionixFilterBar 
          filters={activeAppliedFilters}
          setFilters={setActiveAppliedFilters}
        />
      </div>

      {/* Metrics Row Container - white background matching StatsStrip style */}
      <div className="bg-bg-surface px-4 sm:px-6 lg:px-8 py-4 shrink-0 border-b border-border-default/50">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 select-none">
          {/* Approved & Published */}
          <div className="group relative flex items-center justify-between rounded-[20px] bg-bg-surface border border-border-default p-5 shadow-sm transition-all hover:shadow-md hover:border-primary duration-200">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-11 h-11 rounded-full bg-primary-container shrink-0">
                <BarChart3 size={18} strokeWidth={2.5} className="text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-[12px] font-normal text-text-tertiary uppercase tracking-wider">Approved & Published</span>
                <span className="text-[25px] font-normal text-text-primary mt-0.5 leading-none">3</span>
              </div>
            </div>
            <div className="flex items-center justify-center w-7 h-7 rounded-full bg-success-container text-on-success-container border border-success-container/40 shrink-0">
              <CheckCircle2 size={15} strokeWidth={2.5} />
            </div>
          </div>

          {/* Total Pending */}
          <div className="group relative flex items-center justify-between rounded-[20px] bg-bg-surface border border-border-default p-5 shadow-sm transition-all hover:shadow-md hover:border-primary duration-200">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-11 h-11 rounded-full bg-primary-container shrink-0">
                <BarChart3 size={18} strokeWidth={2.5} className="text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-[12px] font-normal text-text-tertiary uppercase tracking-wider">Approval Pending</span>
                <span className="text-[25px] font-normal text-text-primary mt-0.5 leading-none">0</span>
              </div>
            </div>
            <div className="flex items-center justify-center w-7 h-7 rounded-full bg-warning-container text-on-warning-container border border-warning-container/40 shrink-0">
              <Clock size={15} strokeWidth={2.5} />
            </div>
          </div>

          {/* Total Rejected */}
          <div className="group relative flex items-center justify-between rounded-[20px] bg-bg-surface border border-border-default p-5 shadow-sm transition-all hover:shadow-md hover:border-primary duration-200">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-11 h-11 rounded-full bg-primary-container shrink-0">
                <BarChart3 size={18} strokeWidth={2.5} className="text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-[12px] font-normal text-text-tertiary uppercase tracking-wider">Rejected Posts</span>
                <span className="text-[25px] font-normal text-text-primary mt-0.5 leading-none">0</span>
              </div>
            </div>
            <div className="flex items-center justify-center w-7 h-7 rounded-full bg-error-container text-on-error-container border border-error-container/40 shrink-0">
              <XCircle size={15} strokeWidth={2.5} />
            </div>
          </div>

          {/* Total Failed */}
          <div className="group relative flex items-center justify-between rounded-[20px] bg-bg-surface border border-border-default p-5 shadow-sm transition-all hover:shadow-md hover:border-primary duration-200">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-11 h-11 rounded-full bg-primary-container shrink-0">
                <BarChart3 size={18} strokeWidth={2.5} className="text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-[12px] font-normal text-text-tertiary uppercase tracking-wider">Failed Posts</span>
                <span className="text-[25px] font-normal text-text-primary mt-0.5 leading-none">1</span>
              </div>
            </div>
            <div className="flex items-center justify-center w-7 h-7 rounded-full bg-error-container text-on-error-container border border-error-container/40 shrink-0">
              <AlertCircle size={15} strokeWidth={2.5} />
            </div>
          </div>
        </div>
      </div>

      {/* Utilities/Filters bar - moved out, bg-bg-surface, full-width, styled like dashboard */}
      <div className="bg-bg-surface px-4 sm:px-6 lg:px-8 py-3 shrink-0 border-b border-border-default/50 select-none z-30 relative">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Left Side: Search + Quick Filters */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 w-full xl:w-auto">
            <div className="relative w-full sm:w-auto min-w-0">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary" />
              <input
                type="text"
                placeholder="Search approvals..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="w-full sm:w-[240px] md:w-[280px] h-[38px] pl-10 pr-4 rounded-xl border border-border-default bg-bg-surface text-[13px] text-text-secondary placeholder:text-text-tertiary outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all shadow-sm"
              />
            </div>
            
            <QuickFilter
              label="Platform"
              options={FILTER_OPTIONS.platform}
              selected={platformFilter}
              onChange={setPlatformFilter}
            />
            <QuickFilter
              label="Post Type"
              options={FILTER_OPTIONS.postType}
              selected={postTypeFilter}
              onChange={setPostTypeFilter}
            />
            <QuickFilter
              label="Status"
              options={FILTER_OPTIONS.status}
              selected={statusFilter}
              onChange={setStatusFilter}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            {/* View Switcher */}
            <div className="flex items-center bg-bg-surface-secondary border border-border-default rounded-xl p-1">
              <button
                type="button"
                onClick={() => setViewMode('table')}
                title="Table View"
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-normal transition-all cursor-pointer ${
                  viewMode === 'table'
                    ? 'bg-bg-surface text-primary shadow-sm border border-border-default'
                    : 'text-text-tertiary hover:text-text-secondary'
                }`}
              >
                <List size={13} />
                <span>Table</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('card')}
                title="Card View"
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-normal transition-all cursor-pointer ${
                  viewMode === 'card'
                    ? 'bg-bg-surface text-primary shadow-sm border border-border-default'
                    : 'text-text-tertiary hover:text-text-secondary'
                }`}
              >
                <LayoutGrid size={13} />
                <span>Card</span>
              </button>
            </div>

            <DateFilter 
              selected={dateRange} 
              onChange={setDateRange} 
            />
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-4 sm:p-6 lg:p-8 relative z-10">

        {/* ══ CARD VIEW ══ */}
        {viewMode === 'card' && (
          <>
          {visibleApprovals.length > 0 ? (
            <div className="flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {visibleApprovals.map((item) => (
                  <motion.div
                    key={item.sNo}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, ease: 'easeOut' }}
                    className="group relative bg-bg-surface border border-border-default rounded-[20px] shadow-sm hover:shadow-lg hover:border-primary/30 transition-all duration-200 overflow-hidden flex flex-col cursor-pointer"
                  >
                    {/* Image */}
                    <div className="relative w-full aspect-[4/3] overflow-hidden bg-bg-surface-secondary">
                      <img
                        src={item.previewImage}
                        alt={item.outletName}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=600'; }}
                      />
                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                      {/* Status badge — top right */}
                      <div className="absolute top-3 right-3">
                        <StatusBadge status={item.status} />
                      </div>
                      {/* Platform pill — bottom left */}
                      <div className="absolute bottom-3 left-3">
                        {getPlatformPill(item.platform)}
                      </div>
                      {/* Type tag — bottom right */}
                      <div className="absolute bottom-3 right-3">
                        <span className="text-[10px] font-normal text-white bg-black/40 backdrop-blur-sm border border-white/20 rounded-full px-2.5 py-0.5">
                          {item.type}
                        </span>
                      </div>
                    </div>

                    {/* Body */}
                    <div className="flex flex-col gap-2.5 p-4 flex-1">
                      <p className="text-[13px] font-normal text-text-primary leading-snug line-clamp-2">
                        {item.outletName}
                      </p>

                      <div className="flex flex-col gap-1 text-[12px] text-text-tertiary font-normal">
                        <div className="truncate">
                          Requested On: {item.requestedDate}
                        </div>
                        {item.scheduledDate && (
                          <div className="truncate">
                            Scheduled On: {item.scheduledDate}
                          </div>
                        )}
                        {item.publishedDate && (
                          <div className="truncate">
                            Published On: {item.publishedDate}
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-1.5 mt-0.5">
                        <span className="text-[11px] font-normal text-text-secondary bg-bg-surface-secondary border border-border-default rounded-full px-2.5 py-0.5">{item.zone}</span>
                        <span className="text-[11px] font-normal text-text-secondary bg-bg-surface-secondary border border-border-default rounded-full px-2.5 py-0.5">{item.region}</span>
                        <span className="text-[11px] font-normal text-text-secondary bg-bg-surface-secondary border border-border-default rounded-full px-2.5 py-0.5">{item.category}</span>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between px-4 py-3 border-t border-border-default bg-bg-surface-secondary/60">
                      <span className="text-[12px] font-normal text-text-tertiary truncate max-w-[130px]">{item.requestedBy}</span>
                      <button
                        type="button"
                        onClick={() => openPreview(item)}
                        className="flex items-center gap-1.5 text-[12px] font-normal text-primary hover:text-primary-dark transition-colors cursor-pointer"
                      >
                        <Eye size={13} />
                        View
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Card View Pagination Footer (wrapped inside white rounded card for styling consistency) */}
              <div className="bg-bg-surface border border-border-default rounded-[20px] shadow-sm overflow-hidden flex flex-col mt-4">
                <div className="min-h-16 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 select-none bg-bg-surface text-[13px] font-normal text-text-secondary">
                  {/* Left side: counter */}
                  <span className="text-[11px] font-normal text-text-tertiary uppercase tracking-wider">
                    Showing {filteredApprovals.length > 0 ? (currentPage - 1) * pageSize + 1 : 0} – {Math.min(currentPage * pageSize, filteredApprovals.length)} of {filteredApprovals.length} approvals
                  </span>

                  {/* Right side: Pagination controls */}
                  <div className="flex items-center gap-4 relative">
                    
                    {/* Previous page chevron */}
                    <button 
                      type="button" 
                      onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                      disabled={currentPage === 1}
                      className="w-8 h-8 flex items-center justify-center border border-border-default rounded-lg text-text-tertiary hover:bg-bg-surface-secondary disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition-colors bg-bg-surface shadow-sm"
                      title="Previous Page"
                    >
                      <ChevronLeft size={16} />
                    </button>

                    {/* Active page number */}
                    <span className="w-8 h-8 flex items-center justify-center border border-primary rounded-lg text-primary text-[13px] font-normal bg-primary/5 shadow-sm">
                      {currentPage}
                    </span>

                    {/* Next page chevron */}
                    <button 
                      type="button" 
                      onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                      disabled={currentPage === totalPages || totalPages === 0}
                      className="w-8 h-8 flex items-center justify-center border border-border-default rounded-lg text-text-tertiary hover:bg-bg-surface-secondary disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition-colors bg-bg-surface shadow-sm"
                      title="Next Page"
                    >
                      <ChevronRight size={16} />
                    </button>

                    {/* Items per page selector dropdown */}
                    <div className="relative">
                      <button 
                        type="button"
                        onClick={() => setIsPageDropdownOpen(!isPageDropdownOpen)}
                        className="flex items-center gap-1.5 px-3 py-1.5 border border-border-default rounded-lg text-[12px] font-normal text-text-secondary bg-bg-surface hover:bg-bg-surface-secondary cursor-pointer transition-colors shadow-sm"
                      >
                        <span>{pageSize} / page</span>
                        <ChevronDown size={14} className="text-text-tertiary" />
                      </button>

                      {/* Dropdown Menu */}
                      {isPageDropdownOpen && (
                        <div className="absolute bottom-full right-0 mb-1 w-28 bg-bg-surface border border-border-default shadow-lg rounded-xl py-1 z-30 flex flex-col">
                          {[10, 25, 50].map(size => (
                            <button
                              key={size}
                              type="button"
                              onClick={() => {
                                setPageSize(size);
                                setCurrentPage(1);
                                setIsPageDropdownOpen(false);
                              }}
                              className={`px-3 py-1.5 text-left text-[12px] font-normal hover:bg-bg-surface-secondary transition-colors cursor-pointer ${pageSize === size ? 'text-primary bg-primary-container/20 font-normal' : 'text-text-secondary'}`}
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
          ) : (
            <div className="flex flex-col items-center justify-center py-24 text-text-tertiary">
              <div className="w-16 h-16 rounded-xl bg-bg-surface-secondary border border-border-default flex items-center justify-center mb-4">
                <Eye size={24} className="opacity-30" />
              </div>
              <p className="text-[14px] font-normal text-text-secondary">No approvals found</p>
              <p className="text-[13px] font-normal text-text-tertiary mt-1">Try adjusting your filters or search query</p>
            </div>
          )}
          </>
        )}

        {/* ══ TABLE VIEW ══ */}
        {viewMode === 'table' && (
          <div className="bg-bg-surface border border-border-default rounded-[20px] shadow-sm overflow-hidden flex flex-col">
            <div className="overflow-x-auto" ref={tableContainerRef} tabIndex={0} role="region" aria-label="Approvals table">
              <table className="w-full text-left border-collapse min-w-[1000px]">
                <thead>
                  <tr className="bg-bg-surface-secondary border-b border-border-default select-none text-[11px] font-normal text-text-tertiary uppercase tracking-widest">
                    <th className="px-4 py-3 w-12 text-center">S.No</th>
                    <th className="px-4 py-3 w-[220px]">Date & Time ↓</th>
                    <th className="px-4 py-3 w-18 min-w-[72px]">Preview</th>
                    <th className="px-4 py-3">Type</th>
                    <th className="px-4 py-3">Platform</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Zone</th>
                    <th className="px-4 py-3">Region</th>
                    <th className="px-4 py-3">Outlet Name</th>
                    <th className="px-4 py-3">Requested By</th>
                    <th className="px-4 py-3">Status</th>
                    <th className={`px-4 py-3 text-center w-16 sticky right-0 bg-bg-surface-secondary z-10 border-l transition-all duration-200 ${showTableShadow ? 'border-border-emphasis shadow-[-8px_0_12px_-4px_rgba(0,0,0,0.15)]' : 'border-transparent shadow-none'}`}>
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {visibleApprovals.length > 0 ? (
                    visibleApprovals.map((item) => (
                      <tr
                        key={item.sNo}
                        className="group border-b border-border-default bg-bg-surface transition-colors hover:bg-bg-surface-secondary"
                      >
                        <td className="px-4 py-3 text-center font-normal text-text-tertiary text-[13px] align-middle">{item.sNo}</td>
                        <td className="px-4 py-3 align-middle">
                          <div className="flex flex-col gap-0.5 text-text-secondary text-[12px] font-normal">
                            <div className="whitespace-nowrap">
                              Requested On: {item.requestedDate}
                            </div>
                            {item.scheduledDate && (
                              <div className="text-text-tertiary text-[11px] whitespace-nowrap mt-0.5">
                                Scheduled On: {item.scheduledDate}
                              </div>
                            )}
                            {item.publishedDate && (
                              <div className="text-text-tertiary text-[11px] whitespace-nowrap mt-0.5">
                                Published On: {item.publishedDate}
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3 align-middle w-18 min-w-[72px]">
                          <div className="w-10 h-10 rounded-lg overflow-hidden border border-border-default shadow-sm bg-bg-surface-secondary shrink-0">
                            <img src={item.previewImage} alt="Thumbnail" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=200'; }} />
                          </div>
                        </td>
                        <td className="px-4 py-3 text-[13px] font-normal text-text-secondary align-middle whitespace-nowrap">{item.type}</td>
                        <td className="px-4 py-3 text-[13px] font-normal text-text-secondary align-middle">
                          <div className="flex items-center gap-2">
                            <PlatformIcon platform={item.platform} size={18} />
                            <span className="capitalize">{item.platform}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-[13px] font-normal text-text-secondary align-middle whitespace-nowrap">{item.category}</td>
                        <td className="px-4 py-3 text-[13px] font-normal text-text-secondary align-middle whitespace-nowrap">{item.zone}</td>
                        <td className="px-4 py-3 text-[13px] font-normal text-text-secondary align-middle whitespace-nowrap">{item.region}</td>
                        <td className="px-4 py-3 text-[13px] font-normal text-text-secondary max-w-[180px] truncate align-middle">{item.outletName}</td>
                        <td className="px-4 py-3 text-[13px] font-normal text-text-secondary align-middle whitespace-nowrap">{item.requestedBy}</td>
                        <td className="px-4 py-3 align-middle">
                          <StatusBadge status={item.status} />
                        </td>
                        <td className={`px-4 py-3 text-center align-middle sticky right-0 z-10 border-l bg-bg-surface transition-all duration-200 group-hover:bg-bg-surface-secondary ${showTableShadow ? 'border-border-emphasis shadow-[-8px_0_12px_-4px_rgba(0,0,0,0.15)]' : 'border-transparent shadow-none'}`}>
                          <button type="button" onClick={() => openPreview(item)} className="w-8 h-8 rounded-lg border border-border-default bg-bg-surface hover:bg-bg-surface-secondary text-text-tertiary hover:text-text-primary flex items-center justify-center shadow-sm cursor-pointer transition-colors" title="View Details">
                            <Eye size={14} />
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={12} className="px-4 py-12 text-center text-text-tertiary text-[13px] font-normal">
                        No approvals match your current filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Table Footer: Interactive Pagination */}
            <div className="h-16 px-6 border-t border-border-default flex items-center justify-between select-none shrink-0 bg-bg-surface text-[13px] font-normal text-text-secondary">
              {/* Left side: counter */}
              <span className="text-[11px] font-normal text-text-tertiary uppercase tracking-wider">
                Showing {filteredApprovals.length > 0 ? (currentPage - 1) * pageSize + 1 : 0} – {Math.min(currentPage * pageSize, filteredApprovals.length)} of {filteredApprovals.length} approvals
              </span>

              {/* Right side: Pagination controls */}
              <div className="flex items-center gap-4 relative" ref={pageDropdownRef}>
                
                {/* Previous page chevron */}
                <button 
                  type="button" 
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="w-8 h-8 flex items-center justify-center border border-border-default rounded-lg text-text-tertiary hover:bg-bg-surface-secondary disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition-colors bg-bg-surface shadow-sm"
                  title="Previous Page"
                >
                  <ChevronLeft size={16} />
                </button>

                {/* Active page number */}
                <span className="w-8 h-8 flex items-center justify-center border border-primary rounded-lg text-primary text-[13px] font-normal bg-primary/5 shadow-sm">
                  {currentPage}
                </span>

                {/* Next page chevron */}
                <button 
                  type="button" 
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages || totalPages === 0}
                  className="w-8 h-8 flex items-center justify-center border border-border-default rounded-lg text-text-tertiary hover:bg-bg-surface-secondary disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition-colors bg-bg-surface shadow-sm"
                  title="Next Page"
                >
                  <ChevronRight size={16} />
                </button>

                {/* Items per page selector dropdown */}
                <div className="relative">
                  <button 
                    type="button"
                    onClick={() => setIsPageDropdownOpen(!isPageDropdownOpen)}
                    className="flex items-center gap-1.5 px-3 py-1.5 border border-border-default rounded-lg text-[12px] font-normal text-text-secondary bg-bg-surface hover:bg-bg-surface-secondary cursor-pointer transition-colors shadow-sm"
                  >
                    <span>{pageSize} / page</span>
                    <ChevronDown size={14} className="text-text-tertiary" />
                  </button>

                  {/* Dropdown Menu */}
                  {isPageDropdownOpen && (
                    <div className="absolute bottom-full right-0 mb-1 w-28 bg-bg-surface border border-border-default shadow-lg rounded-xl py-1 z-30 flex flex-col">
                      {[10, 25, 50].map(size => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => {
                            setPageSize(size);
                            setCurrentPage(1);
                            setIsPageDropdownOpen(false);
                          }}
                          className={`px-3 py-1.5 text-left text-[12px] font-normal hover:bg-bg-surface-secondary transition-colors cursor-pointer ${pageSize === size ? 'text-primary bg-primary-container/20 font-normal' : 'text-text-secondary'}`}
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
        )}

      </div>


      {/* Post Preview Modal */}
      {selectedItem && (
        <PostPreviewModal item={selectedItem} onClose={closePreview} />
      )}

      {/* Filter Drawer overlay */}
      <AnimatePresence>
        {isFilterDrawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFilterDrawerOpen(false)}
              className="absolute inset-0 z-40 bg-black/25 backdrop-blur-[2px] transition-opacity"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              className="absolute top-0 right-0 h-full w-[360px] bg-bg-surface shadow-2xl flex flex-col z-50 border-l border-border-default font-sans"
            >
              <div className="flex items-center justify-between px-6 py-5 border-b border-border-default shrink-0">
                <h3 className="text-[16px] font-normal text-text-primary">Filters</h3>
                <button
                  onClick={() => setIsFilterDrawerOpen(false)}
                  className="p-1 rounded-full text-text-tertiary hover:bg-bg-surface-secondary hover:text-text-secondary transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-5">
                <FilterDropdown
                  label="Channel"
                  options={FILTER_OPTIONS.channel}
                  selected={filters.channel}
                  onChange={(val) => setFilters({ ...filters, channel: val })}
                  searchPlaceholder="Search channel..."
                />
                <FilterDropdown
                  label="Zone"
                  options={FILTER_OPTIONS.zone}
                  selected={filters.zone}
                  onChange={(val) => setFilters({ ...filters, zone: val })}
                />
                <FilterDropdown
                  label="Region"
                  options={FILTER_OPTIONS.region}
                  selected={filters.region}
                  onChange={(val) => setFilters({ ...filters, region: val })}
                  searchPlaceholder="Search region..."
                />
                <FilterDropdown
                  label="City"
                  options={FILTER_OPTIONS.city}
                  selected={filters.city}
                  onChange={(val) => setFilters({ ...filters, city: val })}
                  searchPlaceholder="Search city..."
                />
                <FilterDropdown
                  label="Parent Dealer"
                  options={FILTER_OPTIONS.dealer}
                  selected={filters.dealer}
                  onChange={(val) => setFilters({ ...filters, dealer: val })}
                  searchPlaceholder="Search parent dealer..."
                />
                <FilterDropdown
                  label="Service Type"
                  options={FILTER_OPTIONS.serviceType}
                  selected={filters.serviceType}
                  onChange={(val) => setFilters({ ...filters, serviceType: val })}
                />
                <FilterDropdown
                  label="Outlet"
                  options={FILTER_OPTIONS.outlet}
                  selected={filters.outlet}
                  onChange={(val) => setFilters({ ...filters, outlet: val })}
                  searchPlaceholder="Search outlet..."
                />
              </div>

              <div className="p-6 border-t border-border-default bg-bg-surface shrink-0 flex gap-4">
                <button
                  type="button"
                  onClick={handleApply}
                  className="bg-primary hover:bg-primary-dark text-white font-normal px-6 py-3 rounded-lg text-[13px] flex-1 tracking-wide shadow-md shadow-primary/10 cursor-pointer active:scale-[0.98] transition-all"
                >
                  APPLY
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  className="border border-primary text-primary hover:bg-primary-container/50 font-normal px-6 py-3 rounded-lg text-[13px] flex-1 tracking-wide cursor-pointer active:scale-[0.98] transition-all"
                >
                  CLEAR
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      </div>
    </div>
  );
}
