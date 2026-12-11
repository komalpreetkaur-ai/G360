import React, { useState, useMemo } from 'react';
import {
  CheckCircle2,
  Clock,
  Download,
  MessageSquare,
  Star,
  TrendingUp,
} from 'lucide-react';

interface GeoBizReviewsChartsProps {
  granularity: 'Daily' | 'Weekly' | 'Monthly';
  onGranularityChange: (g: 'Daily' | 'Weekly' | 'Monthly') => void;
  metricType: 'Average Rating' | 'Review Count';
  onMetricTypeChange: (m: 'Average Rating' | 'Review Count') => void;
  onExport?: () => void;
}

interface TrendPoint {
  label: string;
  rating: number;
  count: number;
}

const SERIES_BY_GRANULARITY: Record<'Daily' | 'Weekly' | 'Monthly', TrendPoint[]> = {
  Daily: [
    { label: 'May 24', rating: 4.3, count: 112 },
    { label: 'May 28', rating: 4.5, count: 128 },
    { label: 'Jun 01', rating: 4.2, count: 98 },
    { label: 'Jun 05', rating: 4.6, count: 144 },
    { label: 'Jun 09', rating: 4.4, count: 121 },
    { label: 'Jun 13', rating: 4.8, count: 168 },
    { label: 'Jun 17', rating: 4.5, count: 139 },
    { label: 'Jun 21', rating: 4.7, count: 156 },
    { label: 'Jun 25', rating: 4.6, count: 148 },
    { label: 'Jun 28', rating: 4.8, count: 174 },
  ],
  Weekly: [
    { label: 'May W3', rating: 4.2, count: 640 },
    { label: 'May W4', rating: 4.4, count: 720 },
    { label: 'Jun W1', rating: 4.3, count: 695 },
    { label: 'Jun W2', rating: 4.5, count: 810 },
    { label: 'Jun W3', rating: 4.6, count: 865 },
    { label: 'Jun W4', rating: 4.7, count: 912 },
    { label: 'Jul W1', rating: 4.6, count: 890 },
    { label: 'Jul W2', rating: 4.8, count: 964 },
  ],
  Monthly: [
    { label: 'Feb', rating: 4.1, count: 1180 },
    { label: 'Mar', rating: 4.2, count: 1310 },
    { label: 'Apr', rating: 4.4, count: 1490 },
    { label: 'May', rating: 4.5, count: 1640 },
    { label: 'Jun', rating: 4.6, count: 1785 },
    { label: 'Jul', rating: 4.7, count: 1662 },
  ],
};

