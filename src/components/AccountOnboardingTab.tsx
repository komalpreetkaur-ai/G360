import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Download,
  RotateCcw,
  Search,
} from 'lucide-react';
import {
  ONBOARDING_DEMO_DATA,
  type OnboardingOutletRecord,
  type OnboardingRegionRecord,
} from '../data/onboardingDemoData';

type OnboardingSubTab = 'overview' | 'regional' | 'activity' | 'outlets' | 'reports';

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

function CompletionPill({ value }: { value: number }) {
  const cls =
    value >= 80
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200/80'
      : value === 0
      ? 'bg-red-50 text-red-700 border-red-200/80'
      : 'bg-amber-50 text-amber-700 border-amber-200/80';
  return (
    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${cls}`}>
      {value}%
    </span>
  );
}

function StatusMark({ done }: { done: boolean }) {
  return done ? (
    <span className="inline-flex items-center gap-1 text-[12px] font-bold text-emerald-700">
      <CheckCircle2 size={13} />
      <span>Done</span>
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-slate-400">
      <Clock size={12} />
      <span>Pending</span>
    </span>
  );
}

const ProgressRow: React.FC<{
  label: string;
  count: number;
  total: number;
  tone?: 'blue' | 'green' | 'amber';
}> = ({ label, count, total, tone = 'blue' }) => {
  const ratio = pct(count, total);
  const fillCls =
    tone === 'green' ? 'bg-emerald-500' : tone === 'amber' ? 'bg-amber-500' : 'bg-[#1867FF]';
  return (
    <div className="grid grid-cols-[198px_1fr_92px] items-center gap-3 text-[12.5px]">
      <span className="font-medium text-slate-700 truncate">{label}</span>
      <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full transition-all duration-300 ${fillCls}`} style={{ width: `${ratio}%` }} />
      </div>
      <span className="text-right font-bold text-slate-800 tabular-nums">
        {count} <span className="text-slate-400 font-semibold">({ratio}%)</span>
      </span>
    </div>
  );
};

