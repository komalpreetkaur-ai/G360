import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, ChevronUp, MessageSquareText, Star, X } from 'lucide-react';

export interface AutoResponderTier {
  id: '1_2' | '3' | '4_5';
  title: string;
  enabled: boolean;
  content: string;
}

export const DEFAULT_AUTO_RESPONDER_TIERS: AutoResponderTier[] = [
  {
    id: '1_2',
    title: 'Responder for 1 & 2 Star Reviews',
    enabled: true,
    content:
      "Thank you for your feedback. We're sorry to hear about your experience and are committed to making it right. Your input is valuable to us. Please visit our website to get in touch via phone or email for prompt assistance.",
  },
  {
    id: '3',
    title: 'Responder for 3 Star Reviews',
    enabled: true,
    content:
      'Thank you for your review. We value your feedback and are committed to improving your experience. If you have any suggestions, please share them with us via phone or email through our website. Your feedback helps us improve.',
  },
  {
    id: '4_5',
    title: 'Responder for 4 & 5 Star Reviews',
    enabled: true,
    content:
      "Thank you for your kind words! We're delighted to know you had a great experience and truly value your support. If there's ever anything we can assist you with, please don't hesitate to reach out. We look forward to serving you!",
  },
];

interface AutoResponderDrawerProps {
  storeCode: string;
  tiers: AutoResponderTier[];
  onClose: () => void;
  onSaveTiers: (updated: AutoResponderTier[], savedTitle?: string) => void;
}

const TIER_META: Record<
  AutoResponderTier['id'],
  { badge: string; badgeClass: string; starColor: string }
> = {
  '1_2': {
    badge: '1–2',
    badgeClass: 'bg-rose-50 text-rose-600 border-rose-200/80',
    starColor: 'text-rose-500 fill-rose-500',
  },
  '3': {
    badge: '3',
    badgeClass: 'bg-amber-50 text-amber-600 border-amber-200/80',
    starColor: 'text-amber-500 fill-amber-500',
  },
  '4_5': {
    badge: '4–5',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    starColor: 'text-emerald-600 fill-emerald-600',
  },
};