function buildSmoothCurvePath(coords: { x: number; y: number }[]): string {
  if (coords.length === 0) return '';
  if (coords.length === 1) return `M ${coords[0].x},${coords[0].y}`;
  let d = `M ${coords[0].x},${coords[0].y}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const curr = coords[i];
    const next = coords[i + 1];
    const cx1 = curr.x + (next.x - curr.x) * 0.45;
    const cx2 = next.x - (next.x - curr.x) * 0.45;
    d += ` C ${cx1},${curr.y} ${cx2},${next.y} ${next.x},${next.y}`;
  }
  return d;
}

export function GeoBizReviewsCharts({
  granularity,
  onGranularityChange,
  metricType,
  onMetricTypeChange,
  onExport,
}: GeoBizReviewsChartsProps) {
  const [hoveredStatusId, setHoveredStatusId] = useState<string | null>(null);
  const [activeNodeIdx, setActiveNodeIdx] = useState<number | null>(null);

  const distributionRows = [
    {
      id: 'responded',
      label: 'Responded',
      sublabel: 'Manual + Auto replies',
      value: '2,425',
      pct: 26.7,
      barGradient: 'from-emerald-400 to-teal-500',
      iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-100',
      pillClass: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
      icon: CheckCircle2,
    },
    {
      id: 'unresponded',
      label: 'Unresponded',
      sublabel: 'Awaiting team response',
      value: '6,642',
      pct: 73.3,
      barGradient: 'from-amber-400 to-orange-500',
      iconBg: 'bg-amber-50 text-amber-600 border-amber-100',
      pillClass: 'bg-amber-50 text-amber-700 border-amber-200/80',
      icon: Clock,
    },
    {
      id: 'total',
      label: 'Total Reviews',
      sublabel: 'Across all locations',
      value: '9,067',
      pct: 100,
      barGradient: 'from-blue-500 to-indigo-600',
      iconBg: 'bg-blue-50 text-[#1867FF] border-blue-100',
      pillClass: 'bg-blue-50 text-[#1867FF] border-blue-200/80',
      icon: MessageSquare,
    },
  ];

  const series = SERIES_BY_GRANULARITY[granularity];
  const isRating = metricType === 'Average Rating';

  const chartGeom = useMemo(() => {
    const leftPad = 48;
    const rightPad = 24;
    const width = 620;
    const usableW = width - leftPad - rightPad;
    const topPad = 24;
    const bottomY = 186;
    const usableH = bottomY - topPad;

    const values = series.map((s) => (isRating ? s.rating : s.count));
    const minVal = isRating ? 3.5 : 0;
    const maxVal = isRating
      ? 5.0
      : Math.ceil((Math.max(...values, 100) * 1.15) / 100) * 100;

    const coords = series.map((pt, idx) => {
      const val = isRating ? pt.rating : pt.count;
      const x =
        series.length > 1
          ? leftPad + (idx / (series.length - 1)) * usableW
          : leftPad + usableW / 2;
      const ratio = (val - minVal) / Math.max(0.01, maxVal - minVal);
      const y = bottomY - ratio * usableH;
      return { x, y, val, label: pt.label };
    });

    const linePath = buildSmoothCurvePath(coords);
    const areaPath =
      coords.length > 0
        ? `${linePath} L ${coords[coords.length - 1].x},${bottomY} L ${coords[0].x},${bottomY} Z`
        : '';

    const yTicks = isRating
      ? [5.0, 4.5, 4.0, 3.5]
      : [maxVal, Math.round(maxVal * 0.66), Math.round(maxVal * 0.33), 0];

    const peakVal = Math.max(...values);
    const avgVal = values.reduce((a, b) => a + b, 0) / values.length;

    return {
      coords,
      linePath,
      areaPath,
      yTicks,
      minVal,
      maxVal,
      bottomY,
      usableH,
      topPad,
      peakVal,
      avgVal,
    };
  }, [series, isRating]);

  const highlightedIdx =
    activeNodeIdx !== null && activeNodeIdx < chartGeom.coords.length
      ? activeNodeIdx
      : chartGeom.coords.length - 1;
  const activeCoord = chartGeom.coords[highlightedIdx];

  return (
    <div className="flex flex-col gap-4">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[14.5px] font-black text-slate-800 tracking-tight">
          Graphical Analysis
        </h2>
        <div className="flex items-center gap-1 bg-white border border-slate-200/80 rounded-xl p-1 shadow-2xs">
          {(['Daily', 'Weekly', 'Monthly'] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => {
                onGranularityChange(g);
                setActiveNodeIdx(null);
              }}
              className={`px-3 py-1 rounded-lg text-[11.5px] font-extrabold transition-all cursor-pointer ${
                granularity === g
                  ? 'bg-[#1867FF] text-white shadow-2xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Two Redesigned Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* LEFT CARD: Response Status Distribution (matches Platform & Device Breakdown style) */}
        <div className="lg:col-span-5 bg-white border border-border-default/80 rounded-[24px] p-6 shadow-[0_4px_24px_-6px_rgba(0,0,0,0.03)] flex flex-col justify-between gap-5">
          {/* Header + Hero Rate Card */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-[16px] font-black text-slate-900 tracking-tight">
                Response Status Distribution
              </h3>
              <p className="text-[12px] text-slate-500 font-semibold mt-1">
                How customer reviews are being handled across locations
              </p>
            </div>
            <div className="shrink-0 bg-emerald-50 border border-emerald-200/80 rounded-2xl px-3.5 py-2 text-right">
              <span className="block text-[20px] font-black text-emerald-700 leading-none tracking-tight tabular-nums">
                26.7%
              </span>
              <span className="block text-[9.5px] font-extrabold text-emerald-600/80 uppercase tracking-wider mt-1">
                Response Rate
              </span>
            </div>
          </div>

          {/* Stacked Split Progress Bar */}
          <div className="bg-slate-50/80 border border-slate-200/70 rounded-2xl p-3.5 space-y-2.5">
            <div className="flex items-center justify-between text-[11px] font-bold">
              <span className="inline-flex items-center gap-1.5 text-slate-700">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Responded <strong className="text-slate-900 font-black tabular-nums">26.7%</strong>
                <span className="text-slate-400 font-semibold">(2,425)</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-700">
                <Clock className="w-3.5 h-3.5 text-amber-500" />
                Pending <strong className="text-slate-900 font-black tabular-nums">73.3%</strong>
                <span className="text-slate-400 font-semibold">(6,642)</span>
              </span>
            </div>

            <div className="flex h-3.5 w-full rounded-full overflow-hidden gap-1 bg-white p-0.5 border border-slate-200/80">
              <div
                onMouseEnter={() => setHoveredStatusId('responded')}
                onMouseLeave={() => setHoveredStatusId(null)}
                style={{ width: '26.7%' }}
                className={`h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 transition-all duration-200 cursor-pointer ${
                  hoveredStatusId && hoveredStatusId !== 'responded' && hoveredStatusId !== 'total'
                    ? 'opacity-30'
                    : 'opacity-100'
                }`}
                title="Responded: 2,425 (26.7%)"
              />
              <div
                onMouseEnter={() => setHoveredStatusId('unresponded')}
                onMouseLeave={() => setHoveredStatusId(null)}
                style={{ width: '73.3%' }}
                className={`h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all duration-200 cursor-pointer ${
                  hoveredStatusId &&
                  hoveredStatusId !== 'unresponded' &&
                  hoveredStatusId !== 'total'
                    ? 'opacity-30'
                    : 'opacity-100'
                }`}
                title="Unresponded: 6,642 (73.3%)"
              />
            </div>
          </div>

          {/* Ranked Distribution Rows */}
          <div className="flex flex-col gap-2.5">
            {distributionRows.map((item) => {
              const IconComp = item.icon;
              const isHovered = hoveredStatusId === item.id;
              const isDimmed = hoveredStatusId !== null && !isHovered;

              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setHoveredStatusId(item.id)}
                  onMouseLeave={() => setHoveredStatusId(null)}
                  className={`rounded-2xl border p-3 transition-all duration-200 cursor-pointer ${
                    isHovered
                      ? 'bg-slate-50/95 border-slate-300 shadow-xs -translate-y-0.5'
                      : 'bg-white border-slate-100 hover:border-slate-200'
                  } ${isDimmed ? 'opacity-55' : 'opacity-100'}`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-7 h-7 rounded-xl border flex items-center justify-center shrink-0 ${item.iconBg}`}
                      >
                        <IconComp size={14} strokeWidth={2.3} />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-[12.5px] font-bold text-slate-800 truncate">
                          {item.label}
                        </span>
                        <span className="text-[10.5px] font-semibold text-slate-400 truncate">
                          {item.sublabel}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[13px] font-black text-slate-900 tabular-nums">
                        {item.value}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full border text-[10.5px] font-extrabold tabular-nums ${item.pillClass}`}
                      >
                        {item.pct}%
                      </span>
                    </div>
                  </div>

                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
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

        {/* RIGHT CARD: Review Trends Smooth Area Chart */}
        <div className="lg:col-span-7 bg-white border border-border-default/80 rounded-[24px] p-6 shadow-[0_4px_24px_-6px_rgba(0,0,0,0.03)] flex flex-col justify-between gap-4">
          {/* Card Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2.5">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-[16px] font-black text-slate-900 tracking-tight">
                    Review Trends
                  </h3>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-100 text-[#1867FF] text-[10.5px] font-extrabold">
                    <TrendingUp size={11} />
                    {granularity}
                  </span>
                </div>
                <p className="text-[12px] text-slate-500 font-semibold mt-0.5">
                  {isRating
                    ? 'Star rating trajectory across active locations'
                    : 'Incoming customer review volume over time'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center bg-slate-100/80 p-1 rounded-xl">
                {(['Average Rating', 'Review Count'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => onMetricTypeChange(m)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-all cursor-pointer ${
                      metricType === m
                        ? 'bg-white text-[#1867FF] shadow-2xs'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={onExport}
                className="w-8 h-8 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-500 hover:text-[#1867FF] flex items-center justify-center transition-colors cursor-pointer"
                title="Export Chart Data"
              >
                <Download size={14} />
              </button>
            </div>
          </div>

          {/* Interactive SVG Smooth Area Chart */}
          <div className="w-full h-[230px] relative">
            {/* Floating Hover Readout */}
            {activeCoord && (
              <div className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-slate-50/90 border border-slate-200/70 mb-2 text-[11.5px] font-bold">
                <span className="text-slate-500">
                  Selected Period:{' '}
                  <strong className="text-slate-800 font-extrabold">{activeCoord.label}</strong>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#1867FF] font-black tabular-nums">
                  {isRating ? (
                    <>
                      <Star size={12} className="fill-amber-400 text-amber-400" />
                      {activeCoord.val.toFixed(1)} / 5.0 Avg Rating
                    </>
                  ) : (
                    <>
                      <MessageSquare size={12} />
                      {activeCoord.val.toLocaleString()} Reviews
                    </>
                  )}
                </span>
              </div>
            )}

            <svg viewBox="0 0 620 205" className="w-full h-[185px] overflow-visible">
              <defs>
                <linearGradient id="reviewsTrendAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1867FF" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#1867FF" stopOpacity="0.01" />
                </linearGradient>
              </defs>

              {/* Gridlines & Y Ticks */}
              {chartGeom.yTicks.map((tick) => {
                const ratio =
                  (tick - chartGeom.minVal) /
                  Math.max(0.01, chartGeom.maxVal - chartGeom.minVal);
                const y = chartGeom.bottomY - ratio * chartGeom.usableH;
                return (
                  <g key={tick}>
                    <line
                      x1="46"
                      y1={y}
                      x2="596"
                      y2={y}
                      stroke={tick === chartGeom.minVal ? '#CBD5E1' : '#F1F5F9'}
                      strokeDasharray={tick === chartGeom.minVal ? undefined : '4,4'}
                      strokeWidth="1"
                    />
                    <text
                      x="38"
                      y={y + 3.5}
                      textAnchor="end"
                      className="text-[10px] font-extrabold fill-slate-400 tabular-nums"
                    >
                      {isRating ? tick.toFixed(1) : tick.toLocaleString()}
                    </text>
                  </g>
                );
              })}

              {/* Smooth Area Fill */}
              <path d={chartGeom.areaPath} fill="url(#reviewsTrendAreaGrad)" />

              {/* Smooth Line Curve */}
              <path
                d={chartGeom.linePath}
                fill="none"
                stroke="#1867FF"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Nodes + X Labels */}
              {chartGeom.coords.map((pt, idx) => {
                const isActive = idx === highlightedIdx;
                return (
                  <g
                    key={pt.label}
                    onMouseEnter={() => setActiveNodeIdx(idx)}
                    onClick={() => setActiveNodeIdx(idx)}
                    className="cursor-pointer"
                  >
                    <line
                      x1={pt.x}
                      y1={chartGeom.topPad}
                      x2={pt.x}
                      y2={chartGeom.bottomY}
                      stroke={isActive ? '#93C5FD' : 'transparent'}
                      strokeDasharray="3,3"
                    />
                    {isActive && (
                      <circle cx={pt.x} cy={pt.y} r="9" fill="#1867FF" fillOpacity="0.14" />
                    )}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isActive ? 4.8 : 3.6}
                      fill="#FFFFFF"
                      stroke="#1867FF"
                      strokeWidth={isActive ? 2.6 : 2}
                    />
                    <text
                      x={pt.x}
                      y={202}
                      textAnchor="middle"
                      className={`text-[10px] font-extrabold ${
                        isActive ? 'fill-[#1867FF]' : 'fill-slate-400'
                      }`}
                    >
                      {pt.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Bottom Metric Summary Footer */}
          <div className="grid grid-cols-3 gap-3 pt-3 border-t border-slate-100 text-[11.5px]">
            <div className="rounded-xl bg-slate-50/80 border border-slate-100 px-3 py-2">
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Period Avg
              </span>
              <span className="text-[13px] font-black text-slate-800 tabular-nums">
                {isRating
                  ? `${chartGeom.avgVal.toFixed(2)} ★`
                  : `${Math.round(chartGeom.avgVal).toLocaleString()} / period`}
              </span>
            </div>
            <div className="rounded-xl bg-slate-50/80 border border-slate-100 px-3 py-2">
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Peak High
              </span>
              <span className="text-[13px] font-black text-[#1867FF] tabular-nums">
                {isRating
                  ? `${chartGeom.peakVal.toFixed(1)} ★`
                  : `${chartGeom.peakVal.toLocaleString()} reviews`}
              </span>
            </div>
            <div className="rounded-xl bg-emerald-50/70 border border-emerald-100 px-3 py-2">
              <span className="block text-[10px] font-bold text-emerald-600 uppercase tracking-wider">
                Trend Lift
              </span>
              <span className="text-[13px] font-black text-emerald-700 tabular-nums">
                +6.4% positive
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
