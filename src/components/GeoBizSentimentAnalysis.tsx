import React, { useState, useMemo } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Cloud,
  Frown,
  Meh,
  Smile,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

interface SentimentStore {
  id: string;
  business: string;
  storeCode: string;
  reviews: number;
  ratings: number;
  zone: string;
  region: string;
  city: string;
}

interface GeoBizSentimentAnalysisProps {
  stores: SentimentStore[];
  searchQuery?: string;
}

interface AspectMetric {
  id: string;
  label: string;
  mentions: number;
  positivePct: number;
  neutralPct: number;
  negativePct: number;
  trend: string;
  positiveTrend: boolean;
}

interface WordCloudToken {
  id: string;
  word: string;
  count: number;
  tone: 'Positive' | 'Neutral' | 'Negative';
  aspectId: string;
  aspectLabel: string;
  sizeClass: string;
  rotate?: string;
}

const ASPECT_METRICS: AspectMetric[] = [
  {
    id: 'staff',
    label: 'Staff Behavior & Hospitality',
    mentions: 2840,
    positivePct: 89,
    neutralPct: 7,
    negativePct: 4,
    trend: '+6.1%',
    positiveTrend: true,
  },
  {
    id: 'service',
    label: 'Service Quality & Workshop',
    mentions: 2310,
    positivePct: 81,
    neutralPct: 11,
    negativePct: 8,
    trend: '+3.4%',
    positiveTrend: true,
  },
  {
    id: 'delivery',
    label: 'Vehicle Delivery & Handover',
    mentions: 1620,
    positivePct: 84,
    neutralPct: 10,
    negativePct: 6,
    trend: '+5.0%',
    positiveTrend: true,
  },
  {
    id: 'pricing',
    label: 'Finance & Billing Clarity',
    mentions: 1215,
    positivePct: 71,
    neutralPct: 17,
    negativePct: 12,
    trend: '+1.2%',
    positiveTrend: true,
  },
  {
    id: 'wait',
    label: 'Waiting Time & Turnaround',
    mentions: 1082,
    positivePct: 54,
    neutralPct: 22,
    negativePct: 24,
    trend: '-2.8%',
    positiveTrend: false,
  },
];