function downloadCsv(filename: string, rows: Array<Array<string | number>>) {
  const csv = rows
    .map((row) => row.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(','))
    .join('\r\n');
  const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function AccountOnboardingTab({
  accountName,
  onShowToast,
}: {
  accountName: string;
  onShowToast?: (message: string, type?: 'success' | 'info' | 'error') => void;
}) {
  const { regions, outlets } = ONBOARDING_DEMO_DATA;

  const [subTab, setSubTab] = useState<OnboardingSubTab>('overview');
  const [zoneFilter, setZoneFilter] = useState('');
  const [circleFilter, setCircleFilter] = useState('');
  const [regionFilter, setRegionFilter] = useState('');
  const [globalSearch, setGlobalSearch] = useState('');

  // Platform Tracking metric selector
  const [selectedActivityMetric, setSelectedActivityMetric] = useState<MetricKey>('details');

  // Outlet Details filters
  const [outletSearch, setOutletSearch] = useState('');
  const [outletStatus, setOutletStatus] = useState<
    '' | 'pending' | 'complete' | 'metaPending' | 'gmbPending' | 'virtualPending'
  >('');

  const availableCircles = useMemo(
    () => [...new Set(regions.filter((r) => !zoneFilter || r.zone === zoneFilter).map((r) => r.circle))],
    [regions, zoneFilter]
  );

  const availableRegions = useMemo(
    () =>
      [
        ...new Set(
          regions
            .filter(
              (r) =>
                (!zoneFilter || r.zone === zoneFilter) &&
                (!circleFilter || r.circle === circleFilter)
            )
            .map((r) => r.region)
        ),
      ],
    [regions, zoneFilter, circleFilter]
  );

  const filteredRegions = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    return regions.filter(
      (r) =>
        (!zoneFilter || r.zone === zoneFilter) &&
        (!circleFilter || r.circle === circleFilter) &&
        (!regionFilter || r.region === regionFilter) &&
        (!q || r.region.toLowerCase().includes(q) || r.circle.toLowerCase().includes(q))
    );
  }, [regions, zoneFilter, circleFilter, regionFilter, globalSearch]);

  const scopedOutlets = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    return outlets.filter(
      (o) =>
        (!zoneFilter || o.zone === zoneFilter) &&
        (!circleFilter || o.circle === circleFilter) &&
        (!regionFilter || o.region === regionFilter) &&
        (!q ||
          o.region.toLowerCase().includes(q) ||
          o.outlet.toLowerCase().includes(q) ||
          o.outletId.toLowerCase().includes(q))
    );
  }, [outlets, zoneFilter, circleFilter, regionFilter, globalSearch]);

  const filteredOutlets = useMemo(() => {
    const q = outletSearch.trim().toLowerCase();
    return scopedOutlets.filter((o: OnboardingOutletRecord) => {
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
  }, [scopedOutlets, outletSearch, outletStatus]);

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

  const overallCompletion = pct(totalsByMetric.metaReceived, totalOutlets);

  const rankedRegions = useMemo(
    () => [...filteredRegions].sort((a, b) => b.completion - a.completion).slice(0, 7),
    [filteredRegions]
  );

  const attentionRegions = useMemo(
    () =>
      [...filteredRegions]
        .filter((r) => r.completion < 20)
        .sort((a, b) => b.total - a.total)
        .slice(0, 6),
    [filteredRegions]
  );

  const handleResetFilters = () => {
    setZoneFilter('');
    setCircleFilter('');
    setRegionFilter('');
    setGlobalSearch('');
  };

  const handleSelectRegionRow = (region: string) => {
    setRegionFilter(region);
    setSubTab('outlets');
  };

  const handleExportRegionalCsv = () => {
    const head = [
      'Zone',
      'Circle',
      'Region',
      'Total',
      'Details Received',
      'Ad Account Created',
      'Meta Access Sent',
      'Meta Access Received',
      'Completion %',
      'GMB Completed',
      'Virtual Number Enabled',
    ];
    downloadCsv(`${accountName.toLowerCase().replace(/\s+/g, '-')}-regional-onboarding.csv`, [
      head,
      ...filteredRegions.map((r) => [
        r.zone,
        r.circle,
        r.region,
        r.total,
        r.details,
        r.ad,
        r.metaSent,
        r.metaReceived,
        r.completion,
        r.gmb,
        r.virtual,
      ]),
    ]);
    onShowToast?.(`Downloaded Regional MIS CSV (${filteredRegions.length} regions)`, 'success');
  };

  const handleExportOutletsCsv = () => {
    downloadCsv(`${accountName.toLowerCase().replace(/\s+/g, '-')}-outlet-onboarding.csv`, [
      ['Outlet ID', 'Outlet', 'Zone', 'Circle', 'Region', ...ACTIVITY_FIELDS.map((f) => f.label)],
      ...scopedOutlets.map((o) => [
        o.outletId,
        o.outlet,
        o.zone,
        o.circle,
        o.region,
        ...ACTIVITY_FIELDS.map((f) => (o[f.key] ? 'Completed' : 'Pending')),
      ]),
    ]);
    onShowToast?.(`Downloaded Outlet MIS CSV (${scopedOutlets.length} outlets)`, 'success');
  };

  const handleExportKpiCsv = () => {
    downloadCsv(`${accountName.toLowerCase().replace(/\s+/g, '-')}-kpi-summary.csv`, [
      ['Metric', 'Value'],
      ['Account', accountName],
      ['Total outlets', totalOutlets],
      ...ACTIVITY_FIELDS.map((f) => [f.label, totalsByMetric[f.key]]),
      ['Overall completion %', overallCompletion],
    ]);
    onShowToast?.(`Downloaded KPI Summary CSV for ${accountName}`, 'success');
  };

  return (
    <div className="space-y-4">
      {/* Scope Header + Filters Toolbar */}
      <div className="bg-white border border-slate-200/85 rounded-2xl p-5 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-[16px] font-black text-slate-900 tracking-tight">
              National Onboarding Dashboard
            </h3>
            <p className="text-[12px] font-medium text-slate-500 mt-0.5">
              {accountName} · India-wide outlet onboarding tracker
            </p>
          </div>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-[#1867FF] text-[12px] font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Showing {totalOutlets.toLocaleString()} outlets · {filteredRegions.length} regions
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.4fr_auto] gap-3 items-end">
          <div>
            <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">
              Zone
            </label>
            <select
              value={zoneFilter}
              onChange={(e) => {
                const nextZone = e.target.value;
                setZoneFilter(nextZone);
                setCircleFilter('');
                setRegionFilter('');
              }}
              aria-label="Filter by Zone"
              className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 outline-none focus:border-[#1867FF] focus:ring-2 focus:ring-[#1867FF]/15 cursor-pointer"
            >
              <option value="">All India</option>
              <option value="India 1">India 1</option>
              <option value="India 2">India 2</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">
              Circle
            </label>
            <select
              value={circleFilter}
              onChange={(e) => {
                setCircleFilter(e.target.value);
                setRegionFilter('');
              }}
              aria-label="Filter by Circle"
              className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 outline-none focus:border-[#1867FF] focus:ring-2 focus:ring-[#1867FF]/15 cursor-pointer"
            >
              <option value="">All Circles</option>
              {availableCircles.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">
              Region
            </label>
            <select
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
              aria-label="Filter by Region"
              className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 outline-none focus:border-[#1867FF] focus:ring-2 focus:ring-[#1867FF]/15 cursor-pointer"
            >
              <option value="">All Regions</option>
              {availableRegions.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">
              Quick Search
            </label>
            <div className="relative">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Search region or outlet ID"
                className="w-full h-10 pl-8 pr-3 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 placeholder:text-slate-400 outline-none focus:border-[#1867FF] focus:ring-2 focus:ring-[#1867FF]/15"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-[12.5px] font-bold transition-colors cursor-pointer"
          >
            <RotateCcw size={13} />
            <span>Reset filters</span>
          </button>
        </div>
      </div>

      {/* Onboarding Sub-Tabs */}
      <div className="bg-white border border-slate-200/85 rounded-2xl px-5 flex items-center gap-5 overflow-x-auto shadow-2xs">
        {[
          { id: 'overview' as const, label: 'National Overview' },
          { id: 'regional' as const, label: 'Regional Performance' },
          { id: 'activity' as const, label: 'Platform Tracking' },
          { id: 'outlets' as const, label: 'Outlet Details' },
          { id: 'reports' as const, label: 'Reports & Export' },
        ].map((t) => {
          const active = subTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`py-3 text-[12.5px] font-bold border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
                active
                  ? 'border-[#1867FF] text-[#1867FF]'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200/85 rounded-2xl p-4 shadow-2xs">
              <div className="text-[12px] font-bold text-slate-500">Total outlets</div>
              <div className="text-[28px] font-black text-slate-900 tracking-tight mt-1">
                {totalOutlets.toLocaleString()}
              </div>
              <div className="text-[11.5px] font-medium text-slate-400">Across selected scope</div>
            </div>

            <div className="bg-white border border-slate-200/85 rounded-2xl p-4 shadow-2xs">
              <div className="text-[12px] font-bold text-slate-500">Overall completion</div>
              <div className="text-[28px] font-black text-emerald-600 tracking-tight mt-1">
                {overallCompletion}%
              </div>
              <div className="text-[11.5px] font-medium text-slate-400">
                {totalsByMetric.metaReceived} Meta access received
              </div>
            </div>

            <div className="bg-white border border-slate-200/85 rounded-2xl p-4 shadow-2xs">
              <div className="text-[12px] font-bold text-slate-500">Details received</div>
              <div className="text-[28px] font-black text-slate-900 tracking-tight mt-1">
                {totalsByMetric.details}
              </div>
              <div className="text-[11.5px] font-medium text-slate-400">
                {pct(totalsByMetric.details, totalOutlets)}% of total
              </div>
            </div>

            <div className="bg-white border border-slate-200/85 rounded-2xl p-4 shadow-2xs">
              <div className="text-[12px] font-bold text-slate-500">Ad accounts created</div>
              <div className="text-[28px] font-black text-slate-900 tracking-tight mt-1">
                {totalsByMetric.ad}
              </div>
              <div className="text-[11.5px] font-medium text-slate-400">
                {pct(totalsByMetric.ad, totalOutlets)}% of total
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-4">
            <div className="bg-white border border-slate-200/85 rounded-2xl p-5 shadow-2xs space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-[14.5px] font-extrabold text-slate-900">
                  Platform-wise progress
                </h4>
                <span className="text-[11.5px] font-medium text-slate-400">
                  Completed / total outlets
                </span>
              </div>
              <div className="space-y-3">
                {ACTIVITY_FIELDS.map((f) => (
                  <ProgressRow
                    key={f.key}
                    label={f.label}
                    count={totalsByMetric[f.key]}
                    total={totalOutlets}
                    tone={f.highlightGreen ? 'green' : 'blue'}
                  />
                ))}
              </div>
            </div>

            <div className="bg-white border border-slate-200/85 rounded-2xl p-5 shadow-2xs flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h4 className="text-[14.5px] font-extrabold text-slate-900">Zone comparison</h4>
                  <span className="text-[11.5px] font-medium text-slate-400">
                    Meta access received
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {['India 1', 'India 2'].map((z) => {
                    const rows = filteredRegions.filter((r) => r.zone === z);
                    const zoneTotal = sumField(rows, 'total');
                    const zoneMeta = sumField(rows, 'metaReceived');
                    return (
                      <div
                        key={z}
                        className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/50"
                      >
                        <div className="text-[13px] font-bold text-slate-800">{z}</div>
                        <div className="text-[26px] font-black text-slate-900 my-1">
                          {pct(zoneMeta, zoneTotal)}%
                        </div>
                        <div className="text-[11.5px] font-medium text-slate-500">
                          {zoneMeta} / {zoneTotal} Meta access received
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <p className="text-[11.5px] font-medium text-slate-400">
                Completion = Meta Business Access Received ÷ Total Outlets.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-4">
            <div className="bg-white border border-slate-200/85 rounded-2xl p-5 shadow-2xs space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-[14.5px] font-extrabold text-slate-900">
                  Regional performance snapshot
                </h4>
                <button
                  type="button"
                  onClick={() => setSubTab('regional')}
                  className="text-[12px] font-bold text-[#1867FF] hover:underline cursor-pointer"
                >
                  View all regions →
                </button>
              </div>
              <div className="space-y-3">
                {rankedRegions.length === 0 ? (
                  <p className="text-[12.5px] text-slate-400">No regions in this selection.</p>
                ) : (
                  rankedRegions.map((r) => (
                    <div
                      key={r.region}
                      className="grid grid-cols-[120px_1fr_48px] items-center gap-3 text-[12.5px]"
                    >
                      <span className="font-medium text-slate-700 truncate">{r.region}</span>
                      <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            r.completion >= 80
                              ? 'bg-emerald-500'
                              : r.completion < 20
                              ? 'bg-amber-500'
                              : 'bg-[#1867FF]'
                          }`}
                          style={{ width: `${r.completion}%` }}
                        />
                      </div>
                      <span className="text-right font-bold text-slate-800 tabular-nums">
                        {r.completion}%
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="bg-white border border-slate-200/85 rounded-2xl p-5 shadow-2xs space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-[14.5px] font-extrabold text-slate-900">
                  Attention required
                </h4>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200/80 text-amber-700 text-[11px] font-extrabold">
                  Needs follow-up
                </span>
              </div>
              <div className="divide-y divide-slate-100">
                {attentionRegions.length === 0 ? (
                  <p className="text-[12.5px] font-bold text-emerald-700 py-2">
                    No low-completion regions in this selection.
                  </p>
                ) : (
                  attentionRegions.map((r) => (
                    <div
                      key={r.region}
                      className="py-2.5 flex items-center justify-between gap-3"
                    >
                      <div>
                        <div className="text-[13px] font-bold text-slate-900">{r.region}</div>
                        <div className="text-[11.5px] font-medium text-slate-500">
                          {r.total - r.metaReceived} outlets awaiting Meta access
                        </div>
                      </div>
                      <CompletionPill value={r.completion} />
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: REGIONAL PERFORMANCE */}
      {subTab === 'regional' && (
        <div className="space-y-3">
          <div className="bg-white border border-slate-200/85 rounded-2xl shadow-2xs overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between gap-3">
              <h4 className="text-[14.5px] font-extrabold text-slate-900">Regional performance</h4>
              <span className="text-[11.5px] font-medium text-slate-400">
                Click any region row to drill down into outlet records
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[12.5px]">
                <thead>
                  <tr className="bg-slate-50/90 border-b border-slate-200/80 font-bold text-slate-700">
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
                <tbody className="divide-y divide-slate-100">
                  {filteredRegions.map((r) => (
                    <tr
                      key={r.region}
                      onClick={() => handleSelectRegionRow(r.region)}
                      className="hover:bg-blue-50/40 cursor-pointer transition-colors"
                    >
                      <td className="py-3 px-3.5 text-slate-600">{r.zone}</td>
                      <td className="py-3 px-3.5 text-slate-600">{r.circle}</td>
                      <td className="py-3 px-3.5 font-bold text-[#1867FF]">{r.region}</td>
                      <td className="py-3 px-3 text-right font-semibold text-slate-800 tabular-nums">
                        {r.total}
                      </td>
                      <td className="py-3 px-3 text-right text-slate-700 tabular-nums">{r.details}</td>
                      <td className="py-3 px-3 text-right text-slate-700 tabular-nums">{r.ad}</td>
                      <td className="py-3 px-3 text-right text-slate-700 tabular-nums">
                        {r.metaSent}
                      </td>
                      <td className="py-3 px-3 text-right text-slate-700 tabular-nums">
                        {r.metaReceived}
                      </td>
                      <td className="py-3 px-3.5">
                        <CompletionPill value={r.completion} />
                      </td>
                      <td className="py-3 px-3 text-right text-slate-700 tabular-nums">{r.gmb}</td>
                      <td className="py-3 px-3 text-right text-slate-700 tabular-nums">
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

      {/* SUB-TAB 3: PLATFORM TRACKING */}
      {subTab === 'activity' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ACTIVITY_FIELDS.map((f) => {
              const count = totalsByMetric[f.key];
              const ratio = pct(count, totalOutlets);
              return (
                <div
                  key={f.key}
                  className="bg-white border border-slate-200/85 rounded-2xl p-4 shadow-2xs"
                >
                  <div className="text-[12px] font-bold text-slate-500">{f.label}</div>
                  <div className="text-[26px] font-black text-slate-900 mt-1">{count}</div>
                  <div className="text-[11.5px] font-medium text-slate-400">
                    {ratio}% of {totalOutlets} outlets
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden mt-3">
                    <div
                      className="h-full bg-emerald-500 rounded-full"
                      style={{ width: `${ratio}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-white border border-slate-200/85 rounded-2xl p-5 shadow-2xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h4 className="text-[14.5px] font-extrabold text-slate-900">
                Activity completion by region
              </h4>
              <select
                value={selectedActivityMetric}
                onChange={(e) => setSelectedActivityMetric(e.target.value as MetricKey)}
                aria-label="Select platform tracking metric"
                className="h-9 px-3 rounded-xl border border-slate-200 bg-white text-[12.5px] font-bold text-slate-800 outline-none focus:border-[#1867FF] cursor-pointer"
              >
                {ACTIVITY_FIELDS.map((f) => (
                  <option key={f.key} value={f.key}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2.5">
              {[...filteredRegions]
                .sort(
                  (a, b) =>
                    pct(b[selectedActivityMetric], b.total) -
                    pct(a[selectedActivityMetric], a.total)
                )
                .map((r) => (
                  <ProgressRow
                    key={r.region}
                    label={r.region}
                    count={r[selectedActivityMetric]}
                    total={r.total}
                    tone={
                      selectedActivityMetric === 'metaReceived' ||
                      selectedActivityMetric === 'gmb'
                        ? 'green'
                        : 'blue'
                    }
                  />
                ))}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 4: OUTLET DETAILS */}
      {subTab === 'outlets' && (
        <div className="space-y-3">
          <div className="bg-white border border-slate-200/85 rounded-2xl p-4 shadow-2xs space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-[14.5px] font-extrabold text-slate-900">Outlet-level details</h4>
              <span className="text-[11.5px] font-medium text-slate-500">
                {filteredOutlets.length} matching outlets · {scopedOutlets.length} in selected scope
                {filteredOutlets.length > 250 ? ' · showing first 250; export includes all matches' : ''}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative flex-1 min-w-[220px]">
                <Search
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />
                <input
                  type="text"
                  value={outletSearch}
                  onChange={(e) => setOutletSearch(e.target.value)}
                  placeholder="Search outlet name or ID"
                  className="w-full h-10 pl-8 pr-3 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 placeholder:text-slate-400 outline-none focus:border-[#1867FF]"
                />
              </div>

              <select
                value={outletStatus}
                onChange={(e) =>
                  setOutletStatus(
                    e.target.value as
                      | ''
                      | 'pending'
                      | 'complete'
                      | 'metaPending'
                      | 'gmbPending'
                      | 'virtualPending'
                  )
                }
                aria-label="Filter outlets by onboarding status"
                className="h-10 px-3 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 outline-none focus:border-[#1867FF] cursor-pointer"
              >
                <option value="">All onboarding statuses</option>
                <option value="pending">Any activity pending</option>
                <option value="complete">All activities complete</option>
                <option value="metaPending">Meta access pending</option>
                <option value="gmbPending">GMB pending</option>
                <option value="virtualPending">Virtual number pending</option>
              </select>

              <button
                type="button"
                onClick={() => {
                  setOutletSearch('');
                  setOutletStatus('');
                }}
                className="h-10 px-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-[12.5px] font-bold cursor-pointer"
              >
                Clear search
              </button>
            </div>
          </div>

          <div className="bg-white border border-slate-200/85 rounded-2xl shadow-2xs overflow-hidden">
            <div className="overflow-x-auto max-h-[540px]">
              <table className="w-full text-left border-collapse text-[12.5px] whitespace-nowrap">
                <thead className="sticky top-0 z-10">
                  <tr className="bg-slate-50 border-b border-slate-200/80 font-bold text-slate-700">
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
                <tbody className="divide-y divide-slate-100">
                  {filteredOutlets.slice(0, 250).map((o) => (
                    <tr key={`${o.region}-${o.outletId}`} className="hover:bg-slate-50/80">
                      <td className="py-2.5 px-3.5 font-semibold text-[#1867FF]">{o.outletId}</td>
                      <td className="py-2.5 px-3.5 font-bold text-slate-800">{o.outlet}</td>
                      <td className="py-2.5 px-3.5 text-slate-600">{o.zone}</td>
                      <td className="py-2.5 px-3.5 text-slate-600">{o.circle}</td>
                      <td className="py-2.5 px-3.5 text-slate-700">{o.region}</td>
                      <td className="py-2.5 px-3.5">
                        <StatusMark done={o.details} />
                      </td>
                      <td className="py-2.5 px-3.5">
                        <StatusMark done={o.ad} />
                      </td>
                      <td className="py-2.5 px-3.5">
                        <StatusMark done={o.metaSent} />
                      </td>
                      <td className="py-2.5 px-3.5">
                        <StatusMark done={o.metaReceived} />
                      </td>
                      <td className="py-2.5 px-3.5">
                        <StatusMark done={o.gmb} />
                      </td>
                      <td className="py-2.5 px-3.5">
                        <StatusMark done={o.virtual} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 5: REPORTS & EXPORT */}
      {subTab === 'reports' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white border border-slate-200/85 rounded-2xl p-5 shadow-2xs flex flex-col justify-between gap-4">
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                Regional MIS
              </div>
              <h4 className="text-[16px] font-black text-slate-900 mt-1">Region-wise summary</h4>
              <p className="text-[12.5px] text-slate-500 mt-1">
                Zone, circle, outlet count and all activity totals for {filteredRegions.length}{' '}
                filtered regions.
              </p>
            </div>
            <button
              type="button"
              onClick={handleExportRegionalCsv}
              className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-xl bg-[#1867FF] hover:bg-[#0E57E8] text-white text-[12.5px] font-extrabold cursor-pointer"
            >
              <Download size={14} />
              <span>Download regional CSV</span>
            </button>
          </div>

          <div className="bg-white border border-slate-200/85 rounded-2xl p-5 shadow-2xs flex flex-col justify-between gap-4">
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                Outlet MIS
              </div>
              <h4 className="text-[16px] font-black text-slate-900 mt-1">Outlet-level tracker</h4>
              <p className="text-[12.5px] text-slate-500 mt-1">
                Outlet names and onboarding status fields for {scopedOutlets.length} outlets in the
                selected scope.
              </p>
            </div>
            <button
              type="button"
              onClick={handleExportOutletsCsv}
              className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-xl bg-[#1867FF] hover:bg-[#0E57E8] text-white text-[12.5px] font-extrabold cursor-pointer"
            >
              <Download size={14} />
              <span>Download outlet CSV</span>
            </button>
          </div>

          <div className="bg-white border border-slate-200/85 rounded-2xl p-5 shadow-2xs flex flex-col justify-between gap-4">
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                Management Snapshot
              </div>
              <h4 className="text-[16px] font-black text-slate-900 mt-1">KPI summary</h4>
              <p className="text-[12.5px] text-slate-500 mt-1">
                Current filtered totals and overall completion percentage ({overallCompletion}%).
              </p>
            </div>
            <button
              type="button"
              onClick={handleExportKpiCsv}
              className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-xl bg-[#1867FF] hover:bg-[#0E57E8] text-white text-[12.5px] font-extrabold cursor-pointer"
            >
              <Download size={14} />
              <span>Download KPI CSV</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
