import React, { useState, useRef, useEffect, useMemo } from 'react';
import { ChevronDown, Check, Search } from 'lucide-react';

export interface FilterOption {
  value: string;
  label: string;
  dotColor?: string;
}

type RawOption = string | FilterOption;

function normalizeOptions(options: RawOption[]): FilterOption[] {
  return options.map((opt) =>
    typeof opt === 'string' ? { value: opt, label: opt } : opt
  );
}

interface SocionixMultiFilterProps {
  label: string;
  options: RawOption[];
  selected: string[];
  onChange: (selected: string[]) => void;
  className?: string;
  align?: 'left' | 'right';
  searchable?: boolean;
}

/** Canonical Socionix multi-select filter dropdown matching Accounts & Approvals design. */
export function SocionixMultiFilter({
  label,
  options,
  selected,
  onChange,
  className = '',
  align = 'left',
  searchable,
}: SocionixMultiFilterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchQuery('');
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const normalized = useMemo(() => normalizeOptions(options), [options]);
  const showSearch = searchable ?? normalized.length > 4;
  const filteredOptions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return normalized;
    return normalized.filter((o) => o.label.toLowerCase().includes(q));
  }, [normalized, searchQuery]);

  const toggleOption = (val: string) => {
    const next = selected.includes(val)
      ? selected.filter((item) => item !== val)
      : [...selected, val];
    onChange(next);
  };

  return (
    <div className={`relative ${isOpen ? 'z-50' : 'z-10'} ${className}`} ref={ref}>
      <button
        type="button"
        onClick={() => {
          if (isOpen) setSearchQuery('');
          setIsOpen(!isOpen);
        }}
        className={`w-full flex h-[40px] items-center justify-between gap-2 px-3.5 rounded-xl border socionix-filter-font transition-all cursor-pointer select-none ${
          selected.length > 0
            ? 'bg-primary-container/90 border-primary/40 text-primary shadow-2xs'
            : 'bg-bg-surface border-border-default/80 text-text-primary hover:bg-bg-surface-secondary/80 hover:border-border-emphasis'
        }`}
      >
        <span className="truncate font-normal socionix-filter-font">{label}</span>
        <div className="flex items-center gap-1.5 shrink-0">
          {selected.length > 0 && (
            <span className="flex items-center justify-center w-4 h-4 rounded-full bg-primary text-white text-[10px] font-normal">
              {selected.length}
            </span>
          )}
          <ChevronDown
            size={14}
            className={`text-text-tertiary shrink-0 transition-transform duration-200 ${
              isOpen ? 'rotate-180 text-primary' : ''
            }`}
          />
        </div>
      </button>

      {isOpen && (
        <div
          className={`absolute top-full mt-2 ${
            align === 'right' ? 'right-0 left-auto' : 'left-0 right-auto'
          } min-w-[210px] sm:min-w-[260px] max-w-[min(340px,calc(100vw-2rem))] w-max bg-bg-surface border border-border-default/90 shadow-2xl shadow-slate-900/15 rounded-xl overflow-hidden z-50 animate-scale-in flex flex-col`}
        >
          <div className="px-5 pt-4 pb-3 border-b border-border-default/90 flex items-center justify-between bg-bg-surface shrink-0">
            <span className="text-[11px] font-normal uppercase text-text-tertiary tracking-wider block">
              {label}
            </span>
            {selected.length > 0 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChange([]);
                }}
                className="text-[12px] font-normal text-error hover:underline cursor-pointer"
              >
                Clear ({selected.length})
              </button>
            )}
          </div>

          {showSearch && (
            <div className="p-2.5 pb-1 border-b border-border-default/80 bg-bg-page/50 shrink-0">
              <div className="relative">
                <input
                  type="text"
                  placeholder={`Search ${label.toLowerCase()}...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full h-8 pl-8 pr-3 bg-bg-surface border border-border-default rounded-lg text-[12px] font-normal text-text-primary placeholder:text-text-tertiary outline-none focus:border-primary transition-all"
                />
                <Search className="w-3.5 h-3.5 text-text-tertiary absolute left-2.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          )}

          <div className="p-2.5 max-h-[290px] overflow-y-auto flex flex-col gap-1 custom-scrollbar">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt) => {
                const isChecked = selected.includes(opt.value);
                return (
                  <label
                    key={opt.value}
                    className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl cursor-pointer select-none transition-colors ${
                      isChecked ? 'bg-primary-container/70 hover:bg-primary-container' : 'hover:bg-bg-surface-secondary'
                    }`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span className="text-[13px] font-normal text-text-primary leading-snug break-words flex-1 pr-1 flex items-center gap-2">
                      {opt.dotColor && (
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: opt.dotColor }}
                        />
                      )}
                      <span>{opt.label}</span>
                    </span>
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={isChecked}
                      onChange={() => toggleOption(opt.value)}
                    />
                    <div
                      className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all shrink-0 ${
                        isChecked
                          ? 'bg-primary border-primary text-white shadow-2xs'
                          : 'border-border-emphasis bg-bg-surface hover:border-border-emphasis'
                      }`}
                    >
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
      )}
    </div>
  );
}

interface SocionixSingleFilterProps {
  label: string;
  value: string;
  options: RawOption[];
  onChange: (value: string) => void;
  defaultValue?: string;
  className?: string;
  align?: 'left' | 'right';
  searchable?: boolean;
}

/** Canonical Socionix single-select filter dropdown matching Accounts & Approvals design. */
export function SocionixSingleFilter({
  label,
  value,
  options,
  onChange,
  defaultValue = 'All',
  className = '',
  align = 'left',
  searchable,
}: SocionixSingleFilterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchQuery('');
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const normalized = useMemo(() => normalizeOptions(options), [options]);
  const showSearch = searchable ?? normalized.length > 5;
  const filteredOptions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return normalized;
    return normalized.filter((o) => o.label.toLowerCase().includes(q));
  }, [normalized, searchQuery]);

  const isSelected = value !== defaultValue;
  const activeOption = normalized.find((o) => o.value === value);
  const buttonText = isSelected ? activeOption?.label || value : label;

  return (
    <div className={`relative ${isOpen ? 'z-50' : 'z-10'} ${className}`} ref={ref}>
      <button
        type="button"
        onClick={() => {
          if (isOpen) setSearchQuery('');
          setIsOpen(!isOpen);
        }}
        className={`w-full flex h-[40px] items-center justify-between gap-2 px-3.5 rounded-xl border socionix-filter-font transition-all cursor-pointer select-none ${
          isSelected
            ? 'bg-primary-container/90 border-primary/40 text-primary shadow-2xs'
            : 'bg-bg-surface border-border-default/80 text-text-primary hover:bg-bg-surface-secondary/80 hover:border-border-emphasis'
        }`}
      >
        <span className="truncate font-normal socionix-filter-font">{buttonText}</span>
        <ChevronDown
          size={14}
          className={`text-text-tertiary shrink-0 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-primary' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div
          className={`absolute top-full mt-2 ${
            align === 'right' ? 'right-0 left-auto' : 'left-0 right-auto'
          } min-w-[200px] sm:min-w-[240px] max-w-[min(320px,calc(100vw-2rem))] w-max bg-bg-surface border border-border-default/90 shadow-2xl shadow-slate-900/15 rounded-xl overflow-hidden z-50 animate-scale-in flex flex-col`}
        >
          <div className="px-5 pt-4 pb-3 border-b border-border-default/90 flex items-center justify-between bg-bg-surface shrink-0">
            <span className="text-[11px] font-normal uppercase text-text-tertiary tracking-wider block">
              {label}
            </span>
            {isSelected && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChange(defaultValue);
                  setIsOpen(false);
                }}
                className="text-[12px] font-normal text-error hover:underline cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {showSearch && (
            <div className="p-2.5 pb-1 border-b border-border-default/80 bg-bg-page/50 shrink-0">
              <div className="relative">
                <input
                  type="text"
                  placeholder={`Search ${label.toLowerCase()}...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full h-8 pl-8 pr-3 bg-bg-surface border border-border-default rounded-lg text-[12px] font-normal text-text-primary placeholder:text-text-tertiary outline-none focus:border-primary transition-all"
                />
                <Search className="w-3.5 h-3.5 text-text-tertiary absolute left-2.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          )}

          <div className="p-2.5 max-h-[290px] overflow-y-auto flex flex-col gap-1 custom-scrollbar">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt) => {
                const active = opt.value === value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      onChange(opt.value);
                      setIsOpen(false);
                      setSearchQuery('');
                    }}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left cursor-pointer select-none transition-colors ${
                      active
                        ? 'bg-primary-container/80 text-primary font-normal'
                        : 'text-text-primary font-normal hover:bg-bg-surface-secondary'
                    }`}
                  >
                    <span className="text-[13px] leading-snug flex items-center gap-2 truncate">
                      {opt.dotColor && (
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: opt.dotColor }}
                        />
                      )}
                      <span className="truncate">{opt.label}</span>
                    </span>
                    {active && <Check size={14} className="text-primary shrink-0" strokeWidth={2.5} />}
                  </button>
                );
              })
            ) : (
              <div className="py-4 text-center text-[13px] text-text-tertiary font-normal">
                No matching options found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