export function AutoResponderDrawer({
  storeCode,
  tiers,
  onClose,
  onSaveTiers,
}: AutoResponderDrawerProps) {
  const [expandedId, setExpandedId] = useState<'1_2' | '3' | '4_5' | null>('1_2');
  const [draftTiers, setDraftTiers] = useState<AutoResponderTier[]>(tiers);

  useEffect(() => {
    setDraftTiers(tiers);
  }, [tiers]);

  const activeCount = draftTiers.filter((t) => t.enabled).length;

  const handleToggleTier = (id: '1_2' | '3' | '4_5', e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = draftTiers.map((t) =>
      t.id === id ? { ...t, enabled: !t.enabled } : t
    );
    setDraftTiers(updated);
    onSaveTiers(updated);
  };

  const handleContentChange = (id: '1_2' | '3' | '4_5', val: string) => {
    setDraftTiers((prev) =>
      prev.map((t) => (t.id === id ? { ...t, content: val.slice(0, 500) } : t))
    );
  };

  const handleCancelTier = (id: '1_2' | '3' | '4_5') => {
    const savedTier = tiers.find((t) => t.id === id);
    if (savedTier) {
      setDraftTiers((prev) => prev.map((t) => (t.id === id ? savedTier : t)));
    }
    setExpandedId(null);
  };

  const handleSaveTier = (tier: AutoResponderTier) => {
    onSaveTiers(draftTiers, tier.title);
    setExpandedId(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 bg-black/30 backdrop-blur-[2px]"
        onClick={onClose}
      />

      {/* Slide-over Panel */}
      <motion.aside
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'tween', ease: [0.34, 1.2, 0.64, 1], duration: 0.28 }}
        role="dialog"
        aria-modal="true"
        aria-label={`Auto Responder - ${storeCode}`}
        className="relative z-10 w-full max-w-[490px] h-full bg-white shadow-2xl border-l border-border-default flex flex-col font-sans"
      >
        {/* Product Header */}
        <div className="px-6 py-4 bg-slate-50/80 border-b border-slate-200 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#1867FF] border border-blue-100 flex items-center justify-center shrink-0">
              <MessageSquareText size={17} />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="text-[15.5px] font-black text-slate-900 tracking-tight truncate">
                  Auto Responder
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200/80 text-[#1867FF] text-[11px] font-black shrink-0">
                  {storeCode}
                </span>
              </div>
              <p className="text-[11.5px] font-medium text-slate-500 mt-0.5 truncate">
                Automated review replies grouped by star rating
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-slate-200/70 flex items-center justify-center text-slate-500 transition-colors cursor-pointer shrink-0"
            aria-label="Close Auto Responder"
          >
            <X size={17} />
          </button>
        </div>

        {/* Scrollable Card Stack */}
        <div className="flex-1 overflow-y-auto custom-scrollbar bg-[#F8FAFC] p-5 flex flex-col gap-3.5">
          {draftTiers.map((tier) => {
            const isExpanded = expandedId === tier.id;
            const meta = TIER_META[tier.id];
            return (
              <div
                key={tier.id}
                className={`rounded-2xl border bg-white transition-all overflow-hidden ${
                  isExpanded
                    ? 'border-blue-300 shadow-sm ring-2 ring-blue-500/10'
                    : 'border-slate-200/90 shadow-2xs hover:border-slate-300'
                }`}
              >
                {/* Accordion Card Header */}
                <div
                  onClick={() => setExpandedId(isExpanded ? null : tier.id)}
                  className="px-4 py-3.5 flex items-center justify-between gap-3 cursor-pointer select-none"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {/* Modern Toggle Switch */}
                    <button
                      type="button"
                      role="switch"
                      aria-checked={tier.enabled}
                      aria-label={`Toggle ${tier.title}`}
                      onClick={(e) => handleToggleTier(tier.id, e)}
                      className={`w-10 h-5 rounded-full p-0.5 transition-colors flex items-center cursor-pointer shrink-0 ${
                        tier.enabled ? 'bg-[#1867FF]' : 'bg-slate-200'
                      }`}
                    >
                      <span
                        className={`w-4 h-4 rounded-full bg-white shadow-xs transition-transform ${
                          tier.enabled ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>

                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10.5px] font-black shrink-0 ${meta.badgeClass}`}
                    >
                      <Star size={10} className={meta.starColor} />
                      {meta.badge}
                    </span>

                    <span className="text-[13px] font-extrabold text-slate-800 truncate">
                      {tier.title}
                    </span>
                  </div>

                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      isExpanded
                        ? 'bg-blue-50 text-[#1867FF]'
                        : 'bg-slate-50 text-slate-400'
                    }`}
                  >
                    {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                  </span>
                </div>

                {/* Expanded Body */}
                {isExpanded && (
                  <div className="px-4 pb-4 pt-3 border-t border-slate-100 animate-fade-in">
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                        Auto Responder Content
                      </label>
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-bold tabular-nums">
                        {tier.content.length}/500 Characters
                      </span>
                    </div>

                    <textarea
                      rows={5}
                      maxLength={500}
                      value={tier.content}
                      onChange={(e) => handleContentChange(tier.id, e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white text-[12.5px] font-medium leading-relaxed text-slate-800 outline-none focus:border-[#1867FF] focus:ring-2 focus:ring-[#1867FF]/15 transition-all resize-y"
                    />

                    <div className="flex items-center justify-end gap-2.5 mt-3.5">
                      <button
                        type="button"
                        onClick={() => handleCancelTier(tier.id)}
                        className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-[12px] font-extrabold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSaveTier(tier)}
                        className="px-5 py-2 rounded-xl bg-[#1867FF] text-white text-[12px] font-extrabold hover:bg-[#0E57E8] active:scale-95 transition-all cursor-pointer shadow-xs"
                      >
                        Save
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer Status Strip */}
        <div className="px-6 py-3.5 bg-white border-t border-slate-200 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${
                activeCount > 0 ? 'bg-emerald-500' : 'bg-slate-300'
              }`}
            />
            <span className="text-[12px] font-bold text-slate-600">
              {activeCount} of {draftTiers.length} responders active
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[12px] font-extrabold text-slate-700 transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </motion.aside>
    </div>
  );
}
