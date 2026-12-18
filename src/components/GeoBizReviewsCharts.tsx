import React, { useState, useMemo } from 'react';
import {
  Download,
  HelpCircle,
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
  const [activeNodeIdx, setActiveNodeIdx] = useState<number | null>(null);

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
        <h2 className="text-[16px] font-normal text-text-primary tracking-tight">
          Graphical Analysis
        </h2>
        <div className="flex items-center gap-1 bg-bg-surface border border-border-default/80 rounded-xl p-1 shadow-2xs">
          {(['Daily', 'Weekly', 'Monthly'] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => {
                onGranularityChange(g);
                setActiveNodeIdx(null);
              }}
              className={`px-3 py-1 rounded-lg text-[12px] font-normal transition-all cursor-pointer ${
                granularity === g
                  ? 'bg-primary text-white shadow-2xs'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Stacked Summary Cards (Left) + Review Trends Chart (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* LEFT COLUMN: Reviews & Ratings overview cards */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          {/* Reviews Summary Card */}
          <div className="bg-bg-surface border border-border-default/80 rounded-xl p-6 shadow-[0_4px_24px_-6px_rgba(0,0,0,0.03)] flex items-center justify-between gap-6">
            <div className="flex flex-col">
              <span className="text-[12px] font-normal text-text-tertiary uppercase tracking-wider">
                Reviews
              </span>
              <span className="text-[25px] font-normal text-primary leading-none mt-1 tabular-nums">
                212,190
              </span>
              <span className="text-[11px] font-normal text-text-tertiary mt-1.5">Total Reviews</span>
            </div>

            <div className="flex-1 flex flex-col gap-3 font-normal text-[12px]">
              {/* Manual Reply */}
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-text-secondary">
                    <span className="font-normal text-text-primary">152,776</span> Manual Reply
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-bg-surface-secondary overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: '72%' }} />
                </div>
              </div>

              {/* Auto Reply */}
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-text-secondary">
                    <span className="font-normal text-text-primary">38,194</span> Auto Reply
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-bg-surface-secondary overflow-hidden">
                  <div className="h-full bg-success rounded-full" style={{ width: '18%' }} />
                </div>
              </div>

              {/* Un-replied */}
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-text-secondary">
                    <span className="font-normal text-text-primary">21,220</span> Un-replied
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-bg-surface-secondary overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: '10%' }} />
                </div>
              </div>
            </div>
          </div>

          {/* Ratings overview Card */}
          <div className="bg-bg-surface border border-border-default/80 rounded-xl p-6 shadow-[0_4px_24px_-6px_rgba(0,0,0,0.03)] flex-1 flex flex-col justify-between gap-4">
            <div className="flex items-center gap-1.5 text-[14px] font-normal text-text-primary">
              <span>Ratings overview</span>
              <HelpCircle size={14} className="text-text-tertiary" />
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-[25px] font-normal text-text-primary leading-none tabular-nums">
                4.08
              </span>
              <span className="text-[12px] font-normal text-text-tertiary">
                based on 212,190 ratings
              </span>
            </div>

            <div className="flex items-center gap-1 text-warning -mt-1.5">
              {[1, 2, 3, 4].map((s) => (
                <Star key={s} size={18} fill="currentColor" />
              ))}
              <Star size={18} fill="currentColor" className="opacity-40" />
            </div>

            <div className="flex flex-col gap-2.5 mt-1 text-[12px] font-normal">
              {[
                { label: 'Excellent', count: '152,776', pct: '72%' },
                { label: 'Very Good', count: '38,194', pct: '18%' },
                { label: 'Average', count: '10,609', pct: '5%' },
                { label: 'Poor', count: '6,365', pct: '3%' },
                { label: 'Terrible', count: '4,246', pct: '2%' },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-3">
                  <span className="w-16 text-text-tertiary">{row.label}</span>
                  <div className="flex-1 h-2 rounded-full bg-bg-surface-secondary overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: row.pct }} />
                  </div>
                  <span className="w-16 text-right text-text-primary font-normal tabular-nums">
                    {row.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT CARD: Review Trends Smooth Area Chart */}
        <div className="lg:col-span-7 bg-bg-surface border border-border-default/80 rounded-xl p-6 shadow-[0_4px_24px_-6px_rgba(0,0,0,0.03)] flex flex-col justify-between gap-4">
          {/* Card Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-default pb-4">
            <div className="flex items-center gap-2.5">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-[16px] font-normal text-text-primary tracking-tight">
                    Review Trends
                  </h3>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary-container border border-primary-container text-primary text-[11px] font-normal">
                    <TrendingUp size={11} />
                    {granularity}
                  </span>
                </div>
                <p className="text-[12px] text-text-secondary font-normal mt-0.5">
                  {isRating
                    ? 'Star rating trajectory across active locations'
                    : 'Incoming customer review volume over time'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center bg-bg-surface-secondary/80 p-1 rounded-xl">
                {(['Average Rating', 'Review Count'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => onMetricTypeChange(m)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-normal transition-all cursor-pointer ${
                      metricType === m
                        ? 'bg-bg-surface text-primary shadow-2xs'
                        : 'text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={onExport}
                className="w-8 h-8 rounded-xl border border-border-default bg-bg-surface hover:bg-bg-surface-secondary text-text-secondary hover:text-primary flex items-center justify-center transition-colors cursor-pointer"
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
              <div className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-bg-page/90 border border-border-default/70 mb-2 text-[12px] font-normal">
                <span className="text-text-secondary">
                  Selected Period:{' '}
                  <strong className="text-text-primary font-normal">{activeCoord.label}</strong>
                </span>
                <span className="inline-flex items-center gap-1.5 text-primary font-normal tabular-nums">
                  {isRating ? (
                    <>
                      <Star size={12} className="fill-amber-400 text-warning" />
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
                      className="text-[10px] font-normal fill-slate-400 tabular-nums"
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
                      className={`text-[10px] font-normal ${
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
          <div className="grid grid-cols-3 gap-3 pt-3 border-t border-border-default text-[12px]">
            <div className="rounded-xl bg-bg-page/80 border border-border-default px-3 py-2">
              <span className="block text-[10px] font-normal text-text-tertiary uppercase tracking-wider">
                Period Avg
              </span>
              <span className="text-[13px] font-normal text-text-primary tabular-nums">
                {isRating
                  ? `${chartGeom.avgVal.toFixed(2)} ★`
                  : `${Math.round(chartGeom.avgVal).toLocaleString()} / period`}
              </span>
            </div>
            <div className="rounded-xl bg-bg-page/80 border border-border-default px-3 py-2">
              <span className="block text-[10px] font-normal text-text-tertiary uppercase tracking-wider">
                Peak High
              </span>
              <span className="text-[13px] font-normal text-primary tabular-nums">
                {isRating
                  ? `${chartGeom.peakVal.toFixed(1)} ★`
                  : `${chartGeom.peakVal.toLocaleString()} reviews`}
              </span>
            </div>
            <div className="rounded-xl bg-success-container/70 border border-success-container px-3 py-2">
              <span className="block text-[10px] font-normal text-success-dark uppercase tracking-wider">
                Trend Lift
              </span>
              <span className="text-[13px] font-normal text-on-success-container tabular-nums">
                +6.4% positive
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