const WORD_CLOUD_TOKENS: WordCloudToken[] = [
  { id: 'wc-1', word: 'Friendly Staff', count: 1482, tone: 'Positive', aspectId: 'staff', aspectLabel: 'Staff Behavior & Hospitality', sizeClass: 'text-[20px] font-normal' },
  { id: 'wc-2', word: 'Smooth Delivery', count: 1120, tone: 'Positive', aspectId: 'delivery', aspectLabel: 'Vehicle Delivery & Handover', sizeClass: 'text-[20px] font-normal' },
  { id: 'wc-3', word: 'Great Experience', count: 1240, tone: 'Positive', aspectId: 'staff', aspectLabel: 'Staff Behavior & Hospitality', sizeClass: 'text-[20px] font-normal' },
  { id: 'wc-4', word: 'Waiting Time', count: 598, tone: 'Negative', aspectId: 'wait', aspectLabel: 'Waiting Time & Turnaround', sizeClass: 'text-[20px] font-normal' },
  { id: 'wc-5', word: 'Clean Workshop', count: 945, tone: 'Positive', aspectId: 'service', aspectLabel: 'Service Quality & Workshop', sizeClass: 'text-[16px] font-normal' },
  { id: 'wc-6', word: 'Test Ride', count: 525, tone: 'Neutral', aspectId: 'delivery', aspectLabel: 'Vehicle Delivery & Handover', sizeClass: 'text-[20px] font-normal' },
  { id: 'wc-7', word: 'Helpful Team', count: 980, tone: 'Positive', aspectId: 'staff', aspectLabel: 'Staff Behavior & Hospitality', sizeClass: 'text-[16px] font-normal' },
  { id: 'wc-8', word: 'Weekend Rush', count: 412, tone: 'Neutral', aspectId: 'wait', aspectLabel: 'Waiting Time & Turnaround', sizeClass: 'text-[16px] font-normal' },
  { id: 'wc-9', word: 'Fast Service', count: 860, tone: 'Positive', aspectId: 'service', aspectLabel: 'Service Quality & Workshop', sizeClass: 'text-[16px] font-normal' },
  { id: 'wc-10', word: 'Callback Delay', count: 314, tone: 'Negative', aspectId: 'wait', aspectLabel: 'Waiting Time & Turnaround', sizeClass: 'text-[16px] font-normal' },
  { id: 'wc-11', word: 'Finance Support', count: 718, tone: 'Positive', aspectId: 'pricing', aspectLabel: 'Finance & Billing Clarity', sizeClass: 'text-[14px] font-normal' },
  { id: 'wc-12', word: 'Billing Queue', count: 290, tone: 'Neutral', aspectId: 'pricing', aspectLabel: 'Finance & Billing Clarity', sizeClass: 'text-[16px] font-normal' },
  { id: 'wc-13', word: 'Spare Parts Delay', count: 245, tone: 'Negative', aspectId: 'service', aspectLabel: 'Service Quality & Workshop', sizeClass: 'text-[14px] font-normal' },
  { id: 'wc-14', word: 'Transparent Pricing', count: 640, tone: 'Positive', aspectId: 'pricing', aspectLabel: 'Finance & Billing Clarity', sizeClass: 'text-[14px] font-normal' },
  { id: 'wc-15', word: 'Service Schedule', count: 365, tone: 'Neutral', aspectId: 'service', aspectLabel: 'Service Quality & Workshop', sizeClass: 'text-[14px] font-normal' },
];

const TREND_POINTS = [
  { date: 'May 24', pos: 71, neu: 17, neg: 12 },
  { date: 'May 30', pos: 73, neu: 16, neg: 11 },
  { date: 'Jun 04', pos: 74, neu: 15, neg: 11 },
  { date: 'Jun 08', pos: 72, neu: 17, neg: 11 },
  { date: 'Jun 13', pos: 76, neu: 14, neg: 10 },
  { date: 'Jun 18', pos: 77, neu: 13, neg: 10 },
  { date: 'Jun 23', pos: 78, neu: 13, neg: 9 },
  { date: 'Jun 28', pos: 79, neu: 12, neg: 9 },
];

