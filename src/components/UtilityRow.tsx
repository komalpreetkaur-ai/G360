import React, { useState, useRef, useEffect } from 'react';
import { Calendar, ChevronDown, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DayPicker, DateRange } from 'react-day-picker';
import 'react-day-picker/style.css';
import { format } from 'date-fns';

export function DateFilter({ selected, onChange, align = 'right' }: { selected: string, onChange: (selected: string) => void, align?: 'left' | 'right' }) {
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
    <div className={`relative ${isOpen ? 'z-50' : 'z-20'}`} ref={ref}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 text-[12px] font-semibold text-text-secondary cursor-pointer hover:text-primary transition-colors bg-white border border-border-default rounded-full px-4.5 py-2 hover:border-primary shadow-sm hover:shadow focus:outline-none"
      >
        <Calendar className="w-4 h-4 text-primary" />
        <span>{labelText}</span>
        <ChevronDown className={`w-3.5 h-3.5 text-text-tertiary transition-transform duration-200 ${isOpen ? 'rotate-180 text-primary' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className={`absolute top-full ${align === 'left' ? 'left-0' : 'right-0'} mt-2 bg-white border border-border-default shadow-2xl shadow-slate-900/15 rounded-[18px] z-50 overflow-hidden date-range-popover flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-slate-100 w-[320px] sm:w-[350px] md:w-[580px] ${align === 'left' ? 'origin-top-left' : 'origin-top-right'}`}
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
    <div className={`relative ${isOpen ? 'z-50' : 'z-20'}`} ref={ref}>
      <button 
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

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute top-full left-0 mt-2 min-w-[220px] bg-white border border-slate-200/90 shadow-2xl shadow-slate-900/10 rounded-[24px] overflow-hidden z-50"
          >
            {/* Dropdown Header */}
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
            <div className="p-3 flex flex-col gap-0.5">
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
}

export function UtilityRow({ 
  filters, 
  onFilterChange 
}: { 
  filters?: Filters, 
  onFilterChange?: (filters: Filters) => void 
}) {
  const currentFilters = filters || { postedBy: [], platform: [], postType: [], dateRange: 'Last 30 Days' };

  const handleChange = (key: keyof Filters, value: any) => {
    if (onFilterChange) {
      onFilterChange({ ...currentFilters, [key]: value });
    }
  };

  const hasActiveFilters = 
    currentFilters.postedBy.length > 0 || 
    currentFilters.platform.length > 0 || 
    currentFilters.postType.length > 0;

  const handleClearFilters = () => {
    if (onFilterChange) {
      onFilterChange({
        postedBy: [],
        platform: [],
        postType: [],
        dateRange: currentFilters.dateRange
      });
    }
  };

  return (
    <div className="flex items-center justify-between bg-white px-8 py-3 border-b border-border-default shrink-0 relative z-30">
      <div className="flex items-center gap-3">
        <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest mr-2 select-none">
          Filters
        </span>
        <QuickFilter 
          label="Posted By" 
          options={['AGL', 'Brands', 'Dealer']} 
          selected={currentFilters.postedBy}
          onChange={(val) => handleChange('postedBy', val)}
        />
        <QuickFilter 
          label="Platform" 
          options={['Facebook', 'Instagram']} 
          selected={currentFilters.platform}
          onChange={(val) => handleChange('platform', val)}
        />
        <QuickFilter 
          label="Post Type" 
          options={['Image', 'Video', 'Carousel', 'Reel', 'Story', 'Cover Image']} 
          selected={currentFilters.postType}
          onChange={(val) => handleChange('postType', val)}
        />
        {hasActiveFilters && (
          <button 
            type="button" 
            onClick={handleClearFilters}
            className="text-[12px] font-bold text-primary hover:text-primary-dark transition-colors cursor-pointer ml-3 focus:outline-none"
          >
            Clear Filters
          </button>
        )}
      </div>

      <div className="flex items-center gap-6">
        <DateFilter 
          selected={currentFilters.dateRange} 
          onChange={(val) => handleChange('dateRange', val)} 
        />
      </div>
    </div>
  );
}
