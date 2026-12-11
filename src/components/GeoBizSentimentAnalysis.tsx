import React, { useState, useMemo } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Frown,
  Meh,
  MessageSquareQuote,
  Smile,
  Sparkles,
  Star,
  Tag,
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

interface SentimentMention {
  id: string;
  author: string;
  location: string;
  stars: number;
  sentiment: 'Positive' | 'Neutral' | 'Negative';
  aspectId: string;
  aspectLabel: string;
  date: string;
  excerpt: string;
  keywords: string[];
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

const SENTIMENT_MENTIONS: SentimentMention[] = [
  {
    id: 'sm-1',
    author: 'Joy Salam',
    location: 'Triumph Imphal',
    stars: 5,
    sentiment: 'Positive',
    aspectId: 'staff',
    aspectLabel: 'Staff Behavior & Hospitality',
    date: '01 Jul 2026',
    excerpt:
      'Well trained and friendly staffs. Every feature and service schedule was explained patiently before delivery.',
    keywords: ['friendly staff', 'well trained'],
  },
  {
    id: 'sm-2',
    author: 'Raphael Heigrujam',
    location: 'Triumph Imphal',
    stars: 5,
    sentiment: 'Positive',
    aspectId: 'pricing',
    aspectLabel: 'Finance & Billing Clarity',
    date: '05 Jun 2026',
    excerpt:
      'Well maintained, clean showroom and transparent explanation of all finance options and on-road pricing.',
    keywords: ['transparent pricing', 'clean showroom'],
  },
  {
    id: 'sm-3',
    author: 'Nanao Singh',
    location: 'JSB Bajaj, Gurugram',
    stars: 5,
    sentiment: 'Positive',
    aspectId: 'service',
    aspectLabel: 'Service Quality & Workshop',
    date: '04 Jun 2026',
    excerpt:
      'Amazing workshop service and great technical team. Routine inspection was completed ahead of schedule.',
    keywords: ['great service', 'skilled mechanics'],
  },
  {
    id: 'sm-4',
    author: 'Ramesh Verma',
    location: 'Malpani Bajaj, Sangamner',
    stars: 3,
    sentiment: 'Neutral',
    aspectId: 'wait',
    aspectLabel: 'Waiting Time & Turnaround',
    date: '29 May 2026',
    excerpt:
      'Service quality is good overall, though weekend billing took around 35 minutes longer than promised.',
    keywords: ['waiting time', 'weekend rush'],
  },
  {
    id: 'sm-5',
    author: 'Pooja Devi',
    location: 'Sai Service Bajaj, Pune',
    stars: 4,
    sentiment: 'Positive',
    aspectId: 'delivery',
    aspectLabel: 'Vehicle Delivery & Handover',
    date: '26 May 2026',
    excerpt:
      'Smooth documentation and hassle-free vehicle handover experience with zero last-minute surprises.',
    keywords: ['smooth delivery', 'hassle-free'],
  },
  {
    id: 'sm-6',
    author: 'Arjun Kulkarni',
    location: 'Siddhi Bajaj, Satana',
    stars: 2,
    sentiment: 'Negative',
    aspectId: 'wait',
    aspectLabel: 'Waiting Time & Turnaround',
    date: '21 May 2026',
    excerpt:
      'Requested an update call on spare parts arrival twice and had to wait two days for confirmation.',
    keywords: ['spare parts', 'callback delay'],
  },
];

const KEYWORD_CLUSTERS = [
  { label: 'Friendly Staff', count: 1482, tone: 'Positive' as const },
  { label: 'Smooth Delivery', count: 1120, tone: 'Positive' as const },
  { label: 'Clean Workshop', count: 945, tone: 'Positive' as const },
  { label: 'Finance Support', count: 718, tone: 'Positive' as const },
  { label: 'Weekend Rush', count: 412, tone: 'Neutral' as const },
  { label: 'Documentation Time', count: 336, tone: 'Neutral' as const },
  { label: 'Waiting Time', count: 298, tone: 'Negative' as const },
  { label: 'Callback Delay', count: 184, tone: 'Negative' as const },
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
  searchQuery = '',
}: GeoBizSentimentAnalysisProps) {
  const [sentimentFilter, setSentimentFilter] = useState<'ALL' | 'Positive' | 'Neutral' | 'Negative'>('ALL');
  const [selectedAspect, setSelectedAspect] = useState<string>('ALL');
  const [hoveredTrendIdx, setHoveredTrendIdx] = useState<number>(TREND_POINTS.length - 1);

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

  const filteredMentions = useMemo(() => {
    return SENTIMENT_MENTIONS.filter((m) => {
      if (sentimentFilter !== 'ALL' && m.sentiment !== sentimentFilter) return false;
      if (selectedAspect !== 'ALL' && m.aspectId !== selectedAspect) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        return (
          m.location.toLowerCase().includes(q) ||
          m.excerpt.toLowerCase().includes(q) ||
          m.aspectLabel.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [sentimentFilter, selectedAspect, searchQuery]);

  const circumference = 2 * Math.PI * 66;
  const posLen = (summary.positivePct / 100) * circumference;
  const neuLen = (summary.neutralPct / 100) * circumference;
  const negLen = (summary.negativePct / 100) * circumference;

  const toPolylinePoints = (values: number[]) =>
    values
      .map((v, idx) => {
        const x = 44 + idx * 74;
        const y = 178 - (v / 100) * 148;
        return `${x},${y}`;
      })
      .join(' ');

  const hoveredPoint = TREND_POINTS[hoveredTrendIdx] ?? TREND_POINTS[TREND_POINTS.length - 1];

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      {/* 1. Sentiment Overview KPI Cards */}
      <div className="bg-white border border-border-default/80 rounded-[24px] p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#1867FF] border border-blue-100 flex items-center justify-center">
              <Sparkles size={16} />
            </div>
            <div>
              <h2 className="text-[14.5px] font-black text-slate-800 tracking-tight">
                AI Sentiment Analysis Overview
              </h2>
              <p className="text-[11.5px] font-medium text-slate-500">
                NLP polarity scoring across {summary.total.toLocaleString()} customer reviews ({stores.length} active locations)
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-[11.5px] font-extrabold">
            <TrendingUp size={13} />
            +4.2% Positive Lift vs Last Period
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Net Sentiment Score */}
          <div className="p-4.5 rounded-2xl border border-blue-100 bg-blue-50/35 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-bold text-slate-500">Net Sentiment Score</span>
              <span className="px-2 py-0.5 rounded-full bg-blue-100/80 text-[#1867FF] text-[10.5px] font-black">
                Healthy
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-[26px] font-black text-[#1867FF] tabular-nums">
                {summary.score}
              </span>
              <span className="text-[12px] font-extrabold text-slate-400">/ 100</span>
            </div>
          </div>

          {/* Positive */}
          <button
            type="button"
            onClick={() =>
              setSentimentFilter((prev) => (prev === 'Positive' ? 'ALL' : 'Positive'))
            }
            className={`p-4.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col gap-1.5 ${
              sentimentFilter === 'Positive'
                ? 'border-emerald-300 bg-emerald-50/70 ring-2 ring-emerald-500/15'
                : 'border-slate-100 bg-slate-50/60 hover:border-emerald-200'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-bold text-slate-500 flex items-center gap-1.5">
                <Smile size={14} className="text-emerald-600" />
                Positive
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10.5px] font-black tabular-nums">
                {summary.positivePct}%
              </span>
            </div>
            <span className="text-[26px] font-black text-emerald-600 tabular-nums mt-1">
              {summary.positiveCount.toLocaleString()}
            </span>
          </button>

          {/* Neutral */}
          <button
            type="button"
            onClick={() =>
              setSentimentFilter((prev) => (prev === 'Neutral' ? 'ALL' : 'Neutral'))
            }
            className={`p-4.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col gap-1.5 ${
              sentimentFilter === 'Neutral'
                ? 'border-amber-300 bg-amber-50/70 ring-2 ring-amber-500/15'
                : 'border-slate-100 bg-slate-50/60 hover:border-amber-200'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-bold text-slate-500 flex items-center gap-1.5">
                <Meh size={14} className="text-amber-500" />
                Neutral
              </span>
              <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 text-[10.5px] font-black tabular-nums">
                {summary.neutralPct}%
              </span>
            </div>
            <span className="text-[26px] font-black text-amber-500 tabular-nums mt-1">
              {summary.neutralCount.toLocaleString()}
            </span>
          </button>

          {/* Negative */}
          <button
            type="button"
            onClick={() =>
              setSentimentFilter((prev) => (prev === 'Negative' ? 'ALL' : 'Negative'))
            }
            className={`p-4.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col gap-1.5 ${
              sentimentFilter === 'Negative'
                ? 'border-rose-300 bg-rose-50/70 ring-2 ring-rose-500/15'
                : 'border-slate-100 bg-slate-50/60 hover:border-rose-200'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-bold text-slate-500 flex items-center gap-1.5">
                <Frown size={14} className="text-rose-500" />
                Negative
              </span>
              <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10.5px] font-black tabular-nums">
                {summary.negativePct}%
              </span>
            </div>
            <span className="text-[26px] font-black text-rose-500 tabular-nums mt-1">
              {summary.negativeCount.toLocaleString()}
            </span>
          </button>
        </div>
      </div>

      {/* 2. Sentiment Distribution Donut & Timeline Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sentiment Distribution */}
        <div className="lg:col-span-4 bg-white border border-border-default/80 rounded-[24px] p-6 shadow-xs flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[13.5px] font-black text-slate-800 tracking-tight">
              Sentiment Distribution
            </h3>
            <span className="text-[11px] font-bold text-slate-400">Share of Voice</span>
          </div>

          <div className="flex flex-col items-center justify-center py-3 relative">
            <svg width="176" height="176" className="transform -rotate-90">
              <circle
                cx="88"
                cy="88"
                r="66"
                fill="transparent"
                stroke="#F1F5F9"
                strokeWidth="20"
              />
              {/* Positive segment */}
              <circle
                cx="88"
                cy="88"
                r="66"
                fill="transparent"
                stroke="#10B981"
                strokeWidth="20"
                strokeDasharray={`${posLen} ${circumference}`}
                strokeDashoffset={0}
              />
              {/* Neutral segment */}
              <circle
                cx="88"
                cy="88"
                r="66"
                fill="transparent"
                stroke="#F59E0B"
                strokeWidth="20"
                strokeDasharray={`${neuLen} ${circumference}`}
                strokeDashoffset={-posLen}
              />
              {/* Negative segment */}
              <circle
                cx="88"
                cy="88"
                r="66"
                fill="transparent"
                stroke="#F43F5E"
                strokeWidth="20"
                strokeDasharray={`${negLen} ${circumference}`}
                strokeDashoffset={-(posLen + neuLen)}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-[22px] font-black text-slate-900 tabular-nums">
                {summary.positivePct}%
              </span>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-600">
                Positive
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-slate-100 pt-4 text-[12px] font-bold">
            {[
              {
                label: 'Positive (4–5★)',
                count: summary.positiveCount,
                pct: summary.positivePct,
                color: 'bg-emerald-500',
              },
              {
                label: 'Neutral (3★)',
                count: summary.neutralCount,
                pct: summary.neutralPct,
                color: 'bg-amber-500',
              },
              {
                label: 'Negative (1–2★)',
                count: summary.negativeCount,
                pct: summary.negativePct,
                color: 'bg-rose-500',
              },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className={`w-3 h-3 rounded-md ${item.color} shrink-0`} />
                  <span className="text-slate-600">{item.label}</span>
                </div>
                <div className="flex items-center gap-2 tabular-nums">
                  <span className="text-slate-800 font-black">
                    {item.count.toLocaleString()}
                  </span>
                  <span className="text-slate-400 text-[11px]">({item.pct}%)</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sentiment Trend Over Time */}
        <div className="lg:col-span-8 bg-white border border-border-default/80 rounded-[24px] p-6 shadow-xs flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-[13.5px] font-black text-slate-800 tracking-tight">
                Sentiment Trend Over Time
              </h3>
              <p className="text-[11.5px] font-medium text-slate-500">
                Daily polarity share across customer reviews
              </p>
            </div>
            <div className="flex items-center gap-3 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 text-[11.5px] font-bold">
              <span className="text-slate-500">{hoveredPoint.date}:</span>
              <span className="text-emerald-600 font-extrabold">Pos {hoveredPoint.pos}%</span>
              <span className="text-amber-600 font-extrabold">Neu {hoveredPoint.neu}%</span>
              <span className="text-rose-500 font-extrabold">Neg {hoveredPoint.neg}%</span>
            </div>
          </div>

          <div className="w-full h-60 mt-1">
            <svg viewBox="0 0 600 210" className="w-full h-full overflow-visible">
              {[25, 65, 105, 145].map((y) => (
                <line
                  key={y}
                  x1="40"
                  y1={y}
                  x2="580"
                  y2={y}
                  stroke="#f1f5f9"
                  strokeDasharray="3,3"
                />
              ))}
              <line x1="40" y1="180" x2="580" y2="180" stroke="#cbd5e1" strokeWidth="1" />

              {[
                { label: '100%', y: 30 },
                { label: '75%', y: 68 },
                { label: '50%', y: 106 },
                { label: '25%', y: 144 },
                { label: '0%', y: 182 },
              ].map((tick) => (
                <text
                  key={tick.label}
                  x="32"
                  y={tick.y}
                  textAnchor="end"
                  className="text-[10px] font-extrabold fill-slate-400"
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
                const x = 44 + idx * 74;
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
                      className={`text-[10px] font-extrabold ${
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

          <div className="flex flex-wrap items-center justify-center gap-6 text-[11.5px] font-extrabold text-slate-600">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              Positive
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              Neutral
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
              Negative
            </span>
          </div>
        </div>
      </div>

      {/* 3. Aspect Breakdown + Keyword Highlights & Customer Quotes */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Aspect Sentiment Breakdown */}
        <div className="lg:col-span-6 bg-white border border-border-default/80 rounded-[24px] p-6 shadow-xs flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-[14px] font-black text-slate-800 tracking-tight">
                Topic &amp; Aspect Sentiment Breakdown
              </h3>
              <p className="text-[11.5px] font-medium text-slate-500">
                Click any category to filter matching customer review excerpts
              </p>
            </div>
            {selectedAspect !== 'ALL' && (
              <button
                type="button"
                onClick={() => setSelectedAspect('ALL')}
                className="text-[11px] font-extrabold text-[#1867FF] hover:underline cursor-pointer"
              >
                Show All Topics
              </button>
            )}
          </div>

          <div className="flex flex-col gap-3">
            {ASPECT_METRICS.map((aspect) => {
              const isSelected = selectedAspect === aspect.id;
              return (
                <button
                  key={aspect.id}
                  type="button"
                  onClick={() =>
                    setSelectedAspect((prev) => (prev === aspect.id ? 'ALL' : aspect.id))
                  }
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-blue-300 bg-blue-50/40 ring-2 ring-blue-500/10'
                      : 'border-slate-200/80 bg-slate-50/40 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[13px] font-extrabold text-slate-800">
                      {aspect.label}
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[11px] font-bold text-slate-400">
                        {aspect.mentions.toLocaleString()} mentions
                      </span>
                      <span
                        className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10.5px] font-black ${
                          aspect.positiveTrend
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-rose-50 text-rose-600'
                        }`}
                      >
                        {aspect.positiveTrend ? (
                          <ArrowUpRight size={11} />
                        ) : (
                          <ArrowDownRight size={11} />
                        )}
                        {aspect.trend}
                      </span>
                    </div>
                  </div>

                  {/* Stacked Sentiment Bar */}
                  <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden flex">
                    <div
                      className="h-full bg-emerald-500"
                      style={{ width: `${aspect.positivePct}%` }}
                    />
                    <div
                      className="h-full bg-amber-400"
                      style={{ width: `${aspect.neutralPct}%` }}
                    />
                    <div
                      className="h-full bg-rose-500"
                      style={{ width: `${aspect.negativePct}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-bold mt-2">
                    <span className="text-emerald-600">{aspect.positivePct}% Positive</span>
                    <span className="text-amber-600">{aspect.neutralPct}% Neutral</span>
                    <span className="text-rose-500">{aspect.negativePct}% Negative</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Trending Keywords + Customer Voices */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          {/* Trending Keywords Card */}
          <div className="bg-white border border-border-default/80 rounded-[24px] p-6 shadow-xs flex flex-col gap-3.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Tag size={15} className="text-[#1867FF]" />
                <h3 className="text-[14px] font-black text-slate-800 tracking-tight">
                  Trending Review Keywords
                </h3>
              </div>
              <span className="text-[11px] font-bold text-slate-400">Frequency</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {KEYWORD_CLUSTERS.map((kw) => {
                const badgeStyle =
                  kw.tone === 'Positive'
                    ? 'bg-emerald-50/80 border-emerald-200 text-emerald-700 hover:bg-emerald-100/70'
                    : kw.tone === 'Neutral'
                      ? 'bg-amber-50/80 border-amber-200 text-amber-700 hover:bg-amber-100/70'
                      : 'bg-rose-50/80 border-rose-200 text-rose-700 hover:bg-rose-100/70';
                return (
                  <button
                    key={kw.label}
                    type="button"
                    onClick={() => setSentimentFilter(kw.tone)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[12px] font-extrabold transition-colors cursor-pointer ${badgeStyle}`}
                  >
                    <span>{kw.label}</span>
                    <span className="opacity-70 text-[11px] tabular-nums">({kw.count})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filtered Review Excerpts */}
          <div className="bg-white border border-border-default/80 rounded-[24px] p-6 shadow-xs flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <MessageSquareQuote size={16} className="text-[#1867FF]" />
                <h3 className="text-[14px] font-black text-slate-800 tracking-tight">
                  Customer Review Highlights ({filteredMentions.length})
                </h3>
              </div>

              <div className="flex items-center gap-1.5 bg-slate-100/80 p-1 rounded-xl">
                {(['ALL', 'Positive', 'Neutral', 'Negative'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setSentimentFilter(tab)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-all cursor-pointer ${
                      sentimentFilter === tab
                        ? 'bg-white text-[#1867FF] shadow-2xs'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {tab === 'ALL' ? 'All' : tab}
                  </button>
                ))}
              </div>
            </div>

            {filteredMentions.length > 0 ? (
              <div className="flex flex-col gap-3 max-h-[340px] overflow-y-auto custom-scrollbar pr-1">
                {filteredMentions.map((item) => {
                  const tonePill =
                    item.sentiment === 'Positive'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : item.sentiment === 'Neutral'
                        ? 'bg-amber-50 text-amber-700 border-amber-200'
                        : 'bg-rose-50 text-rose-700 border-rose-200';
                  return (
                    <div
                      key={item.id}
                      className="p-4 rounded-2xl border border-slate-200/80 bg-slate-50/50 flex flex-col gap-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[13px] font-extrabold text-slate-900">
                              {item.author}
                            </span>
                            <span className="text-[11px] font-bold text-slate-400">
                              • {item.location}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 mt-0.5">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star
                                key={s}
                                size={11}
                                className={
                                  s <= item.stars
                                    ? 'text-amber-400 fill-amber-400'
                                    : 'text-slate-200 fill-slate-200'
                                }
                              />
                            ))}
                            <span className="text-[10.5px] font-semibold text-slate-400 ml-1.5">
                              {item.date}
                            </span>
                          </div>
                        </div>

                        <span
                          className={`px-2.5 py-0.5 rounded-full border text-[10.5px] font-black shrink-0 ${tonePill}`}
                        >
                          {item.sentiment}
                        </span>
                      </div>

                      <p className="text-[12.5px] font-medium text-slate-700 leading-relaxed">
                        &ldquo;{item.excerpt}&rdquo;
                      </p>

                      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                        <span className="px-2 py-0.5 rounded-md bg-blue-50 text-[#1867FF] text-[10.5px] font-bold">
                          {item.aspectLabel}
                        </span>
                        {item.keywords.map((kw) => (
                          <span
                            key={kw}
                            className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-500 text-[10.5px] font-semibold"
                          >
                            #{kw.replace(/\s+/g, '')}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="py-8 text-center text-[12.5px] font-semibold text-slate-400">
                No review highlights match the active filters.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
