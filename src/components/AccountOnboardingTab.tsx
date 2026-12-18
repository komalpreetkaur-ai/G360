import React, { useMemo, useRef, useState } from 'react';
import { DayPicker, type DateRange } from 'react-day-picker';
import { format } from 'date-fns';
import {
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  Search,
  X,
} from 'lucide-react';
import {
  ONBOARDING_DEMO_DATA,
  type OnboardingOutletRecord,
  type OnboardingRegionRecord,
} from '../data/onboardingDemoData';

type OnboardingSubTab = 'overview' | 'regional' | 'outlets';

type MetricKey = 'details' | 'ad' | 'metaSent' | 'metaReceived' | 'gmb' | 'virtual';

const ACTIVITY_FIELDS: ReadonlyArray<{
  label: string;
  key: MetricKey;
  highlightGreen?: boolean;
}> = [
  { label: 'Details Received', key: 'details' },
  { label: 'Ad Account Created', key: 'ad' },
  { label: 'Meta Business Access Sent', key: 'metaSent' },
  { label: 'Meta Business Access Received', key: 'metaReceived', highlightGreen: true },
  { label: 'GMB Access Completed', key: 'gmb', highlightGreen: true },
  { label: 'Virtual Number Enabled', key: 'virtual' },
];

const pct = (part: number, total: number) => (total ? Math.round((part / total) * 100) : 0);

const sumField = (rows: OnboardingRegionRecord[], key: keyof OnboardingRegionRecord) =>
  rows.reduce((acc, r) => acc + Number(r[key] || 0), 0);

