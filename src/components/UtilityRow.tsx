import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Calendar, ChevronDown, Check, ChevronLeft, ChevronRight, SlidersHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DayPicker, DateRange } from 'react-day-picker';
import 'react-day-picker/style.css';
import { format } from 'date-fns';
import { SocionixMultiFilter, SocionixSingleFilter } from './SocionixFilterDropdown';
import { Post } from '../types';

export function DateFilter({ selected, onChange, align = 'right', className = '' }: { selected: string, onChange: (selected: string) => void, align?: 'left' | 'right', className?: string }) {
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
            className={`flex items-center justify-between py-3 cursor-pointer text-[13px] font-semibold transition-all text-left focus:outline-none ${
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
    <div className={`relative ${isOpen ? 'z-50' : 'z-20'} ${className}`} ref={ref}>
      <button 
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        title={labelText}
        className="flex w-full h-[40px] items-center justify-between gap-2 px-3.5 rounded-xl border border-slate-200/80 bg-white text-slate-800 hover:bg-slate-50/80 hover:border-slate-300 socionix-filter-font transition-all cursor-pointer select-none focus:outline-none whitespace-nowrap"
      >
        <div className="flex items-center gap-2 min-w-0">
          <Calendar className="w-4 h-4 text-primary shrink-0" />
          <span className="font-bold socionix-filter-font truncate">{labelText}</span>
        </div>
        <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180 text-blue-600' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className={`absolute top-full ${align === 'left' ? 'left-0' : 'left-0 sm:left-auto sm:right-0'} mt-2 bg-white border border-border-default shadow-2xl shadow-slate-900/15 rounded-[18px] z-50 overflow-hidden date-range-popover flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-slate-100 w-[min(340px,calc(100vw-2rem))] md:w-[580px] max-h-[80dvh] overflow-y-auto md:max-h-none md:overflow-visible ${align === 'left' ? 'origin-top-left' : 'origin-top-left sm:origin-top-right'}`}
          >
            {/* Left Side: Preset List */}
            <div className="w-full md:w-[200px] bg-bg-surface-secondary/70 py-5 flex flex-col shrink-0">
              <div className="px-4.5 pb-3.5 text-[9px] font-extrabold text-text-tertiary uppercase tracking-widest">
                Preset Periods
              </div>
              {renderOptionList()}
            </div>

            {/* Right Side: Calendar View */}
            <div className="p-5 flex flex-col bg-white flex-1 relative overflow-visible" onClick={(e) => e.stopPropagation()}>
              
              {/* Header with Title and Inputs */}
              <div className="flex flex-col gap-3 mb-4 pb-3.5 border-b border-border-default shrink-0">
                <div className="text-left">
                  <h4 className="text-[13.5px] font-extrabold text-text-primary whitespace-nowrap">Select custom range</h4>
                  <p className="text-[11px] text-text-tertiary font-medium mt-0.5 whitespace-nowrap">Pick a start and end date</p>
                </div>

                {/* Date Input Boxes */}
                <div className="flex items-center gap-1.5 justify-start">
                  <div className="flex flex-col gap-0.5">
                    <label className="text-[8px] font-extrabold text-text-tertiary uppercase tracking-wider pl-0.5">
                      Start Date
                    </label>
                    <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[11px] font-semibold transition-all w-[115px] h-8.5 ${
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
                  
                  <span className="text-slate-300 self-end mb-2.5 font-light text-[12px]">→</span>
                  
                  <div className="flex flex-col gap-0.5">
                    <label className="text-[8px] font-extrabold text-text-tertiary uppercase tracking-wider pl-0.5">
                      End Date
                    </label>
                    <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[11px] font-semibold transition-all w-[115px] h-8.5 ${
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
                    font-weight: 700;
                    color: #334155;
                    text-align: left;
                    margin-left: 10px;
                    margin-bottom: 2px;
                    text-transform: capitalize;
                  }
                  .custom-calendar-wrapper .rdp-weekday {
                    font-size: 10.5px;
                    font-weight: 700;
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
                    font-weight: 500;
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
                    font-weight: 700 !important;
                    border: none !important;
                  }
                  .custom-calendar-wrapper .rdp-range_end .rdp-day_button {
                    background-color: #1976D2 !important;
                    color: white !important;
                    border-radius: 9999px !important;
                    font-weight: 700 !important;
                    border: none !important;
                  }
                  .custom-calendar-wrapper .rdp-selected .rdp-day_button {
                    background-color: #1976D2 !important;
                    color: white !important;
                    font-weight: 700 !important;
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
                  className="px-4.5 py-2 rounded-xl text-[12.5px] font-semibold text-text-secondary hover:bg-bg-surface-secondary hover:text-text-primary transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="button"
                  onClick={handleApplyCustom}
                  disabled={!range?.from || !range?.to}
                  className="bg-gradient-to-r from-primary to-primary disabled:from-slate-200 disabled:to-slate-200 disabled:text-text-tertiary disabled:cursor-not-allowed text-white px-5.5 py-2 rounded-xl text-[12.5px] font-bold hover:brightness-110 active:scale-[0.98] transition-all shadow-md shadow-primary/10 cursor-pointer"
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

export interface Filters {
  postedBy: string[];
  platform: string[];
  postType: string[];
  dateRange: string;
  businessVertical: string;
  zone: string;
  region: string;
  dealerGroup: string;
  dealer: string;
}

export function getPostBusinessVertical(post: Post): 'Two Wheelers' | 'Four Wheelers' | 'Premium Motorcycles' {
  const haystack = `${post.accountName} ${post.caption} ${post.hashtags.join(' ')}`.toLowerCase();
  if (
    haystack.includes('adv 390') ||
    haystack.includes('enduro') ||
    haystack.includes('fmsci') ||
    haystack.includes('ktmadventure')
  ) {
    return 'Premium Motorcycles';
  }
  if (
    haystack.includes('drive in style') ||
    haystack.includes('socionix motors') ||
    haystack.includes('test track') ||
    haystack.includes('new dealership')
  ) {
    return 'Four Wheelers';
  }
  return 'Two Wheelers';
}

export function getDealerGroupName(outletName: string): string {
  const lower = outletName.toLowerCase();
  if (lower.startsWith('kin automotive')) return 'Kin Automotive';
  if (lower.startsWith('highway motor')) return 'Highway Motors';
  if (lower.startsWith('north automotive')) return 'North Automotive';
  if (lower.startsWith('vegas motor')) return 'Vegas Motor';
  if (lower.startsWith('metro auto')) return 'Metro Auto Center';
  if (lower.startsWith('bay area')) return 'Bay Area Automotive';
  if (lower.startsWith('dallas wheels')) return 'Dallas Wheels';
  if (lower.startsWith('pacific coast')) return 'Pacific Coast Motors';
  return outletName.split(' ').slice(0, 2).join(' ');
}

function toTitleCase(value: string): string {
  return value
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export function UtilityRow({ 
  filters, 
  onFilterChange,
  posts = []
}: { 
  filters?: Filters, 
  onFilterChange?: (filters: Filters) => void,
  posts?: Post[]
}) {
  const currentFilters: Filters = filters || {
    postedBy: [],
    platform: [],
    postType: [],
    dateRange: 'Last 30 Days',
    businessVertical: 'All',
    zone: 'All',
    region: 'All',
    dealerGroup: 'All',
    dealer: 'All'
  };

  const [stagedPlatform, setStagedPlatform] = useState<string>(
    currentFilters.platform.length === 1 ? currentFilters.platform[0] : 'All'
  );
  const [stagedVertical, setStagedVertical] = useState<string>(currentFilters.businessVertical || 'All');
  const [stagedZone, setStagedZone] = useState<string>(currentFilters.zone || 'All');
  const [stagedRegion, setStagedRegion] = useState<string>(currentFilters.region || 'All');
  const [stagedDealerGroup, setStagedDealerGroup] = useState<string>(currentFilters.dealerGroup || 'All');
  const [stagedDealer, setStagedDealer] = useState<string>(currentFilters.dealer || 'All');

  useEffect(() => {
    setStagedPlatform(currentFilters.platform.length === 1 ? currentFilters.platform[0] : 'All');
    setStagedVertical(currentFilters.businessVertical || 'All');
    setStagedZone(currentFilters.zone || 'All');
    setStagedRegion(currentFilters.region || 'All');
    setStagedDealerGroup(currentFilters.dealerGroup || 'All');
    setStagedDealer(currentFilters.dealer || 'All');
  }, [
    currentFilters.platform,
    currentFilters.businessVertical,
    currentFilters.zone,
    currentFilters.region,
    currentFilters.dealerGroup,
    currentFilters.dealer
  ]);

  const regionOptions = useMemo(() => {
    const raw = Array.from(new Set(posts.flatMap(p => p.outlets.map(o => o.region).filter(Boolean))));
    const formatted = raw.length > 0 ? raw.map(toTitleCase).sort() : ['Delhi', 'Bangalore', 'Kolkata', 'Mumbai'];
    return ['All', ...formatted];
  }, [posts]);

  const dealerGroupOptions = useMemo(() => {
    const raw = Array.from(new Set(posts.flatMap(p => p.outlets.map(o => getDealerGroupName(o.name)).filter(Boolean)))).sort();
    return ['All', ...raw];
  }, [posts]);

  const dealerOptions = useMemo(() => {
    const raw = Array.from(new Set(posts.flatMap(p => p.outlets.map(o => o.name).filter(Boolean)))).sort();
    return ['All', ...raw];
  }, [posts]);

  const handleChange = (key: keyof Filters, value: any) => {
    if (onFilterChange) {
      onFilterChange({ ...currentFilters, [key]: value });
    }
  };

  const handleApplyFilters = () => {
    if (onFilterChange) {
      onFilterChange({
        ...currentFilters,
        platform: stagedPlatform === 'All' ? [] : [stagedPlatform],
        businessVertical: stagedVertical,
        zone: stagedZone,
        region: stagedRegion,
        dealerGroup: stagedDealerGroup,
        dealer: stagedDealer
      });
    }
  };

  const handleClearFilters = () => {
    setStagedPlatform('All');
    setStagedVertical('All');
    setStagedZone('All');
    setStagedRegion('All');
    setStagedDealerGroup('All');
    setStagedDealer('All');
    if (onFilterChange) {
      onFilterChange({
        postedBy: [],
        platform: [],
        postType: [],
        dateRange: currentFilters.dateRange,
        businessVertical: 'All',
        zone: 'All',
        region: 'All',
        dealerGroup: 'All',
        dealer: 'All'
      });
    }
  };

  const activeFilterCount =
    (currentFilters.postedBy.length > 0 ? 1 : 0) +
    (currentFilters.postType.length > 0 ? 1 : 0) +
    (currentFilters.platform.length > 0 ? 1 : 0) +
    (currentFilters.businessVertical !== 'All' ? 1 : 0) +
    (currentFilters.zone !== 'All' ? 1 : 0) +
    (currentFilters.region !== 'All' ? 1 : 0) +
    (currentFilters.dealerGroup !== 'All' ? 1 : 0) +
    (currentFilters.dealer !== 'All' ? 1 : 0);

  return (
    <div className="bg-white px-4 sm:px-6 lg:px-8 py-3 border-b border-border-default shrink-0 relative z-30">
      <div className="bg-white border border-slate-200/90 rounded-[20px] shadow-2xs flex flex-col">
        {/* Structured Header Bar: Label + Active Count + Date Range + Actions */}
        <div className="bg-slate-50/75 rounded-t-[20px] px-3.5 sm:px-4 py-2.5 border-b border-slate-200/70 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-6 h-6 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-[#1867FF] shrink-0">
              <SlidersHorizontal className="w-3.5 h-3.5" />
            </div>
            <span className="text-[12.5px] font-bold text-slate-800 tracking-tight whitespace-nowrap">
              Filter Posts
            </span>
            {activeFilterCount > 0 ? (
              <span className="px-2 py-0.5 rounded-full bg-blue-50 border border-blue-200/80 text-[#1867FF] text-[10.5px] font-bold tabular-nums whitespace-nowrap">
                {activeFilterCount} active
              </span>
            ) : (
              <span className="hidden md:inline-block text-[11px] font-medium text-slate-400 truncate">
                Narrow down by channel, format &amp; dealer network
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end">
            <DateFilter 
              selected={currentFilters.dateRange} 
              onChange={(val) => handleChange('dateRange', val)} 
              className="flex-1 sm:flex-initial min-w-[160px]"
            />
            <button
              type="button"
              onClick={handleApplyFilters}
              className="h-[40px] px-4 bg-[#1867FF] hover:bg-blue-700 active:scale-[0.98] text-white socionix-filter-font rounded-xl shadow-2xs transition-all cursor-pointer shrink-0"
            >
              Apply
            </button>
            <button
              type="button"
              onClick={handleClearFilters}
              className="h-[40px] px-3.5 bg-white border border-slate-200/80 hover:bg-slate-50 hover:border-slate-300 active:scale-[0.98] text-slate-700 socionix-filter-font rounded-xl transition-all cursor-pointer shrink-0"
            >
              Clear
            </button>
          </div>
        </div>

        {/* 4x2 Symmetrical Filter Grid */}
        <div className="p-3.5 sm:p-4 grid grid-cols-2 lg:grid-cols-4 gap-2.5 items-center">
          <SocionixMultiFilter
            label="Posted By"
            options={['AGL', 'Brands', 'Dealer']}
            selected={currentFilters.postedBy}
            onChange={(val) => handleChange('postedBy', val)}
            className="w-full"
          />
          <SocionixMultiFilter
            label="Post Type"
            options={['Image', 'Video', 'Carousel', 'Reel', 'Story', 'Cover Image']}
            selected={currentFilters.postType}
            onChange={(val) => handleChange('postType', val)}
            className="w-full"
          />
          <SocionixSingleFilter
            label="Platform"
            value={stagedPlatform}
            defaultValue="All"
            onChange={setStagedPlatform}
            options={[
              { value: 'All', label: 'All Platforms' },
              { value: 'Facebook', label: 'Facebook', dotColor: '#1877F2' },
              { value: 'Instagram', label: 'Instagram', dotColor: '#E1306C' }
            ]}
            className="w-full"
          />
          <SocionixSingleFilter
            label="Business Vertical"
            value={stagedVertical}
            defaultValue="All"
            onChange={setStagedVertical}
            options={[
              { value: 'All', label: 'All Verticals' },
              { value: 'Two Wheelers', label: 'Two Wheelers' },
              { value: 'Four Wheelers', label: 'Four Wheelers' },
              { value: 'Premium Motorcycles', label: 'Premium Motorcycles' }
            ]}
            className="w-full"
            align="right"
          />

          <SocionixSingleFilter
            label="Zones"
            value={stagedZone}
            defaultValue="All"
            onChange={setStagedZone}
            options={[
              { value: 'All', label: 'All Zones' },
              { value: 'North', label: 'North' },
              { value: 'South', label: 'South' },
              { value: 'East', label: 'East' },
              { value: 'West', label: 'West' }
            ]}
            className="w-full"
          />

          <SocionixSingleFilter
            label="Regions"
            value={stagedRegion}
            defaultValue="All"
            onChange={setStagedRegion}
            options={regionOptions.map(opt => ({ value: opt, label: opt === 'All' ? 'All Regions' : opt }))}
            className="w-full"
          />

          <SocionixSingleFilter
            label="Dealer Group"
            value={stagedDealerGroup}
            defaultValue="All"
            onChange={setStagedDealerGroup}
            options={dealerGroupOptions.map(opt => ({ value: opt, label: opt === 'All' ? 'All Groups' : opt }))}
            className="w-full"
            align="right"
          />

          <SocionixSingleFilter
            label="Dealer"
            value={stagedDealer}
            defaultValue="All"
            onChange={setStagedDealer}
            options={dealerOptions.map(opt => ({ value: opt, label: opt === 'All' ? 'All Dealers' : opt }))}
            className="w-full"
            align="right"
          />
        </div>
      </div>
    </div>
  );
}