export function GeoBizSentimentAnalysis({
  stores,
}: GeoBizSentimentAnalysisProps) {
  const [sentimentFilter, setSentimentFilter] = useState<'ALL' | 'Positive' | 'Neutral' | 'Negative'>('ALL');
  const [selectedAspect, setSelectedAspect] = useState<string>('ALL');
  const [hoveredTrendIdx, setHoveredTrendIdx] = useState<number>(TREND_POINTS.length - 1);
  const [activeWordId, setActiveWordId] = useState<string>('wc-1');

  const summary = useMemo(() => {
    const storeFactor = Math.max(1, stores.length);
    const ratio = storeFactor / 10;
    const total = Math.round(9067 * ratio);
    const avgRating =
      stores.length > 0
        ? stores.reduce((acc, s) => acc + (s.ratings > 0 ? s.ratings : 4.5), 0) / stores.length
        : 4.5;
    const positivePct = Math.min(86, Math.max(62, Math.round(avgRating * 16.8)));
    const negativePct = Math.max(5, Math.min(18, Math.round((5 - avgRating) * 14)));
    const neutralPct = Math.max(5, 100 - positivePct - negativePct);

    const positiveCount = Math.round((total * positivePct) / 100);
    const neutralCount = Math.round((total * neutralPct) / 100);
    const negativeCount = Math.max(0, total - positiveCount - neutralCount);
    const score = Math.min(96, Math.max(58, positivePct + 3));

    return {
      total,
      score,
      positivePct,
      neutralPct,
      negativePct,
      positiveCount,
      neutralCount,
      negativeCount,
    };
  }, [stores]);

  const filteredWordCloud = useMemo(() => {
    return WORD_CLOUD_TOKENS.filter((token) => {
      if (sentimentFilter !== 'ALL' && token.tone !== sentimentFilter) return false;
      if (selectedAspect !== 'ALL' && token.aspectId !== selectedAspect) return false;
      return true;
    });
  }, [sentimentFilter, selectedAspect]);

  const activeWord =
    filteredWordCloud.find((w) => w.id === activeWordId) ?? filteredWordCloud[0] ?? null;

  const toPolylinePoints = (values: number[]) =>
    values
      .map((v, idx) => {
        const x = 60 + idx * 116;
        const y = 178 - (v / 100) * 148;
        return `${x},${y}`;
      })
      .join(' ');

  const hoveredPoint = TREND_POINTS[hoveredTrendIdx] ?? TREND_POINTS[TREND_POINTS.length - 1];

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      {/* 1. Sentiment Overview KPI Cards */}
      <div className="bg-bg-surface border border-border-default/80 rounded-xl p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-primary-container text-primary border border-primary-container flex items-center justify-center">
              <Sparkles size={16} />
            </div>
            <div>
              <h2 className="text-[16px] font-normal text-text-primary tracking-tight">
                AI Sentiment Analysis Overview
              </h2>
              <p className="text-[12px] font-normal text-text-secondary">
                NLP polarity scoring across {summary.total.toLocaleString()} customer reviews ({stores.length} active locations)
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-success-container border border-success/80 text-on-success-container text-[12px] font-normal">
            <TrendingUp size={13} />
            +4.2% Positive Lift vs Last Period
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Net Sentiment Score */}
          <div className="p-4.5 rounded-xl border border-primary-container bg-primary-container/35 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-normal text-text-secondary">Net Sentiment Score</span>
              <span className="px-2 py-0.5 rounded-full bg-primary-container/80 text-primary text-[11px] font-normal">
                Healthy
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-[25px] font-normal text-primary tabular-nums">
                {summary.score}
              </span>
              <span className="text-[12px] font-normal text-text-tertiary">/ 100</span>
            </div>
          </div>

          {/* Positive */}
          <button
            type="button"
            onClick={() =>
              setSentimentFilter((prev) => (prev === 'Positive' ? 'ALL' : 'Positive'))
            }
            className={`p-4.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col gap-1.5 ${
              sentimentFilter === 'Positive'
                ? 'border-success/40 bg-success-container/70 ring-2 ring-emerald-500/15'
                : 'border-border-default bg-bg-page/60 hover:border-success/25'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-normal text-text-secondary flex items-center gap-1.5">
                <Smile size={14} className="text-success-dark" />
                Positive
              </span>
              <span className="px-2 py-0.5 rounded-full bg-success-container text-on-success-container text-[11px] font-normal tabular-nums">
                {summary.positivePct}%
              </span>
            </div>
            <span className="text-[25px] font-normal text-success-dark tabular-nums mt-1">
              {summary.positiveCount.toLocaleString()}
            </span>
          </button>

          {/* Neutral */}
          <button
            type="button"
            onClick={() =>
              setSentimentFilter((prev) => (prev === 'Neutral' ? 'ALL' : 'Neutral'))
            }
            className={`p-4.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col gap-1.5 ${
              sentimentFilter === 'Neutral'
                ? 'border-warning/40 bg-warning-container/70 ring-2 ring-amber-500/15'
                : 'border-border-default bg-bg-page/60 hover:border-warning/30'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-normal text-text-secondary flex items-center gap-1.5">
                <Meh size={14} className="text-warning" />
                Neutral
              </span>
              <span className="px-2 py-0.5 rounded-full bg-warning-container text-on-warning-container text-[11px] font-normal tabular-nums">
                {summary.neutralPct}%
              </span>
            </div>
            <span className="text-[25px] font-normal text-warning tabular-nums mt-1">
              {summary.neutralCount.toLocaleString()}
            </span>
          </button>

          {/* Negative */}
          <button
            type="button"
            onClick={() =>
              setSentimentFilter((prev) => (prev === 'Negative' ? 'ALL' : 'Negative'))
            }
            className={`p-4.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col gap-1.5 ${
              sentimentFilter === 'Negative'
                ? 'border-rose-300 bg-error-container/70 ring-2 ring-rose-500/15'
                : 'border-border-default bg-bg-page/60 hover:border-error/30'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-normal text-text-secondary flex items-center gap-1.5">
                <Frown size={14} className="text-error" />
                Negative
              </span>
              <span className="px-2 py-0.5 rounded-full bg-error-container text-on-error-container text-[11px] font-normal tabular-nums">
                {summary.negativePct}%
              </span>
            </div>
            <span className="text-[25px] font-normal text-error tabular-nums mt-1">
              {summary.negativeCount.toLocaleString()}
            </span>
          </button>
        </div>
      </div>

      {/* 2. Sentiment Trend Over Time */}
      <div className="bg-bg-surface border border-border-default/80 rounded-xl p-6 shadow-xs flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-[16px] font-normal text-text-primary tracking-tight">
              Sentiment Trend Over Time
            </h3>
            <p className="text-[12px] font-normal text-text-secondary">
              Daily polarity share across customer reviews
            </p>
          </div>
          <div className="flex items-center gap-3 px-3 py-1.5 rounded-xl bg-bg-page border border-border-default/80 text-[12px] font-normal">
            <span className="text-text-secondary">{hoveredPoint.date}:</span>
            <span className="text-success-dark font-normal">Pos {hoveredPoint.pos}%</span>
            <span className="text-on-warning-container font-normal">Neu {hoveredPoint.neu}%</span>
            <span className="text-error font-normal">Neg {hoveredPoint.neg}%</span>
          </div>
        </div>

        <div className="w-full h-60 mt-1">
          <svg viewBox="0 0 920 210" className="w-full h-full overflow-visible">
            {[25, 65, 105, 145].map((y) => (
              <line
                key={y}
                x1="44"
                y1={y}
                x2="900"
                y2={y}
                stroke="#f1f5f9"
                strokeDasharray="3,3"
              />
            ))}
            <line x1="44" y1="180" x2="900" y2="180" stroke="#cbd5e1" strokeWidth="1" />

            {[
              { label: '100%', y: 30 },
              { label: '75%', y: 68 },
              { label: '50%', y: 106 },
              { label: '25%', y: 144 },
              { label: '0%', y: 182 },
            ].map((tick) => (
              <text
                key={tick.label}
                x="36"
                y={tick.y}
                textAnchor="end"
                className="text-[10px] font-normal fill-slate-400"
              >
                {tick.label}
              </text>
            ))}

            <polyline
              fill="none"
              stroke="#10B981"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={toPolylinePoints(TREND_POINTS.map((p) => p.pos))}
            />
            <polyline
              fill="none"
              stroke="#F59E0B"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={toPolylinePoints(TREND_POINTS.map((p) => p.neu))}
            />
            <polyline
              fill="none"
              stroke="#F43F5E"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={toPolylinePoints(TREND_POINTS.map((p) => p.neg))}
            />

            {TREND_POINTS.map((pt, idx) => {
              const x = 60 + idx * 116;
              const yPos = 178 - (pt.pos / 100) * 148;
              const yNeu = 178 - (pt.neu / 100) * 148;
              const yNeg = 178 - (pt.neg / 100) * 148;
              return (
                <g
                  key={pt.date}
                  onMouseEnter={() => setHoveredTrendIdx(idx)}
                  onClick={() => setHoveredTrendIdx(idx)}
                  className="cursor-pointer"
                >
                  <line
                    x1={x}
                    y1="25"
                    x2={x}
                    y2="180"
                    stroke={hoveredTrendIdx === idx ? '#CBD5E1' : 'transparent'}
                    strokeDasharray="3,3"
                  />
                  <circle cx={x} cy={yPos} r="4" fill="#fff" stroke="#10B981" strokeWidth="2.2" />
                  <circle cx={x} cy={yNeu} r="3.5" fill="#fff" stroke="#F59E0B" strokeWidth="2" />
                  <circle cx={x} cy={yNeg} r="3.5" fill="#fff" stroke="#F43F5E" strokeWidth="2" />
                  <text
                    x={x}
                    y="200"
                    textAnchor="middle"
                    className={`text-[10px] font-normal ${
                      hoveredTrendIdx === idx ? 'fill-[#1867FF]' : 'fill-slate-400'
                    }`}
                  >
                    {pt.date}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-[12px] font-normal text-text-secondary">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-success" />
            Positive
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-warning" />
            Neutral
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-error" />
            Negative
          </span>
        </div>
      </div>

      {/* 3. Aspect Breakdown + Word Cloud */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Aspect Sentiment Breakdown */}
        <div className="lg:col-span-6 bg-bg-surface border border-border-default/80 rounded-xl p-6 shadow-xs flex flex-col justify-between gap-4">
          <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-border-default">
            <div>
              <h3 className="text-[16px] font-normal text-text-primary tracking-tight">
                Topic Sentiment Breakdown
              </h3>
              <p className="text-[12px] font-normal text-text-secondary mt-0.5">
                Select a topic to focus the word cloud
              </p>
            </div>

            <div className="flex items-center gap-3">
              {selectedAspect !== 'ALL' ? (
                <button
                  type="button"
                  onClick={() => setSelectedAspect('ALL')}
                  className="px-2.5 py-1 rounded-lg bg-primary-container text-primary text-[11px] font-normal hover:bg-primary-container/70 transition-colors cursor-pointer"
                >
                  Clear filter
                </button>
              ) : (
                <div className="flex items-center gap-2.5 text-[11px] font-normal text-text-secondary">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-success" />
                    Pos
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-warning" />
                    Neu
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-error" />
                    Neg
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col divide-y divide-border-default flex-1 justify-between">
            {ASPECT_METRICS.map((aspect) => {
              const isSelected = selectedAspect === aspect.id;
              return (
                <button
                  key={aspect.id}
                  type="button"
                  onClick={() =>
                    setSelectedAspect((prev) => (prev === aspect.id ? 'ALL' : aspect.id))
                  }
                  className={`py-3.5 px-3 -mx-3 rounded-xl text-left transition-all cursor-pointer group ${
                    isSelected
                      ? 'bg-primary-container/70 ring-1 ring-blue-200'
                      : 'hover:bg-bg-surface-secondary/80'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`text-[13px] font-normal truncate ${
                          isSelected ? 'text-primary' : 'text-text-primary'
                        }`}
                      >
                        {aspect.label}
                      </span>
                      <span className="text-[11px] font-normal text-text-tertiary shrink-0 tabular-nums">
                        ({aspect.mentions.toLocaleString()})
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[13px] font-normal text-text-primary tabular-nums">
                        {aspect.positivePct}% Pos
                      </span>
                      <span
                        className={`inline-flex items-center gap-0.5 text-[11px] font-normal tabular-nums ${
                          aspect.positiveTrend ? 'text-success-dark' : 'text-error'
                        }`}
                      >
                        {aspect.positiveTrend ? (
                          <ArrowUpRight size={12} />
                        ) : (
                          <ArrowDownRight size={12} />
                        )}
                        {aspect.trend}
                      </span>
                    </div>
                  </div>

                  {/* Clean Slim Proportional Bar */}
                  <div className="w-full h-2 rounded-full bg-bg-surface-secondary overflow-hidden flex gap-0.5">
                    <div
                      className="h-full bg-success rounded-l-full"
                      style={{ width: `${aspect.positivePct}%` }}
                      title={`Positive: ${aspect.positivePct}%`}
                    />
                    <div
                      className="h-full bg-warning"
                      style={{ width: `${aspect.neutralPct}%` }}
                      title={`Neutral: ${aspect.neutralPct}%`}
                    />
                    <div
                      className="h-full bg-error rounded-r-full"
                      style={{ width: `${aspect.negativePct}%` }}
                      title={`Negative: ${aspect.negativePct}%`}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Calm, Airy Review Word Cloud */}
        <div className="lg:col-span-6 bg-bg-surface border border-border-default/80 rounded-xl p-6 shadow-xs flex flex-col gap-4">
          <div className="flex flex-col gap-3 pb-3 border-b border-border-default">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-primary-container text-primary border border-primary-container flex items-center justify-center shrink-0">
                <Cloud size={16} />
              </div>
              <div>
                <h3 className="text-[16px] font-normal text-text-primary tracking-tight">
                  Review Word Cloud
                </h3>
                <p className="text-[12px] font-normal text-text-secondary">
                  Top phrases sized by mention volume
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-1 bg-bg-surface-secondary/80 p-1 rounded-xl w-fit">
              {(['ALL', 'Positive', 'Neutral', 'Negative'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSentimentFilter(tab)}
                  className={`px-3 py-1 rounded-lg text-[11px] font-normal transition-all cursor-pointer border ${
                    sentimentFilter === tab
                      ? 'bg-bg-surface text-primary border-primary shadow-2xs'
                      : 'border-transparent text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {tab === 'ALL' ? 'All' : tab}
                </button>
              ))}
            </div>
          </div>

          {/* Fixed-size Word Cloud Canvas consistent across all tabs */}
          <div className="h-[310px] overflow-y-auto custom-scrollbar rounded-xl bg-bg-page border border-border-default/70 p-4 flex flex-wrap items-center justify-center content-center gap-x-3.5 gap-y-2 select-none">
            {filteredWordCloud.length > 0 ? (
              filteredWordCloud.map((item) => {
                const isSelected = activeWord?.id === item.id;
                const toneColor =
                  item.tone === 'Positive'
                    ? 'text-success-dark'
                    : item.tone === 'Neutral'
                      ? 'text-warning'
                      : 'text-error';

                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActiveWordId(item.id)}
                    onClick={() => setActiveWordId(item.id)}
                    className={`px-3 py-1 rounded-full transition-all duration-150 cursor-pointer leading-snug ${
                      item.sizeClass
                    } ${toneColor} ${
                      isSelected
                        ? 'bg-bg-surface shadow-sm border border-border-default scale-105'
                        : 'hover:bg-bg-surface/80 hover:scale-105'
                    }`}
                  >
                    {item.word}
                  </button>
                );
              })
            ) : (
              <span className="text-[13px] font-normal text-text-tertiary">
                No keywords match the active filters.
              </span>
            )}
          </div>

          {/* Clean Phrase Insight Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-bg-page border border-border-default/70 text-[12px]">
            {activeWord ? (
              <>
                <div className="flex items-center gap-2">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      activeWord.tone === 'Positive'
                        ? 'bg-success'
                        : activeWord.tone === 'Neutral'
                          ? 'bg-warning'
                          : 'bg-error'
                    }`}
                  />
                  <span className="font-normal text-text-primary">{activeWord.word}</span>
                  <span className="text-text-tertiary">•</span>
                  <span className="font-normal text-text-secondary">{activeWord.aspectLabel}</span>
                </div>
                <span className="font-normal text-primary tabular-nums">
                  {activeWord.count.toLocaleString()} mentions
                </span>
              </>
            ) : (
              <span className="text-text-tertiary font-normal">
                Select a phrase above to view details
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