function CompletionPill({
  value,
  regular = false,
}: {
  value: number;
  regular?: boolean;
}) {
  const cls =
    value >= 80
      ? 'bg-success-container text-on-success-container border-success/80'
      : value === 0
      ? 'bg-error-container text-on-error-container border-error/80'
      : 'bg-warning-container text-on-warning-container border-warning/80';
  return (
    <span
      className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] ${
        regular ? 'font-normal' : 'font-normal'
      } border ${cls}`}
    >
      {value}%
    </span>
  );
}

function StatusMark({ done, regular = false }: { done: boolean; regular?: boolean }) {
  return done ? (
    <span
      className={`inline-flex items-center gap-1 text-[12px] ${
        regular ? 'font-normal' : 'font-normal'
      } text-on-success-container`}
    >
      <CheckCircle2 size={13} />
      <span>Done</span>
    </span>
  ) : (
    <span
      className={`inline-flex items-center gap-1 text-[12px] ${
        regular ? 'font-normal' : 'font-normal'
      } text-text-tertiary`}
    >
      <Clock size={12} />
      <span>Pending</span>
    </span>
  );
}

/** Triggers a browser CSV download from tabular headers and row values. */
function downloadCsvReport(
  filename: string,
  headers: string[],
  rows: (string | number)[][]
) {
  const escapeCell = (val: string | number) => {
    const str = String(val);
    return typeof val === 'string'
      ? `"${str.replace(/"/g, '""')}"`
      : str;
  };
  const csv = [
    headers.join(','),
    ...rows.map((row) => row.map(escapeCell).join(',')),
  ].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function AccountOnboardingTab({
  onShowToast,
}: {
  accountName: string;
  onShowToast?: (message: string, type?: 'success' | 'info' | 'error') => void;
}) {
  const { regions, outlets } = ONBOARDING_DEMO_DATA;

  const [subTab, setSubTab] = useState<OnboardingSubTab>('overview');
  const [attentionDrawerRegion, setAttentionDrawerRegion] =
    useState<OnboardingRegionRecord | null>(null);
  const [drawerFilter, setDrawerFilter] = useState<
    'awaiting' | 'all' | 'completed'
  >('awaiting');
  const [drawerSearch, setDrawerSearch] = useState('');

  // Applied & staged filters matching Glocal filter bar
  const [stagedVertical, setStagedVertical] = useState('');
  const [stagedZone, setStagedZone] = useState('');
  const [stagedRegion, setStagedRegion] = useState('');
  const [stagedDealerGroup, setStagedDealerGroup] = useState('');
  const [stagedDealer, setStagedDealer] = useState('');

  const [appliedVertical, setAppliedVertical] = useState('');
  const [zoneFilter, setZoneFilter] = useState('');
  const [circleFilter, setCircleFilter] = useState('');
  const [regionFilter, setRegionFilter] = useState('');
  const [dealerFilter, setDealerFilter] = useState('');
  const [dateRange, setDateRange] = useState('01-Dec-26 - 15-Dec-26');
  const [isDateMenuOpen, setIsDateMenuOpen] = useState(false);
  const [openFilterMenu, setOpenFilterMenu] = useState<string | null>(null);
  const [filterMenuSearch, setFilterMenuSearch] = useState('');
  const [customRange, setCustomRange] = useState<DateRange | undefined>({
    from: new Date(2026, 11, 1),
    to: new Date(2026, 11, 15),
  });

  // Platform Tracking metric selector
  const [selectedActivityMetric, setSelectedActivityMetric] = useState<MetricKey>('details');
  const [selectedRegionCard, setSelectedRegionCard] = useState<string | null>(null);
  const [hoveredMonthIdx, setHoveredMonthIdx] = useState<number | null>(null);
  const regionalTableRef = useRef<HTMLDivElement | null>(null);

  // Outlet Details filters
  const [outletSearch, setOutletSearch] = useState('');
  const [outletStatus, setOutletStatus] = useState<
    '' | 'pending' | 'complete' | 'metaPending' | 'gmbPending' | 'virtualPending'
  >('');

  const verticalOptions = ['Motorcycles', 'Scooters', 'Electric Vehicles', 'Commercial'];

  const stagedDealerGroupOptions = useMemo(
    () => [...new Set(regions.filter((r) => !stagedZone || r.zone === stagedZone).map((r) => r.circle))],
    [regions, stagedZone]
  );

  const stagedRegionOptions = useMemo(
    () =>
      [
        ...new Set(
          regions
            .filter(
              (r) =>
                (!stagedZone || r.zone === stagedZone) &&
                (!stagedDealerGroup || r.circle === stagedDealerGroup)
            )
            .map((r) => r.region)
        ),
      ],
    [regions, stagedZone, stagedDealerGroup]
  );

  const stagedDealerOptions = useMemo(
    () =>
      outlets
        .filter(
          (o) =>
            (!stagedZone || o.zone === stagedZone) &&
            (!stagedDealerGroup || o.circle === stagedDealerGroup) &&
            (!stagedRegion || o.region === stagedRegion)
        )
        .map((o) => o.outlet),
    [outlets, stagedZone, stagedDealerGroup, stagedRegion]
  );

  const scopedOutlets = useMemo(() => {
    return outlets.filter(
      (o) =>
        (!zoneFilter || o.zone === zoneFilter) &&
        (!circleFilter || o.circle === circleFilter) &&
        (!regionFilter || o.region === regionFilter) &&
        (!dealerFilter || o.outlet === dealerFilter)
    );
  }, [outlets, zoneFilter, circleFilter, regionFilter, dealerFilter]);

  const filteredRegions = useMemo(() => {
    return regions
      .filter(
        (r) =>
          (!zoneFilter || r.zone === zoneFilter) &&
          (!circleFilter || r.circle === circleFilter) &&
          (!regionFilter || r.region === regionFilter) &&
          (!dealerFilter || scopedOutlets.some((o) => o.region === r.region))
      )
      .map((r) => {
        if (!dealerFilter) return r;
        const matching = scopedOutlets.filter((o) => o.region === r.region);
        const total = matching.length;
        const details = matching.filter((o) => o.details).length;
        const ad = matching.filter((o) => o.ad).length;
        const metaSent = matching.filter((o) => o.metaSent).length;
        const metaReceived = matching.filter((o) => o.metaReceived).length;
        const gmb = matching.filter((o) => o.gmb).length;
        const virtual = matching.filter((o) => o.virtual).length;
        return {
          ...r,
          total,
          details,
          ad,
          metaSent,
          metaReceived,
          completion: pct(metaReceived, total),
          gmb,
          virtual,
        };
      });
  }, [regions, zoneFilter, circleFilter, regionFilter, dealerFilter, scopedOutlets, appliedVertical]);

  const filteredOutlets = useMemo(() => {
    const q = outletSearch.trim().toLowerCase();
    return scopedOutlets.filter((o: OnboardingOutletRecord) => {
      if (selectedRegionCard && o.region !== selectedRegionCard) {
        return false;
      }
      if (
        q &&
        !o.outlet.toLowerCase().includes(q) &&
        !o.outletId.toLowerCase().includes(q) &&
        !o.region.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (outletStatus === 'pending') {
        return !o.details || !o.ad || !o.metaSent || !o.metaReceived || !o.gmb || !o.virtual;
      }
      if (outletStatus === 'complete') {
        return o.details && o.ad && o.metaSent && o.metaReceived && o.gmb && o.virtual;
      }
      if (outletStatus === 'metaPending') return !o.metaReceived;
      if (outletStatus === 'gmbPending') return !o.gmb;
      if (outletStatus === 'virtualPending') return !o.virtual;
      return true;
    });
  }, [scopedOutlets, selectedRegionCard, outletSearch, outletStatus]);

  const totalOutlets = useMemo(() => sumField(filteredRegions, 'total'), [filteredRegions]);
  const totalsByMetric = useMemo(() => {
    const map: Record<MetricKey, number> = {
      details: sumField(filteredRegions, 'details'),
      ad: sumField(filteredRegions, 'ad'),
      metaSent: sumField(filteredRegions, 'metaSent'),
      metaReceived: sumField(filteredRegions, 'metaReceived'),
      gmb: sumField(filteredRegions, 'gmb'),
      virtual: sumField(filteredRegions, 'virtual'),
    };
    return map;
  }, [filteredRegions]);

  const attentionRegions = useMemo(
    () =>
      [...filteredRegions]
        .filter((r) => r.completion < 20)
        .sort((a, b) => b.total - a.total)
        .slice(0, 6),
    [filteredRegions]
  );

  const handleApplyFilters = () => {
    setAppliedVertical(stagedVertical);
    setZoneFilter(stagedZone);
    setCircleFilter(stagedDealerGroup);
    setRegionFilter(stagedRegion);
    setDealerFilter(stagedDealer);
    setSelectedRegionCard(null);
  };

  const handleClearFilters = () => {
    setStagedVertical('');
    setStagedZone('');
    setStagedRegion('');
    setStagedDealerGroup('');
    setStagedDealer('');
    setAppliedVertical('');
    setZoneFilter('');
    setCircleFilter('');
    setRegionFilter('');
    setDealerFilter('');
    setSelectedRegionCard(null);
    setDateRange('01-Dec-26 - 15-Dec-26');
    setCustomRange({
      from: new Date(2026, 11, 1),
      to: new Date(2026, 11, 15),
    });
  };

  const handleSelectRegionRow = (region: string) => {
    setSelectedRegionCard(region);
    setSubTab('outlets');
  };

  const renderSelectBox = (
    label: string,
    value: string,
    options: string[],
    onChange: (val: string) => void
  ) => {
    const isOpen = openFilterMenu === label;
    const showSearch = options.length > 6;
    const q = isOpen ? filterMenuSearch.trim().toLowerCase() : '';
    const visibleOptions = q
      ? options.filter((opt) => opt.toLowerCase().includes(q))
      : options;

    return (
      <div
        className={`relative ${
          label === 'Business Vertical'
            ? 'flex-[1.35] min-w-[140px]'
            : 'flex-1 min-w-[96px]'
        } ${isOpen ? 'z-40' : 'z-10'}`}
      >
        {isOpen && (
          <div
            className="fixed inset-0 z-30"
            onClick={() => {
              setOpenFilterMenu(null);
              setFilterMenuSearch('');
            }}
          />
        )}

        <button
          type="button"
          aria-label={label}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          onClick={() => {
            setFilterMenuSearch('');
            setOpenFilterMenu((prev) => (prev === label ? null : label));
          }}
          className={`relative z-40 w-full h-9 px-3 rounded-lg border bg-bg-surface text-[13px] font-normal flex items-center justify-between gap-2 outline-none transition-all cursor-pointer ${
            isOpen
              ? 'border-primary ring-2 ring-primary/15 text-text-primary'
              : value
              ? 'border-primary/50 bg-primary-container/30 text-text-primary font-normal'
              : 'border-border-default hover:border-border-emphasis text-text-secondary'
          }`}
        >
          <span className="truncate text-left">{value || label}</span>
          <ChevronDown
            size={13}
            className={`shrink-0 transition-transform duration-150 ${
              isOpen ? 'rotate-180 text-primary' : 'text-text-secondary'
            }`}
          />
        </button>

        {isOpen && (
          <div
            role="listbox"
            aria-label={`${label} options`}
            className="absolute left-0 top-full mt-1.5 min-w-full w-56 bg-bg-surface border border-border-default/90 rounded-xl shadow-xl py-1.5 z-40 overflow-hidden"
          >
            {showSearch && (
              <div className="px-2 pb-1.5 mb-1 border-b border-border-default">
                <div className="relative">
                  <Search
                    size={12.5}
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 text-text-tertiary"
                  />
                  <input
                    type="text"
                    value={filterMenuSearch}
                    onChange={(e) => setFilterMenuSearch(e.target.value)}
                    placeholder={`Search ${label.toLowerCase()}...`}
                    autoFocus
                    className="w-full h-8 pl-7 pr-2 rounded-lg border border-border-default bg-bg-page/70 focus:bg-bg-surface text-[12px] font-normal text-text-primary placeholder:text-text-tertiary outline-none focus:border-primary"
                  />
                </div>
              </div>
            )}

            <div className="max-h-60 overflow-y-auto px-1 space-y-0.5">
              <button
                type="button"
                role="option"
                aria-selected={value === ''}
                onClick={() => {
                  onChange('');
                  setOpenFilterMenu(null);
                  setFilterMenuSearch('');
                }}
                className={`w-full px-2.5 py-2 rounded-lg text-left text-[13px] flex items-center justify-between transition-colors cursor-pointer ${
                  value === ''
                    ? 'bg-primary-container text-primary font-normal'
                    : 'text-text-secondary font-normal hover:bg-bg-surface-secondary hover:text-text-primary'
                }`}
              >
                <span className="truncate">All {label}</span>
                {value === '' && <Check size={13} className="text-primary shrink-0" />}
              </button>

              {visibleOptions.length === 0 ? (
                <div className="px-3 py-2 text-[12px] text-text-tertiary text-center">
                  No matches
                </div>
              ) : (
                visibleOptions.slice(0, 100).map((opt) => {
                  const active = value === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => {
                        onChange(opt);
                        setOpenFilterMenu(null);
                        setFilterMenuSearch('');
                      }}
                      className={`w-full px-2.5 py-2 rounded-lg text-left text-[13px] flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        active
                          ? 'bg-primary-container text-primary font-normal'
                          : 'text-text-secondary font-normal hover:bg-bg-surface-secondary hover:text-text-primary'
                      }`}
                    >
                      <span className="truncate">{opt}</span>
                      {active && <Check size={13} className="text-primary shrink-0" />}
                    </button>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Scope Header */}
      <div className="bg-bg-surface border border-border-default/85 rounded-xl p-4 sm:p-5 shadow-2xs space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-[24px] leading-[30px] font-normal text-text-primary tracking-[-0.01em]">
              Onboarding Dashboard
            </h2>
          </div>
        </div>

        {/* Filter Bar matching reference */}
        <div className="flex flex-wrap items-center gap-2">
          {renderSelectBox('Business Vertical', stagedVertical, verticalOptions, setStagedVertical)}
          {renderSelectBox('Zones', stagedZone, ['India 1', 'India 2'], (val) => {
            setStagedZone(val);
            setStagedDealerGroup('');
            setStagedRegion('');
            setStagedDealer('');
          })}
          {renderSelectBox('Regions', stagedRegion, stagedRegionOptions, (val) => {
            setStagedRegion(val);
            setStagedDealer('');
          })}
          {renderSelectBox('Dealer Group', stagedDealerGroup, stagedDealerGroupOptions, (val) => {
            setStagedDealerGroup(val);
            setStagedRegion('');
            setStagedDealer('');
          })}
          {renderSelectBox('Dealer', stagedDealer, stagedDealerOptions, setStagedDealer)}

          <button
            type="button"
            onClick={handleApplyFilters}
            className="h-9 px-3.5 rounded-lg bg-[#2D7FF9] hover:bg-primary text-white text-[13px] font-normal transition-colors cursor-pointer shrink-0"
          >
            Apply
          </button>

          <button
            type="button"
            onClick={handleClearFilters}
            className="h-9 px-3.5 rounded-lg bg-[#2D7FF9] hover:bg-primary text-white text-[13px] font-normal transition-colors cursor-pointer shrink-0"
          >
            Clear
          </button>

          <span className="h-6 w-px bg-border-default hidden sm:inline-block shrink-0" />

          {/* Date Range Picker Pill */}
          <div className="relative shrink-0">
            <button
              type="button"
              aria-label="Onboarding date filter"
              onClick={() => setIsDateMenuOpen((v) => !v)}
              className={`h-9 px-3.5 rounded-full border bg-bg-surface hover:bg-primary-container/40 text-text-primary text-[13px] font-normal inline-flex items-center gap-2 cursor-pointer transition-all whitespace-nowrap ${
                isDateMenuOpen
                  ? 'border-primary ring-2 ring-primary/15 text-primary'
                  : 'border-[#2D7FF9]'
              }`}
            >
              <span>{dateRange}</span>
              <Calendar size={14} className={isDateMenuOpen ? 'text-primary' : 'text-text-secondary'} />
            </button>

            {isDateMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setIsDateMenuOpen(false)}
                />
                <div
                  role="dialog"
                  aria-label="Onboarding date range picker"
                  className="absolute left-0 sm:left-auto sm:right-0 top-full mt-2 bg-bg-surface border border-border-default/90 shadow-lg shadow-slate-900/15 rounded-xl z-50 overflow-hidden flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-border-default w-[min(340px,calc(100vw-2rem))] md:w-[630px] max-h-[80dvh] overflow-y-auto md:max-h-none md:overflow-visible"
                >
                  {/* Left Side: PRESET PERIODS */}
                  <div className="w-full md:w-[230px] bg-bg-page/70 py-4.5 px-3 flex flex-col shrink-0">
                    <div className="px-3 pb-3 text-[10px] font-normal text-text-tertiary uppercase tracking-widest">
                      PRESET PERIODS
                    </div>
                    <div className="flex flex-col gap-1 w-full">
                      {[
                        '01-Dec-26 - 15-Dec-26',
                        'Today',
                        'Last 7 Days',
                        'Last 30 Days',
                        'Last 60 Days',
                        'Last 90 Days',
                        'Year to Date',
                      ].map((preset) => {
                        const isActive = dateRange === preset;
                        return (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => {
                              setDateRange(preset);
                              setIsDateMenuOpen(false);
                              onShowToast?.(`Date range filtered for ${preset}`, 'info');
                            }}
                            className={`flex items-center justify-between py-2.5 px-3.5 rounded-xl cursor-pointer text-[12px] whitespace-nowrap transition-all text-left focus:outline-none ${
                              isActive
                                ? 'bg-primary-container/90 text-primary font-normal border border-primary-container/80 shadow-2xs'
                                : 'text-text-secondary hover:bg-bg-surface-secondary/70 font-normal border border-transparent hover:text-text-primary'
                            }`}
                          >
                            <span>{preset}</span>
                            {isActive && (
                              <Check className="w-4 h-4 text-primary shrink-0" strokeWidth={2.5} />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right Side: Custom Range Calendar */}
                  <div
                    className="p-5 flex flex-col bg-bg-surface flex-1 relative"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex flex-col mb-3">
                      <h4 className="text-[14px] font-normal text-text-primary tracking-tight">
                        Select custom range
                      </h4>
                      <p className="text-[12px] text-text-tertiary font-normal mt-0.5">
                        Pick custom start and end dates
                      </p>
                    </div>

                    {/* Start Date & End Date Input Boxes */}
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex flex-col gap-1 flex-1 min-w-0">
                        <span className="text-[10px] font-normal text-text-tertiary uppercase tracking-wider pl-0.5">
                          START DATE
                        </span>
                        <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-primary/25 bg-primary-container/40 text-primary font-normal text-[12px]">
                          <Calendar className="w-3.5 h-3.5 text-primary shrink-0" />
                          <span className="truncate">
                            {customRange?.from ? format(customRange.from, 'yyyy-MM-dd') : 'Select'}
                          </span>
                        </div>
                      </div>

                      <span className="text-text-tertiary self-end mb-2.5 font-normal text-[13px] px-1">
                        →
                      </span>

                      <div className="flex flex-col gap-1 flex-1 min-w-0">
                        <span className="text-[10px] font-normal text-text-tertiary uppercase tracking-wider pl-0.5">
                          END DATE
                        </span>
                        <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-primary/25 bg-primary-container/40 text-primary font-normal text-[12px]">
                          <Calendar className="w-3.5 h-3.5 text-primary shrink-0" />
                          <span className="truncate">
                            {customRange?.to ? format(customRange.to, 'yyyy-MM-dd') : 'Select'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-border-default my-1" />

                    <div className="onboarding-calendar-wrapper relative pt-1">
                      <style>{`
                        .onboarding-calendar-wrapper .rdp-root {
                          margin: 0;
                          font-family: inherit;
                          --rdp-accent-color: #1867FF;
                          --rdp-accent-background-color: #eff6ff;
                        }
                        .onboarding-calendar-wrapper .rdp-months {
                          display: flex;
                          flex-direction: column;
                          gap: 8px;
                        }
                        .onboarding-calendar-wrapper .rdp-month_caption {
                          font-size: 14.5px;
                          font-weight: 400;
                          color: #1e293b;
                          text-align: left;
                          margin-left: 6px;
                          margin-bottom: 6px;
                          text-transform: capitalize;
                        }
                        .onboarding-calendar-wrapper .rdp-weekday {
                          font-size: 11px;
                          font-weight: 400;
                          color: #94a3b8;
                          width: 40px;
                          height: 32px;
                          text-align: center;
                        }
                        .onboarding-calendar-wrapper .rdp-day {
                          width: 40px;
                          height: 36px;
                          padding: 0;
                        }
                        .onboarding-calendar-wrapper .rdp-day_button {
                          font-size: 12.5px;
                          font-weight: 400;
                          color: #334155;
                          width: 36px;
                          height: 34px;
                          margin: 0 auto;
                          display: flex;
                          align-items: center;
                          justify-content: center;
                          background: transparent;
                          border: none;
                          cursor: pointer;
                          border-radius: 10px;
                          transition: all 120ms ease;
                        }
                        .onboarding-calendar-wrapper .rdp-selected:not(.rdp-range_middle) .rdp-day_button,
                        .onboarding-calendar-wrapper .rdp-range_start .rdp-day_button,
                        .onboarding-calendar-wrapper .rdp-range_end .rdp-day_button {
                          background-color: #1867FF !important;
                          color: #ffffff !important;
                          font-weight: 400 !important;
                          border-radius: 10px !important;
                        }
                        .onboarding-calendar-wrapper .rdp-range_middle .rdp-day_button {
                          background-color: #eff6ff !important;
                          color: #1867FF !important;
                          border-radius: 8px !important;
                          font-weight: 400 !important;
                        }
                        .onboarding-calendar-wrapper .rdp-selected {
                          background-color: transparent !important;
                        }
                        .onboarding-calendar-wrapper .rdp-day_button:hover:not(.rdp-range_start):not(.rdp-range_end) {
                          background-color: #f1f5f9;
                          color: #0f172a;
                        }
                        .onboarding-calendar-wrapper .rdp-root .rdp-nav {
                          position: absolute;
                          right: 6px;
                          top: 4px;
                          display: flex;
                          gap: 4px;
                          z-index: 20;
                        }
                        .onboarding-calendar-wrapper .rdp-button_next,
                        .onboarding-calendar-wrapper .rdp-button_previous {
                          position: static !important;
                          width: 28px !important;
                          height: 28px !important;
                          display: flex !important;
                          align-items: center !important;
                          justify-content: center !important;
                          background: #ffffff !important;
                          border: 1px solid #e2e8f0 !important;
                          border-radius: 8px !important;
                          color: #475569 !important;
                          cursor: pointer !important;
                        }
                        .onboarding-calendar-wrapper .rdp-button_next:hover,
                        .onboarding-calendar-wrapper .rdp-button_previous:hover {
                          background: #f8fafc !important;
                          color: #0f172a !important;
                        }
                      `}</style>
                      <DayPicker
                        mode="range"
                        selected={customRange}
                        onSelect={setCustomRange}
                        defaultMonth={customRange?.from || new Date(2026, 11, 1)}
                        numberOfMonths={1}
                        pagedNavigation
                        components={{
                          Chevron: (props) => {
                            const Icon =
                              props.orientation === 'left'
                                ? ChevronLeft
                                : props.orientation === 'right'
                                ? ChevronRight
                                : ChevronDown;
                            return <Icon size={15} className={props.className} />;
                          },
                        }}
                      />
                    </div>

                    {/* Footer Actions */}
                    <div className="flex items-center justify-end gap-3 pt-3.5 mt-2 border-t border-border-default">
                      <button
                        type="button"
                        onClick={() => setIsDateMenuOpen(false)}
                        className="px-4 py-2 rounded-xl text-[13px] font-normal text-text-secondary hover:text-text-primary hover:bg-bg-surface-secondary transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        disabled={!customRange?.from || !customRange?.to}
                        onClick={() => {
                          if (!customRange?.from || !customRange?.to) return;
                          const label = `${format(customRange.from, 'dd-MMM-yy')} - ${format(
                            customRange.to,
                            'dd-MMM-yy'
                          )}`;
                          setDateRange(label);
                          setIsDateMenuOpen(false);
                          onShowToast?.(`Date range filtered for ${label}`, 'info');
                        }}
                        className="bg-primary hover:bg-primary-dark disabled:bg-border-default disabled:text-text-tertiary disabled:cursor-not-allowed text-white px-5 py-2 rounded-xl text-[13px] font-normal shadow-sm shadow-blue-500/20 active:scale-95 transition-all cursor-pointer"
                      >
                        Apply Range
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Onboarding Sub-Tabs */}
      <div className="bg-bg-surface border border-border-default/85 rounded-xl px-5 flex items-center gap-5 overflow-x-auto shadow-2xs">
        {[
          { id: 'overview' as const, label: 'Overview' },
          { id: 'regional' as const, label: 'Regional Performance' },
          { id: 'outlets' as const, label: 'Outlet Details' },
        ].map((t) => {
          const active = subTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`py-3 text-[13px] font-normal border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
                active
                  ? 'border-primary text-primary'
                  : 'border-transparent text-text-secondary hover:text-text-primary'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* SUB-TAB 1: NATIONAL OVERVIEW */}
      {subTab === 'overview' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ACTIVITY_FIELDS.map((f) => {
              const count = totalsByMetric[f.key];
              const ratio = pct(count, totalOutlets);
              return (
                <div
                  key={f.key}
                  className="bg-bg-surface border border-border-default/85 rounded-xl p-4 shadow-2xs"
                >
                  <div className="text-[11px] leading-[14px] tracking-[0.05em] uppercase font-normal text-text-secondary">{f.label}</div>
                  <div className="text-[25px] leading-none tracking-[-0.02em] font-normal text-text-primary mt-2 tabular-nums">{count}</div>
                  <div className="text-[12px] font-normal text-text-tertiary">
                    {ratio}% of {totalOutlets} outlets
                  </div>
                  <div className="h-2 bg-bg-surface-secondary rounded-full overflow-hidden mt-3">
                    <div
                      className="h-full bg-success rounded-full"
                      style={{ width: `${ratio}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
            {/* Left Card: Zone comparison */}
            <div className="bg-bg-surface border border-border-default/85 rounded-xl p-5 shadow-2xs flex flex-col justify-between gap-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h4 className="text-[16px] leading-[22px] font-normal text-text-primary">
                      Zone comparison
                    </h4>
                    <p className="text-[12px] font-normal text-text-tertiary mt-0.5">
                      Meta Business Access Received ÷ Total Outlets
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-primary-container border border-primary/80 text-primary text-[11px] font-normal shrink-0">
                    Meta access received
                  </span>
                </div>

                <div className="space-y-3">
                  {['India 1', 'India 2'].map((z) => {
                    const rows = filteredRegions.filter((r) => r.zone === z);
                    const zoneTotal = sumField(rows, 'total');
                    const zoneMeta = sumField(rows, 'metaReceived');
                    const zoneDetails = sumField(rows, 'details');
                    const zoneAd = sumField(rows, 'ad');
                    const zoneGmb = sumField(rows, 'gmb');
                    const ratio = pct(zoneMeta, zoneTotal);
                    const barColor =
                      ratio >= 50
                        ? 'bg-success'
                        : ratio >= 20
                        ? 'bg-primary'
                        : 'bg-warning';
                    return (
                      <div
                        key={z}
                        className="p-3.5 rounded-xl border border-border-default/80 bg-bg-page/60 space-y-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-[14px] font-normal text-text-primary">{z}</span>
                            <span className="text-[11px] font-normal text-text-tertiary">
                              · {rows.length} {rows.length === 1 ? 'region' : 'regions'}
                            </span>
                          </div>
                          <div className="flex items-baseline gap-2">
                            <span className="text-[12px] font-normal text-text-secondary tabular-nums">
                              {zoneMeta} / {zoneTotal}
                            </span>
                            <span className="text-[20px] font-normal text-text-primary tracking-tight leading-none tabular-nums">
                              {ratio}%
                            </span>
                          </div>
                        </div>

                        <div className="h-2 bg-border-default/80 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                            style={{ width: `${ratio}%` }}
                          />
                        </div>

                        <div className="flex items-center justify-between text-[11px] font-normal text-text-secondary">
                          <span>Details: {pct(zoneDetails, zoneTotal)}%</span>
                          <span>Ad Accounts: {pct(zoneAd, zoneTotal)}%</span>
                          <span>GMB: {pct(zoneGmb, zoneTotal)}%</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-3 border-t border-border-default flex items-center justify-between text-[12px] font-normal text-text-tertiary">
                <span>Completion = Meta Business Access Received ÷ Total Outlets</span>
                <span className="font-normal text-text-secondary tabular-nums">
                  {totalOutlets.toLocaleString()} outlets
                </span>
              </div>
            </div>

            {/* Right Card: Attention required */}
            <div className="bg-bg-surface border border-border-default/85 rounded-xl p-5 shadow-2xs flex flex-col justify-between gap-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h4 className="text-[16px] leading-[22px] font-normal text-text-primary">
                      Attention required
                    </h4>
                    <p className="text-[12px] font-normal text-text-tertiary mt-0.5">
                      Regions below 20% Meta access · Click to inspect
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-warning-container border border-warning/80 text-on-warning-container text-[11px] font-normal shrink-0">
                    Needs follow-up
                  </span>
                </div>

                {attentionRegions.length === 0 ? (
                  <div className="p-6 rounded-xl border border-success/70 bg-success-container/50 text-center">
                    <p className="text-[13px] font-normal text-on-success-container">
                      No low-completion regions in this selection.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {attentionRegions.map((r) => {
                      const awaiting = r.total - r.metaReceived;
                      const barCls =
                        r.completion === 0 ? 'bg-red-400' : 'bg-warning';
                      return (
                        <button
                          key={r.region}
                          type="button"
                          onClick={() => {
                            setAttentionDrawerRegion(r);
                            setDrawerFilter('awaiting');
                            setDrawerSearch('');
                          }}
                          className="p-3 rounded-xl border border-border-default/80 bg-bg-page/60 hover:border-primary/45 hover:bg-primary-container/30 transition-all text-left cursor-pointer flex flex-col justify-between gap-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[13px] font-normal text-text-primary truncate">
                              {r.region}
                            </span>
                            <CompletionPill value={r.completion} regular />
                          </div>
                          <div>
                            <div className="text-[12px] font-normal text-text-secondary">
                              {awaiting} awaiting Meta access
                            </div>
                            <div className="h-1.5 bg-border-default/80 rounded-full overflow-hidden mt-1.5">
                              <div
                                className={`h-full rounded-full ${barCls}`}
                                style={{ width: `${Math.max(r.completion, 3)}%` }}
                              />
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-border-default flex items-center justify-between text-[12px] font-normal text-text-tertiary">
                <span>Sorted by highest pending outlets</span>
                <button
                  type="button"
                  onClick={() => setSubTab('regional')}
                  className="font-normal text-primary hover:underline cursor-pointer"
                >
                  View all regions →
                </button>
              </div>
            </div>
          </div>

          {/* Monthly Onboarding Progress Graph */}
          {(() => {
            const months = [
              'Jul 2026',
              'Aug 2026',
              'Sep 2026',
              'Oct 2026',
              'Nov 2026',
              'Dec 2026',
            ];
            const monthlySeries = [
              {
                id: 'details',
                label: 'Details Received',
                color: '#3B82F6',
                weights: [0.16, 0.34, 0.52, 0.71, 0.88, 1.0],
                current: totalsByMetric.details,
              },
              {
                id: 'ad',
                label: 'Ad Account Created',
                color: '#6366F1',
                weights: [0.08, 0.21, 0.39, 0.58, 0.8, 1.0],
                current: totalsByMetric.ad,
              },
              {
                id: 'metaReceived',
                label: 'Meta Access Received',
                color: '#10B981',
                weights: [0.06, 0.19, 0.36, 0.57, 0.81, 1.0],
                current: totalsByMetric.metaReceived,
              },
              {
                id: 'gmb',
                label: 'GMB & Virtual No.',
                color: '#F59E0B',
                weights: [0.03, 0.12, 0.28, 0.49, 0.74, 1.0],
                current: totalsByMetric.gmb,
              },
            ].map((s) => ({
              ...s,
              values: s.weights.map((w) => Math.round(s.current * w)),
            }));

            const rawMax = Math.max(totalOutlets, 10);
            const exp = Math.pow(10, Math.floor(Math.log10(rawMax)));
            const frac = rawMax / exp;
            const yMax =
              (frac <= 1.2
                ? 1.2
                : frac <= 1.5
                ? 1.5
                : frac <= 2
                ? 2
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
                : 10) * exp;

            const svgW = 920;
            const svgH = 260;
            const padLeft = 52;
            const padRight = 890;
            const plotTop = 18;
            const plotBottom = 220;
            const plotHeight = plotBottom - plotTop;
            const startX = 88;
            const endX = 860;
            const rangeX = endX - startX;
            const getX = (idx: number) =>
              startX + (idx * rangeX) / Math.max(months.length - 1, 1);
            const getY = (val: number) =>
              plotBottom - Math.min(1, Math.max(0, val / yMax)) * plotHeight;

            return (
              <div className="bg-bg-surface border border-border-default/85 rounded-xl p-5 shadow-2xs space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-default pb-3.5">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h4 className="text-[16px] leading-[22px] font-normal text-text-primary">
                        Onboarding progress
                      </h4>
                      <span className="px-2.5 py-0.5 rounded-full bg-primary-container border border-primary/80 text-primary text-[11px] font-normal">
                        Monthly
                      </span>
                    </div>
                    <p className="text-[12px] font-normal text-text-tertiary mt-0.5">
                      Cumulative monthly onboarding milestones across {totalOutlets.toLocaleString()}{' '}
                      outlets
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-[12px] font-normal text-text-secondary">
                    {monthlySeries.map((s) => (
                      <span key={s.id} className="inline-flex items-center gap-1.5">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: s.color }}
                        />
                        <span>{s.label}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className="relative w-full"
                  onMouseLeave={() => setHoveredMonthIdx(null)}
                >
                  <svg
                    viewBox={`0 0 ${svgW} ${svgH}`}
                    preserveAspectRatio="xMidYMid meet"
                    className="w-full h-auto max-h-[270px]"
                  >
                    <defs>
                      {monthlySeries.slice(0, 3).map((s) => (
                        <linearGradient
                          key={`ob-grad-${s.id}`}
                          id={`ob-grad-${s.id}`}
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop offset="0%" stopColor={s.color} stopOpacity="0.12" />
                          <stop offset="100%" stopColor={s.color} stopOpacity="0.0" />
                        </linearGradient>
                      ))}
                    </defs>

                    {[0, 1, 2, 3, 4].map((idx) => {
                      const y = plotTop + (idx * plotHeight) / 4;
                      const val = Math.round(yMax * (1 - idx / 4));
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
                            {val}
                          </text>
                        </g>
                      );
                    })}

                    {hoveredMonthIdx !== null && (
                      <line
                        x1={getX(hoveredMonthIdx)}
                        x2={getX(hoveredMonthIdx)}
                        y1={plotTop}
                        y2={plotBottom}
                        stroke="#CBD5E1"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                      />
                    )}

                    {/* Subtle area fills for Details & Meta Received */}
                    {monthlySeries
                      .filter((s) => s.id === 'details' || s.id === 'metaReceived')
                      .map((s) => {
                        const coords = s.values.map((v, i) => ({
                          x: getX(i),
                          y: getY(v),
                        }));
                        const path = [
                          `M ${coords[0].x},${plotBottom}`,
                          ...coords.map((c) => `L ${c.x},${c.y}`),
                          `L ${coords[coords.length - 1].x},${plotBottom}`,
                          'Z',
                        ].join(' ');
                        return (
                          <path
                            key={`ob-area-${s.id}`}
                            d={path}
                            fill={`url(#ob-grad-${s.id})`}
                          />
                        );
                      })}

                    {/* Series Lines & Nodes */}
                    {monthlySeries.map((s) => {
                      const points = s.values
                        .map((v, i) => `${getX(i)},${getY(v)}`)
                        .join(' ');
                      return (
                        <g key={s.id}>
                          <polyline
                            fill="none"
                            stroke={s.color}
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            points={points}
                          />
                          {s.values.map((v, i) => {
                            const active = hoveredMonthIdx === i;
                            return (
                              <circle
                                key={i}
                                cx={getX(i)}
                                cy={getY(v)}
                                r={active ? 5.5 : 4}
                                fill={active ? s.color : '#FFFFFF'}
                                stroke={s.color}
                                strokeWidth="2.5"
                              />
                            );
                          })}
                        </g>
                      );
                    })}

                    {months.map((m, idx) => (
                      <text
                        key={m}
                        x={getX(idx)}
                        y="244"
                        textAnchor="middle"
                        className={`text-[11px] font-normal ${
                          hoveredMonthIdx === idx ? 'fill-slate-800' : 'fill-slate-400'
                        }`}
                      >
                        {m}
                      </text>
                    ))}

                    {months.map((m, idx) => {
                      const step = rangeX / Math.max(months.length - 1, 1);
                      return (
                        <rect
                          key={`ob-hit-${m}`}
                          x={getX(idx) - step / 2}
                          y={plotTop}
                          width={step}
                          height={plotHeight}
                          fill="transparent"
                          className="cursor-crosshair"
                          onMouseEnter={() => setHoveredMonthIdx(idx)}
                        />
                      );
                    })}
                  </svg>

                  {hoveredMonthIdx !== null && (
                    <div
                      className="absolute z-30 bg-slate-900/95 text-white border border-slate-700 shadow-xl rounded-xl p-3 text-[11px] font-normal pointer-events-none min-w-[195px]"
                      style={{
                        left: `${Math.min(
                          82,
                          Math.max(18, (getX(hoveredMonthIdx) / svgW) * 100)
                        )}%`,
                        top: '8px',
                        transform: 'translateX(-50%)',
                      }}
                    >
                      <div className="text-text-tertiary text-[10px] font-normal uppercase tracking-wider mb-1.5 border-b border-slate-700/80 pb-1">
                        {months[hoveredMonthIdx]} (Monthly)
                      </div>
                      <div className="space-y-1">
                        {monthlySeries.map((s) => {
                          const val = s.values[hoveredMonthIdx] ?? 0;
                          return (
                            <div
                              key={s.id}
                              className="flex items-center justify-between gap-4"
                            >
                              <span className="inline-flex items-center gap-1.5 text-border-default">
                                <span
                                  className="w-2 h-2 rounded-full"
                                  style={{ backgroundColor: s.color }}
                                />
                                <span>{s.label}</span>
                              </span>
                              <span className="font-normal text-white tabular-nums">
                                {val} ({pct(val, totalOutlets)}%)
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-border-default flex flex-wrap items-center justify-between gap-3 text-[12px] font-normal text-text-secondary">
                  <span>Showing 6-month progression (Jul 2026 – Dec 2026)</span>
                  <div className="flex flex-wrap items-center gap-4">
                    {monthlySeries.map((s) => (
                      <span key={s.id}>
                        {s.label}:{' '}
                        <span className="font-normal text-text-primary tabular-nums">
                          {s.current} ({pct(s.current, totalOutlets)}%)
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* SUB-TAB 2: REGIONAL PERFORMANCE */}
      {subTab === 'regional' && (
        <div className="space-y-4">
          {/* Compact Activity Completion by Region Grid */}
          <div className="bg-bg-surface border border-border-default/85 rounded-xl p-4 sm:p-5 shadow-2xs space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="text-[16px] leading-[22px] font-normal text-text-primary">
                  Activity completion by region
                </h4>
                <span className="text-[12px] font-normal text-text-tertiary">
                  Compact regional breakdown · Click any region card to filter the table below
                </span>
              </div>
              <div className="flex items-center gap-2">
                {selectedRegionCard && (
                  <button
                    type="button"
                    onClick={() => setSelectedRegionCard(null)}
                    className="h-9 px-3 rounded-xl border border-primary/30 bg-primary-container text-primary hover:bg-primary-container/70 text-[12px] font-normal inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Region: {selectedRegionCard}</span>
                    <X size={13} />
                  </button>
                )}
                <div className="relative">
                  {openFilterMenu === 'activityMetric' && (
                    <div
                      className="fixed inset-0 z-30"
                      onClick={() => setOpenFilterMenu(null)}
                    />
                  )}
                  <button
                    type="button"
                    aria-label="Select platform tracking metric"
                    aria-haspopup="listbox"
                    aria-expanded={openFilterMenu === 'activityMetric'}
                    onClick={() =>
                      setOpenFilterMenu((prev) =>
                        prev === 'activityMetric' ? null : 'activityMetric'
                      )
                    }
                    className={`relative z-40 h-9 px-3.5 rounded-xl border bg-bg-surface text-[13px] font-normal inline-flex items-center justify-between gap-2.5 outline-none transition-all cursor-pointer whitespace-nowrap ${
                      openFilterMenu === 'activityMetric'
                        ? 'border-primary ring-2 ring-primary/15 text-primary'
                        : 'border-border-default hover:border-border-emphasis text-text-primary'
                    }`}
                  >
                    <span>
                      {ACTIVITY_FIELDS.find((f) => f.key === selectedActivityMetric)?.label ||
                        'Details Received'}
                    </span>
                    <ChevronDown
                      size={13}
                      className={`shrink-0 transition-transform duration-150 ${
                        openFilterMenu === 'activityMetric'
                          ? 'rotate-180 text-primary'
                          : 'text-text-secondary'
                      }`}
                    />
                  </button>

                  {openFilterMenu === 'activityMetric' && (
                    <div
                      role="listbox"
                      aria-label="Platform tracking metric options"
                      className="absolute right-0 top-full mt-1.5 w-60 bg-bg-surface border border-border-default/90 rounded-xl shadow-xl py-1.5 z-40 px-1 space-y-0.5"
                    >
                      {ACTIVITY_FIELDS.map((f) => {
                        const active = selectedActivityMetric === f.key;
                        return (
                          <button
                            key={f.key}
                            type="button"
                            role="option"
                            aria-selected={active}
                            onClick={() => {
                              setSelectedActivityMetric(f.key);
                              setOpenFilterMenu(null);
                            }}
                            className={`w-full px-2.5 py-2 rounded-lg text-left text-[13px] font-normal flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                              active
                                ? 'bg-primary-container text-primary'
                                : 'text-text-secondary hover:bg-bg-surface-secondary hover:text-text-primary'
                            }`}
                          >
                            <span>{f.label}</span>
                            {active && <Check size={13} className="text-primary shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {filteredRegions.length === 0 ? (
              <p className="text-[13px] text-text-tertiary py-2">No regions in this selection.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5">
                {[...filteredRegions]
                  .sort(
                    (a, b) =>
                      pct(b[selectedActivityMetric], b.total) -
                      pct(a[selectedActivityMetric], a.total)
                  )
                  .map((r) => {
                    const done = r[selectedActivityMetric];
                    const ratio = pct(done, r.total);
                    const isSelected = selectedRegionCard === r.region;
                    const barColor =
                      ratio >= 80
                        ? 'bg-success'
                        : ratio >= 20
                        ? 'bg-primary'
                        : ratio > 0
                        ? 'bg-warning'
                        : 'bg-border-emphasis';
                    const badgeCls =
                      ratio >= 80
                        ? 'text-on-success-container bg-success-container border-success/80'
                        : ratio >= 20
                        ? 'text-primary bg-primary-container border-primary/80'
                        : ratio > 0
                        ? 'text-on-warning-container bg-warning-container border-warning/80'
                        : 'text-text-secondary bg-bg-surface-secondary border-border-default';
                    return (
                      <button
                        key={r.region}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => {
                          const next = isSelected ? null : r.region;
                          setSelectedRegionCard(next);
                          if (next) {
                            requestAnimationFrame(() => {
                              regionalTableRef.current?.scrollIntoView({
                                behavior: 'smooth',
                                block: 'nearest',
                              });
                            });
                          }
                        }}
                        className={`p-2.5 rounded-xl border transition-all text-left cursor-pointer ${
                          isSelected
                            ? 'border-primary bg-primary-container/70 ring-2 ring-primary/20 shadow-2xs'
                            : 'border-border-default/80 bg-bg-page/50 hover:border-primary/50 hover:bg-primary-container/30'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[13px] font-normal text-text-primary truncate">
                            {r.region}
                          </span>
                          <span
                            className={`px-1.5 py-0.5 rounded-md border text-[11px] font-normal tabular-nums shrink-0 ${badgeCls}`}
                          >
                            {ratio}%
                          </span>
                        </div>
                        <div className="mt-1.5 flex items-center gap-2">
                          <div className="flex-1 h-1.5 bg-border-default/80 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                              style={{ width: `${ratio}%` }}
                            />
                          </div>
                          <span className="text-[11px] font-normal text-text-secondary tabular-nums shrink-0">
                            {done}/{r.total}
                          </span>
                        </div>
                      </button>
                    );
                  })}
              </div>
            )}
          </div>

          <div
            ref={regionalTableRef}
            className="bg-bg-surface border border-border-default/85 rounded-xl shadow-2xs overflow-hidden"
          >
            <div className="px-5 py-3.5 border-b border-border-default flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <h4 className="text-[16px] leading-[22px] font-normal text-text-primary">Regional performance</h4>
                {selectedRegionCard && (
                  <button
                    type="button"
                    onClick={() => setSelectedRegionCard(null)}
                    className="px-2.5 py-0.5 rounded-full bg-primary-container border border-primary/25 text-[12px] font-normal text-primary hover:bg-primary-container/70 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>{selectedRegionCard}</span>
                    <X size={12} />
                  </button>
                )}
              </div>
              <button
                type="button"
                aria-label="Download Regional performance report"
                title="Download Report"
                onClick={() => {
                  const rows = selectedRegionCard
                    ? filteredRegions.filter((r) => r.region === selectedRegionCard)
                    : filteredRegions;
                  const slug = dateRange.toLowerCase().replace(/[^a-z0-9]+/g, '_');
                  downloadCsvReport(
                    `regional_performance_${slug}.csv`,
                    [
                      'Zone',
                      'Circle',
                      'Region',
                      'Total',
                      'Details',
                      'Ad accounts',
                      'Meta sent',
                      'Meta received',
                      'Completion %',
                      'GMB',
                      'Virtual no.',
                    ],
                    rows.map((r) => [
                      r.zone,
                      r.circle,
                      r.region,
                      r.total,
                      r.details,
                      r.ad,
                      r.metaSent,
                      r.metaReceived,
                      `${r.completion}%`,
                      r.gmb,
                      r.virtual,
                    ])
                  );
                  onShowToast?.(
                    `Exported regional performance report (${rows.length} ${
                      rows.length === 1 ? 'region' : 'regions'
                    }).`,
                    'success'
                  );
                }}
                className="w-9 h-9 rounded-xl border border-border-default bg-bg-surface hover:bg-bg-surface-secondary hover:border-border-emphasis text-text-secondary flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <Download size={15} />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[13px]">
                <thead>
                  <tr className="bg-bg-page/90 border-b border-border-default/80 font-normal text-text-secondary">
                    <th className="py-3 px-3.5">Zone</th>
                    <th className="py-3 px-3.5">Circle</th>
                    <th className="py-3 px-3.5">Region</th>
                    <th className="py-3 px-3 text-right">Total</th>
                    <th className="py-3 px-3 text-right">Details</th>
                    <th className="py-3 px-3 text-right">Ad accounts</th>
                    <th className="py-3 px-3 text-right">Meta sent</th>
                    <th className="py-3 px-3 text-right">Meta received</th>
                    <th className="py-3 px-3.5">Completion</th>
                    <th className="py-3 px-3 text-right">GMB</th>
                    <th className="py-3 px-3 text-right">Virtual no.</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-default font-normal">
                  {(selectedRegionCard
                    ? filteredRegions.filter((r) => r.region === selectedRegionCard)
                    : filteredRegions
                  ).map((r) => (
                    <tr
                      key={r.region}
                      onClick={() => handleSelectRegionRow(r.region)}
                      className="hover:bg-primary-container/40 cursor-pointer transition-colors"
                    >
                      <td className="py-3 px-3.5 text-text-secondary">{r.zone}</td>
                      <td className="py-3 px-3.5 text-text-secondary">{r.circle}</td>
                      <td className="py-3 px-3.5 font-normal text-primary">{r.region}</td>
                      <td className="py-3 px-3 text-right font-normal text-text-primary tabular-nums">
                        {r.total}
                      </td>
                      <td className="py-3 px-3 text-right text-text-secondary tabular-nums">{r.details}</td>
                      <td className="py-3 px-3 text-right text-text-secondary tabular-nums">{r.ad}</td>
                      <td className="py-3 px-3 text-right text-text-secondary tabular-nums">
                        {r.metaSent}
                      </td>
                      <td className="py-3 px-3 text-right text-text-secondary tabular-nums">
                        {r.metaReceived}
                      </td>
                      <td className="py-3 px-3.5">
                        <CompletionPill value={r.completion} regular />
                      </td>
                      <td className="py-3 px-3 text-right text-text-secondary tabular-nums">{r.gmb}</td>
                      <td className="py-3 px-3 text-right text-text-secondary tabular-nums">
                        {r.virtual}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 4: OUTLET DETAILS */}
      {subTab === 'outlets' && (
        <div className="space-y-3">
          <div className="bg-bg-surface border border-border-default/85 rounded-xl p-4 shadow-2xs space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <h4 className="text-[16px] leading-[22px] font-normal text-text-primary">Outlet-level details</h4>
                {selectedRegionCard && (
                  <button
                    type="button"
                    onClick={() => setSelectedRegionCard(null)}
                    className="px-2.5 py-0.5 rounded-full bg-primary-container border border-primary/25 text-[12px] font-normal text-primary hover:bg-primary-container/70 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>Region: {selectedRegionCard}</span>
                    <X size={12} />
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative flex-1 min-w-[220px]">
                <Search
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none"
                />
                <input
                  type="text"
                  value={outletSearch}
                  onChange={(e) => setOutletSearch(e.target.value)}
                  placeholder="Search outlet name or ID"
                  className="w-full h-10 pl-8 pr-3 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary placeholder:text-text-tertiary outline-none focus:border-primary"
                />
              </div>

              {(() => {
                const statusOptions = [
                  { id: '', label: 'All onboarding statuses' },
                  { id: 'pending', label: 'Any activity pending' },
                  { id: 'complete', label: 'All activities complete' },
                  { id: 'metaPending', label: 'Meta access pending' },
                  { id: 'gmbPending', label: 'GMB pending' },
                  { id: 'virtualPending', label: 'Virtual number pending' },
                ] as const;
                const activeStatusLabel =
                  statusOptions.find((s) => s.id === outletStatus)?.label ||
                  'All onboarding statuses';
                const isStatusOpen = openFilterMenu === 'outletStatus';

                return (
                  <div className={`relative ${isStatusOpen ? 'z-40' : 'z-10'}`}>
                    {isStatusOpen && (
                      <div
                        className="fixed inset-0 z-30"
                        onClick={() => setOpenFilterMenu(null)}
                      />
                    )}
                    <button
                      type="button"
                      aria-label="Filter outlets by onboarding status"
                      aria-haspopup="listbox"
                      aria-expanded={isStatusOpen}
                      onClick={() =>
                        setOpenFilterMenu((prev) =>
                          prev === 'outletStatus' ? null : 'outletStatus'
                        )
                      }
                      className={`relative z-40 h-10 px-3.5 rounded-xl border bg-bg-surface text-[13px] font-normal inline-flex items-center justify-between gap-2.5 min-w-[215px] outline-none transition-all cursor-pointer ${
                        isStatusOpen
                          ? 'border-primary ring-2 ring-primary/15 text-primary'
                          : outletStatus
                          ? 'border-primary/50 bg-primary-container/30 text-text-primary font-normal'
                          : 'border-border-default hover:border-border-emphasis text-text-primary'
                      }`}
                    >
                      <span className="truncate">{activeStatusLabel}</span>
                      <ChevronDown
                        size={14}
                        className={`shrink-0 transition-transform duration-150 ${
                          isStatusOpen ? 'rotate-180 text-primary' : 'text-text-secondary'
                        }`}
                      />
                    </button>

                    {isStatusOpen && (
                      <div
                        role="listbox"
                        aria-label="Onboarding status options"
                        className="absolute left-0 top-full mt-1.5 w-60 bg-bg-surface border border-border-default/90 rounded-xl shadow-xl py-1.5 z-40 px-1 space-y-0.5"
                      >
                        {statusOptions.map((opt) => {
                          const active = outletStatus === opt.id;
                          return (
                            <button
                              key={opt.id || 'all'}
                              type="button"
                              role="option"
                              aria-selected={active}
                              onClick={() => {
                                setOutletStatus(opt.id);
                                setOpenFilterMenu(null);
                              }}
                              className={`w-full px-2.5 py-2 rounded-lg text-left text-[13px] flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                active
                                  ? 'bg-primary-container text-primary font-normal'
                                  : 'text-text-secondary font-normal hover:bg-bg-surface-secondary hover:text-text-primary'
                              }`}
                            >
                              <span>{opt.label}</span>
                              {active && <Check size={13} className="text-primary shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })()}

              <button
                type="button"
                onClick={() => {
                  setOutletSearch('');
                  setOutletStatus('');
                }}
                className="h-10 px-4 rounded-xl border border-border-default bg-bg-page hover:bg-bg-surface-secondary text-text-secondary text-[13px] font-normal cursor-pointer"
              >
                Clear search
              </button>

              <button
                type="button"
                aria-label="Download Outlet details report"
                title="Download Report"
                onClick={() => {
                  const slug = dateRange.toLowerCase().replace(/[^a-z0-9]+/g, '_');
                  downloadCsvReport(
                    `outlet_details_${slug}.csv`,
                    [
                      'Outlet ID',
                      'Outlet name',
                      'Zone',
                      'Circle',
                      'Region',
                      'Details',
                      'Ad account',
                      'Meta sent',
                      'Meta received',
                      'GMB',
                      'Virtual no.',
                    ],
                    filteredOutlets.map((o) => [
                      o.outletId,
                      o.outlet,
                      o.zone,
                      o.circle,
                      o.region,
                      o.details ? 'Done' : 'Pending',
                      o.ad ? 'Done' : 'Pending',
                      o.metaSent ? 'Done' : 'Pending',
                      o.metaReceived ? 'Done' : 'Pending',
                      o.gmb ? 'Done' : 'Pending',
                      o.virtual ? 'Done' : 'Pending',
                    ])
                  );
                  onShowToast?.(
                    `Exported outlet details report (${filteredOutlets.length} ${
                      filteredOutlets.length === 1 ? 'outlet' : 'outlets'
                    }).`,
                    'success'
                  );
                }}
                className="w-10 h-10 rounded-xl border border-border-default bg-bg-surface hover:bg-bg-surface-secondary hover:border-border-emphasis text-text-secondary flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <Download size={15} />
              </button>
            </div>
          </div>

          <div className="bg-bg-surface border border-border-default/85 rounded-xl shadow-2xs overflow-hidden">
            <div className="overflow-x-auto max-h-[540px]">
              <table className="w-full text-left border-collapse text-[13px] whitespace-nowrap">
                <thead className="sticky top-0 z-10">
                  <tr className="bg-bg-page border-b border-border-default/80 font-normal text-text-secondary">
                    <th className="py-3 px-3.5">Outlet ID</th>
                    <th className="py-3 px-3.5">Outlet name</th>
                    <th className="py-3 px-3.5">Zone</th>
                    <th className="py-3 px-3.5">Circle</th>
                    <th className="py-3 px-3.5">Region</th>
                    <th className="py-3 px-3.5">Details</th>
                    <th className="py-3 px-3.5">Ad account</th>
                    <th className="py-3 px-3.5">Meta sent</th>
                    <th className="py-3 px-3.5">Meta received</th>
                    <th className="py-3 px-3.5">GMB</th>
                    <th className="py-3 px-3.5">Virtual no.</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-default font-normal">
                  {filteredOutlets.slice(0, 250).map((o) => (
                    <tr key={`${o.region}-${o.outletId}`} className="hover:bg-bg-surface-secondary/80">
                      <td className="py-2.5 px-3.5 font-normal text-primary">{o.outletId}</td>
                      <td className="py-2.5 px-3.5 font-normal text-text-primary">{o.outlet}</td>
                      <td className="py-2.5 px-3.5 font-normal text-text-secondary">{o.zone}</td>
                      <td className="py-2.5 px-3.5 font-normal text-text-secondary">{o.circle}</td>
                      <td className="py-2.5 px-3.5 font-normal text-text-secondary">{o.region}</td>
                      <td className="py-2.5 px-3.5">
                        <StatusMark done={o.details} regular />
                      </td>
                      <td className="py-2.5 px-3.5">
                        <StatusMark done={o.ad} regular />
                      </td>
                      <td className="py-2.5 px-3.5">
                        <StatusMark done={o.metaSent} regular />
                      </td>
                      <td className="py-2.5 px-3.5">
                        <StatusMark done={o.metaReceived} regular />
                      </td>
                      <td className="py-2.5 px-3.5">
                        <StatusMark done={o.gmb} regular />
                      </td>
                      <td className="py-2.5 px-3.5">
                        <StatusMark done={o.virtual} regular />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Attention Required Region Shutter Drawer */}
      {attentionDrawerRegion &&
        (() => {
          const regionOutlets = scopedOutlets.filter(
            (o) => o.region === attentionDrawerRegion.region
          );
          const awaitingCount = regionOutlets.filter(
            (o) => !o.metaReceived
          ).length;
          const completedCount = regionOutlets.filter(
            (o) => o.metaReceived
          ).length;
          const q = drawerSearch.trim().toLowerCase();
          const displayedOutlets = regionOutlets.filter((o) => {
            if (drawerFilter === 'awaiting' && o.metaReceived) return false;
            if (drawerFilter === 'completed' && !o.metaReceived) return false;
            if (
              q &&
              !o.outlet.toLowerCase().includes(q) &&
              !o.outletId.toLowerCase().includes(q)
            ) {
              return false;
            }
            return true;
          });

          return (
            <div
              className="fixed inset-0 z-50 overflow-hidden"
              role="dialog"
              aria-modal="true"
              aria-label={`${attentionDrawerRegion.region} outlets drawer`}
            >
              <div
                className="fixed inset-0 bg-slate-900/30 backdrop-blur-xs transition-opacity"
                onClick={() => setAttentionDrawerRegion(null)}
              />
              <div className="fixed inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
                <div className="w-screen max-w-[880px] bg-bg-surface shadow-2xl border-l border-border-default/85 flex flex-col h-full">
                  {/* Drawer Header */}
                  <div className="px-6 py-4 border-b border-border-default/80 flex items-start justify-between gap-4 bg-bg-surface">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <h3 className="text-[20px] leading-[26px] font-normal text-text-primary tracking-[-0.01em] truncate">
                          {attentionDrawerRegion.region}
                        </h3>
                        <CompletionPill
                          value={attentionDrawerRegion.completion}
                        />
                      </div>
                      <p className="text-[13px] font-normal text-text-secondary mt-0.5">
                        {attentionDrawerRegion.zone} ·{' '}
                        {attentionDrawerRegion.circle} Circle ·{' '}
                        {attentionDrawerRegion.total -
                          attentionDrawerRegion.metaReceived}{' '}
                        awaiting Meta access
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setAttentionDrawerRegion(null)}
                      aria-label="Close drawer"
                      className="w-8 h-8 rounded-full border border-border-default bg-bg-page hover:bg-bg-surface-secondary text-text-secondary hover:text-text-secondary flex items-center justify-center transition-colors cursor-pointer shrink-0"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  {/* Region KPI Strip */}
                  <div className="px-6 py-3.5 bg-bg-page/70 border-b border-border-default/75 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    <div className="bg-bg-surface border border-border-default/80 rounded-xl px-3 py-2">
                      <div className="text-[11px] font-normal text-text-secondary">
                        Total Outlets
                      </div>
                      <div className="text-[16px] font-normal text-text-primary tabular-nums mt-0.5">
                        {attentionDrawerRegion.total}
                      </div>
                    </div>
                    <div className="bg-bg-surface border border-border-default/80 rounded-xl px-3 py-2">
                      <div className="text-[11px] font-normal text-text-secondary">
                        Meta Received
                      </div>
                      <div className="text-[16px] font-normal text-success-dark tabular-nums mt-0.5">
                        {attentionDrawerRegion.metaReceived}
                      </div>
                    </div>
                    <div className="bg-bg-surface border border-warning/80 rounded-xl px-3 py-2">
                      <div className="text-[11px] font-normal text-on-warning-container">
                        Awaiting Meta
                      </div>
                      <div className="text-[16px] font-normal text-on-warning-container tabular-nums mt-0.5">
                        {attentionDrawerRegion.total -
                          attentionDrawerRegion.metaReceived}
                      </div>
                    </div>
                    <div className="bg-bg-surface border border-border-default/80 rounded-xl px-3 py-2">
                      <div className="text-[11px] font-normal text-text-secondary">
                        Details Received
                      </div>
                      <div className="text-[16px] font-normal text-primary tabular-nums mt-0.5">
                        {attentionDrawerRegion.details}
                      </div>
                    </div>
                  </div>

                  {/* Filter Tabs + Search */}
                  <div className="px-6 py-3 border-b border-border-default/75 flex flex-wrap items-center justify-between gap-2.5 bg-bg-surface">
                    <div className="inline-flex items-center p-0.5 rounded-lg bg-bg-surface-secondary border border-border-default/70">
                      {(
                        [
                          {
                            id: 'awaiting',
                            label: `Awaiting Meta (${awaitingCount})`,
                          },
                          {
                            id: 'all',
                            label: `All (${regionOutlets.length})`,
                          },
                          {
                            id: 'completed',
                            label: `Completed (${completedCount})`,
                          },
                        ] as const
                      ).map((tab) => {
                        const active = drawerFilter === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setDrawerFilter(tab.id)}
                            className={`px-2.5 py-1 rounded-md text-[12px] font-normal transition-all cursor-pointer ${
                              active
                                ? 'bg-bg-surface text-primary shadow-2xs'
                                : 'text-text-secondary hover:text-text-primary'
                            }`}
                          >
                            {tab.label}
                          </button>
                        );
                      })}
                    </div>

                    <div className="relative flex-1 min-w-[180px] max-w-[260px]">
                      <Search
                        size={14}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary"
                      />
                      <input
                        type="text"
                        value={drawerSearch}
                        onChange={(e) => setDrawerSearch(e.target.value)}
                        placeholder="Search outlet name or ID..."
                        className="w-full h-8.5 pl-8 pr-3 rounded-lg border border-border-default bg-bg-page/70 focus:bg-bg-surface text-[13px] font-normal text-text-primary placeholder:text-text-tertiary outline-none focus:border-primary"
                      />
                    </div>
                  </div>

                  {/* Outlet List Table */}
                  <div className="flex-1 overflow-y-auto overflow-x-auto">
                    {displayedOutlets.length === 0 ? (
                      <div className="p-10 text-center text-[13px] font-normal text-text-secondary">
                        No outlets match the selected filter in{' '}
                        {attentionDrawerRegion.region}.
                      </div>
                    ) : (
                      <table className="w-full text-left border-collapse text-[12px] whitespace-nowrap">
                        <thead className="sticky top-0 z-10">
                          <tr className="bg-bg-page border-b border-border-default/80 font-normal text-text-secondary">
                            <th className="py-2.5 px-3">Outlet ID</th>
                            <th className="py-2.5 px-3">Outlet name</th>
                            <th className="py-2.5 px-2 text-center">Details</th>
                            <th className="py-2.5 px-2 text-center">
                              Ad account
                            </th>
                            <th className="py-2.5 px-2 text-center">
                              Meta sent
                            </th>
                            <th className="py-2.5 px-2 text-center">
                              Meta received
                            </th>
                            <th className="py-2.5 px-2 text-center">GMB</th>
                            <th className="py-2.5 px-2.5 text-center">
                              Virtual no.
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border-default">
                          {displayedOutlets.map((o) => (
                            <tr
                              key={`${o.region}-${o.outletId}`}
                              className="hover:bg-bg-surface-secondary/80"
                            >
                              <td className="py-2.5 px-3 font-normal text-primary">
                                {o.outletId}
                              </td>
                              <td className="py-2.5 px-3 font-normal text-text-primary max-w-[200px] truncate">
                                {o.outlet}
                              </td>
                              <td className="py-2.5 px-2 text-center">
                                <StatusMark done={o.details} />
                              </td>
                              <td className="py-2.5 px-2 text-center">
                                <StatusMark done={o.ad} />
                              </td>
                              <td className="py-2.5 px-2 text-center">
                                <StatusMark done={o.metaSent} />
                              </td>
                              <td className="py-2.5 px-2 text-center">
                                <StatusMark done={o.metaReceived} />
                              </td>
                              <td className="py-2.5 px-2 text-center">
                                <StatusMark done={o.gmb} />
                              </td>
                              <td className="py-2.5 px-2.5 text-center">
                                <StatusMark done={o.virtual} />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>

                  {/* Drawer Footer */}
                  <div className="px-6 py-3.5 border-t border-border-default/80 bg-bg-page/80 flex items-center justify-between gap-3">
                    <span className="text-[12px] font-normal text-text-secondary">
                      Showing{' '}
                      <strong className="text-text-primary">
                        {displayedOutlets.length}
                      </strong>{' '}
                      of {regionOutlets.length} outlets
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setAttentionDrawerRegion(null)}
                        className="h-9 px-4 rounded-xl border border-border-default bg-bg-surface hover:bg-bg-surface-secondary text-text-secondary text-[13px] font-normal transition-colors cursor-pointer"
                      >
                        Close
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const regionName = attentionDrawerRegion.region;
                          setAttentionDrawerRegion(null);
                          handleSelectRegionRow(regionName);
                        }}
                        className="h-9 px-4 rounded-xl bg-primary hover:bg-[#1559dc] text-white text-[13px] font-normal transition-colors cursor-pointer"
                      >
                        Open in Outlet Details →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}
    </div>
  );
}
