import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import {
  Bot,
  ChevronDown,
  ChevronUp,
  Copy,
  MessageSquareText,
  PenLine,
  Phone,
  Plus,
  RefreshCw,
  Sparkles,
  Star,
  Store,
  User,
  X,
} from 'lucide-react';

export type ReplyMode = 'manual' | 'ai';
export type AiTone = 'empathetic' | 'professional' | 'friendly' | 'concise';

export interface AutoResponderTier {
  id: '1_2' | '3' | '4_5';
  title: string;
  enabled: boolean;
  mode: ReplyMode;
  content: string;
  aiTone: AiTone;
  aiPrompt: string;
}

export const DEFAULT_AUTO_RESPONDER_TIERS: AutoResponderTier[] = [
  {
    id: '1_2',
    title: 'Responder for 1 & 2 Star Reviews',
    enabled: true,
    mode: 'ai',
    aiTone: 'empathetic',
    aiPrompt:
      'Acknowledge {{customer_name}} sincerely, apologize for the experience at {{dealer_name}}, and invite them to call {{contact_number}} so our service manager can resolve it immediately.',
    content:
      "Hi {{customer_name}}, thank you for sharing your feedback with {{dealer_name}}. We're sorry to hear about your experience and are committed to making it right. Please call us at {{contact_number}} for prompt assistance.",
  },
  {
    id: '3',
    title: 'Responder for 3 Star Reviews',
    enabled: true,
    mode: 'manual',
    aiTone: 'professional',
    aiPrompt:
      'Thank {{customer_name}} for visiting {{dealer_name}}, highlight our commitment to improving, and offer {{contact_number}} for any follow-up suggestions.',
    content:
      'Hi {{customer_name}}, thank you for reviewing {{dealer_name}}. We value your feedback and are committed to making your next visit a 5-star one. Reach us anytime at {{contact_number}} with suggestions.',
  },
  {
    id: '4_5',
    title: 'Responder for 4 & 5 Star Reviews',
    enabled: true,
    mode: 'ai',
    aiTone: 'friendly',
    aiPrompt:
      'Warmly thank {{customer_name}} for choosing {{dealer_name}}, celebrate their positive visit, and remind them they can contact {{contact_number}} whenever they need service.',
    content:
      "Thank you so much, {{customer_name}}! We're delighted you had a great experience with {{dealer_name}}. If there's ever anything we can assist you with, reach us at {{contact_number}}. Ride safe!",
  },
];

interface AutoResponderDrawerProps {
  storeCode: string;
  dealerName?: string;
  contactNumber?: string;
  tiers: AutoResponderTier[];
  onClose: () => void;
  onSaveTiers: (updated: AutoResponderTier[], savedTitle?: string) => void;
}

const TIER_META: Record<
  AutoResponderTier['id'],
  { badge: string; badgeClass: string; starColor: string; sampleReview: string; sampleAuthor: string }
> = {
  '1_2': {
    badge: '1–2',
    badgeClass: 'bg-rose-50 text-rose-600 border-rose-200/80',
    starColor: 'text-rose-500 fill-rose-500',
    sampleAuthor: 'Rahul Sharma',
    sampleReview: '"Waiting time at billing took over 40 minutes and nobody gave an update."',
  },
  '3': {
    badge: '3',
    badgeClass: 'bg-amber-50 text-amber-600 border-amber-200/80',
    starColor: 'text-amber-500 fill-amber-500',
    sampleAuthor: 'Priya Nair',
    sampleReview: '"Workshop service quality was decent, though weekend rush delayed handover."',
  },
  '4_5': {
    badge: '4–5',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    starColor: 'text-emerald-600 fill-emerald-600',
    sampleAuthor: 'Arjun Verma',
    sampleReview: '"Smooth delivery process and very friendly staff explaining every feature!"',
  },
};

const AI_TONE_OPTIONS: { id: AiTone; label: string }[] = [
  { id: 'empathetic', label: 'Empathetic' },
  { id: 'professional', label: 'Professional' },
  { id: 'friendly', label: 'Warm & Friendly' },
  { id: 'concise', label: 'Concise' },
];

const PLACEHOLDER_CHIPS = [
  { key: 'dealer_name', label: 'Dealer Name', token: '{{dealer_name}}' },
  { key: 'contact_number', label: 'Contact Number', token: '{{contact_number}}' },
  { key: 'customer_name', label: 'Customer Name', token: '{{customer_name}}' },
] as const;

const AI_REPLY_BANK: Record<AutoResponderTier['id'], Record<AiTone, string[]>> = {
  '1_2': {
    empathetic: [
      "Hi {{customer_name}}, we're truly sorry for the wait you experienced at {{dealer_name}}. Your time matters to us, and we'd love a chance to make this right—please reach our manager directly at {{contact_number}}.",
      "Dear {{customer_name}}, thank you for bringing this to our attention. That isn't the standard we strive for at {{dealer_name}}. Please call us on {{contact_number}} so we can resolve your concern right away.",
    ],
    professional: [
      'Hello {{customer_name}}, thank you for your candid feedback regarding {{dealer_name}}. We take turnaround delays seriously and are reviewing this internally. Please contact our support desk at {{contact_number}} for priority follow-up.',
      'Hi {{customer_name}}, we appreciate you sharing your experience at {{dealer_name}}. Our team would like to look into your visit details immediately—please connect with us at {{contact_number}}.',
    ],
    friendly: [
      "Hi {{customer_name}}, sorry your visit to {{dealer_name}} didn't feel as smooth as it should have! We'd really appreciate the chance to turn this around—give us a quick call at {{contact_number}} anytime.",
      'Hey {{customer_name}}, thanks for letting us know! We hate to keep you waiting at {{dealer_name}}. Reach out on {{contact_number}} and our team will personally take care of you.',
    ],
    concise: [
      'Hi {{customer_name}}, sorry for the inconvenience at {{dealer_name}}. Please call {{contact_number}} so our team can resolve this quickly.',
      'Thank you for the feedback, {{customer_name}}. We apologize for the delay at {{dealer_name}}—contact us at {{contact_number}} for immediate support.',
    ],
  },
  '3': {
    empathetic: [
      "Hi {{customer_name}}, thanks for sharing an honest review of {{dealer_name}}. We're glad the service met expectations and will work on smoother weekend turnarounds. Feel free to share more at {{contact_number}}.",
      'Hello {{customer_name}}, thank you for visiting {{dealer_name}}. We hear you on the busy-hour delay and are streamlining handovers. Reach us at {{contact_number}} if you need anything else!',
    ],
    professional: [
      'Thank you for rating {{dealer_name}}, {{customer_name}}. We appreciate your feedback on our workshop service and are actively improving scheduling efficiency. For assistance, contact {{contact_number}}.',
      'Hello {{customer_name}}, we value your review of {{dealer_name}}. Insights like yours help us refine our handover timings. Please reach out at {{contact_number}} for future bookings.',
    ],
    friendly: [
      "Hi {{customer_name}}, thanks for stopping by {{dealer_name}}! Glad our workshop did a solid job—we're working on cutting down that weekend wait so next time is an easy 5 stars. Call {{contact_number}} anytime!",
      'Thanks for the 3-star review, {{customer_name}}! Always great serving you at {{dealer_name}}. Ping us at {{contact_number}} ahead of your next visit for priority slot booking!',
    ],
    concise: [
      'Thanks for the feedback, {{customer_name}}! {{dealer_name}} is working to make handovers even faster. Reach us at {{contact_number}} anytime.',
      'Hi {{customer_name}}, appreciate your review of {{dealer_name}}. Call {{contact_number}} to book your next priority service slot.',
    ],
  },
  '4_5': {
    empathetic: [
      'Thank you so much, {{customer_name}}! Stories like yours mean a lot to everyone at {{dealer_name}}. We look forward to supporting every mile ahead—call {{contact_number}} whenever you need us.',
      "Dear {{customer_name}}, we're thrilled our team made your delivery memorable at {{dealer_name}}. Thank you for trusting us, and feel free to call {{contact_number}} anytime!",
    ],
    professional: [
      'Thank you for your generous review of {{dealer_name}}, {{customer_name}}. Delivering a seamless handover experience is our top priority. Reach our team at {{contact_number}} whenever assistance is needed.',
      'Hello {{customer_name}}, we appreciate your high rating for {{dealer_name}}. Our staff takes pride in thorough product walkthroughs. Contact us at {{contact_number}} for ongoing support.',
    ],
    friendly: [
      "Woohoo, thank you {{customer_name}}! Our team at {{dealer_name}} loved helping you get on the road smoothly. Enjoy every ride, and keep {{contact_number}} handy whenever you want to say hi or book a service!",
      "Thanks a ton, {{customer_name}}! We're so happy you loved the delivery vibe at {{dealer_name}}. Call us at {{contact_number}} anytime—we can't wait to see you back!",
    ],
    concise: [
      'Thanks for the awesome rating, {{customer_name}}! Great having you at {{dealer_name}}—call {{contact_number}} anytime.',
      'Delighted you had a smooth delivery, {{customer_name}}! Best wishes from {{dealer_name}} ({{contact_number}}).',
    ],
  },
};

function generateAiReply(
  tierId: AutoResponderTier['id'],
  tone: AiTone,
  variantIndex: number,
  aiPrompt: string
): string {
  const variants = AI_REPLY_BANK[tierId][tone];
  let reply = variants[variantIndex % variants.length];
  const promptLower = aiPrompt.toLowerCase();

  if (promptLower.includes('dealer_name') && !reply.includes('{{dealer_name}}')) {
    reply += ' — {{dealer_name}}';
  }
  if (promptLower.includes('contact_number') && !reply.includes('{{contact_number}}')) {
    reply += ' ({{contact_number}})';
  }
  return reply.slice(0, 500);
}

function renderHighlightedPreview(
  template: string,
  values: { dealer_name: string; contact_number: string; customer_name: string }
): React.ReactNode[] {
  const parts = template.split(/(\{\{(?:dealer_name|contact_number|customer_name)\}\})/g);
  return parts.map((part, idx) => {
    if (part === '{{dealer_name}}') {
      return (
        <span
          key={idx}
          className="inline px-1 rounded bg-blue-50 text-[#1867FF] font-bold border border-blue-100"
        >
          {values.dealer_name || 'Dealer Name'}
        </span>
      );
    }
    if (part === '{{contact_number}}') {
      return (
        <span
          key={idx}
          className="inline px-1 rounded bg-emerald-50 text-emerald-700 font-bold border border-emerald-100"
        >
          {values.contact_number || 'Contact Number'}
        </span>
      );
    }
    if (part === '{{customer_name}}') {
      return (
        <span
          key={idx}
          className="inline px-1 rounded bg-violet-50 text-violet-700 font-bold border border-violet-100"
        >
          {values.customer_name}
        </span>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function AutoResponderDrawer({
  storeCode,
  dealerName = 'Triumph Imphal',
  contactNumber = '092333 93927',
  tiers,
  onClose,
  onSaveTiers,
}: AutoResponderDrawerProps) {
  const [expandedId, setExpandedId] = useState<'1_2' | '3' | '4_5' | null>('1_2');
  const [draftTiers, setDraftTiers] = useState<AutoResponderTier[]>(tiers);
  const [dealerPlaceholderVal, setDealerPlaceholderVal] = useState(dealerName);
  const [contactPlaceholderVal, setContactPlaceholderVal] = useState(contactNumber);
  const [editingPlaceholderDefaults, setEditingPlaceholderDefaults] = useState(false);
  const [aiVariantMap, setAiVariantMap] = useState<Record<AutoResponderTier['id'], number>>({
    '1_2': 0,
    '3': 0,
    '4_5': 0,
  });

  const textareaRefs = useRef<Record<string, HTMLTextAreaElement | null>>({});

  useEffect(() => {
    setDraftTiers(tiers);
  }, [tiers]);

  useEffect(() => {
    setDealerPlaceholderVal(dealerName);
    setContactPlaceholderVal(contactNumber);
  }, [dealerName, contactNumber]);

  const activeCount = draftTiers.filter((t) => t.enabled).length;
  const aiCount = draftTiers.filter((t) => t.enabled && t.mode === 'ai').length;
  const manualCount = draftTiers.filter((t) => t.enabled && t.mode === 'manual').length;

  const updateTierField = <K extends keyof AutoResponderTier>(
    id: AutoResponderTier['id'],
    field: K,
    value: AutoResponderTier[K]
  ) => {
    setDraftTiers((prev) =>
      prev.map((t) => (t.id === id ? { ...t, [field]: value } : t))
    );
  };

  const handleToggleTier = (id: '1_2' | '3' | '4_5', e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = draftTiers.map((t) =>
      t.id === id ? { ...t, enabled: !t.enabled } : t
    );
    setDraftTiers(updated);
    onSaveTiers(updated);
  };

  const handleInsertPlaceholder = (
    tier: AutoResponderTier,
    token: string,
    targetField: 'content' | 'aiPrompt'
  ) => {
    const refKey = `${tier.id}-${targetField}`;
    const el = textareaRefs.current[refKey];
    const current = tier[targetField];
    const maxLen = targetField === 'content' ? 500 : 300;

    if (el && typeof el.selectionStart === 'number') {
      const start = el.selectionStart;
      const end = el.selectionEnd ?? start;
      const needsSpaceBefore = start > 0 && !/\s/.test(current[start - 1]);
      const insertion = (needsSpaceBefore ? ' ' : '') + token;
      const next = (current.slice(0, start) + insertion + current.slice(end)).slice(0, maxLen);
      updateTierField(tier.id, targetField, next);
      requestAnimationFrame(() => {
        el.focus();
        const cursor = Math.min(start + insertion.length, maxLen);
        el.setSelectionRange(cursor, cursor);
      });
    } else {
      const separator = current.trim().length > 0 && !/\s$/.test(current) ? ' ' : '';
      updateTierField(tier.id, targetField, (current + separator + token).slice(0, maxLen));
    }
  };

  const handleDraftManualWithAi = (tier: AutoResponderTier) => {
    const nextVariant = aiVariantMap[tier.id] + 1;
    setAiVariantMap((prev) => ({ ...prev, [tier.id]: nextVariant }));
    const generated = generateAiReply(tier.id, tier.aiTone, nextVariant, tier.aiPrompt);
    updateTierField(tier.id, 'content', generated);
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
        className="relative z-10 w-full max-w-[530px] h-full bg-white shadow-2xl border-l border-border-default flex flex-col font-sans"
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
                Use AI Auto-Reply or Manual templates per star rating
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

        {/* Store Placeholder Profile Bar */}
        <div className="px-5 py-2.5 bg-white border-b border-slate-200/80 shrink-0">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0 flex-wrap">
              <span className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400">
                Placeholder Values:
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-50/80 border border-blue-100 text-[11px] font-bold text-slate-700 truncate max-w-[175px]">
                <Store size={11} className="text-[#1867FF] shrink-0" />
                <span className="truncate">{dealerPlaceholderVal || 'Not set'}</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50/80 border border-emerald-100 text-[11px] font-bold text-slate-700">
                <Phone size={11} className="text-emerald-600 shrink-0" />
                <span>{contactPlaceholderVal || 'Not set'}</span>
              </span>
            </div>
            <button
              type="button"
              onClick={() => setEditingPlaceholderDefaults((v) => !v)}
              className="text-[11px] font-extrabold text-[#1867FF] hover:text-[#0E57E8] transition-colors cursor-pointer shrink-0"
            >
              {editingPlaceholderDefaults ? 'Done' : 'Edit'}
            </button>
          </div>

          {editingPlaceholderDefaults && (
            <div className="grid grid-cols-2 gap-2.5 mt-2.5 pt-2.5 border-t border-slate-100">
              <div>
                <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1 whitespace-nowrap">
                  Dealer Name{' '}
                  <span className="normal-case font-semibold text-slate-400">
                    ({'{{dealer_name}}'})
                  </span>
                </label>
                <input
                  type="text"
                  value={dealerPlaceholderVal}
                  onChange={(e) => setDealerPlaceholderVal(e.target.value)}
                  placeholder="Enter dealer name"
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50/70 focus:bg-white text-[12px] font-semibold text-slate-800 outline-none focus:border-[#1867FF] focus:ring-2 focus:ring-[#1867FF]/15"
                />
              </div>
              <div>
                <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1 whitespace-nowrap">
                  Contact Number{' '}
                  <span className="normal-case font-semibold text-slate-400">
                    ({'{{contact_number}}'})
                  </span>
                </label>
                <input
                  type="text"
                  value={contactPlaceholderVal}
                  onChange={(e) => setContactPlaceholderVal(e.target.value)}
                  placeholder="Enter contact number"
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50/70 focus:bg-white text-[12px] font-semibold text-slate-800 outline-none focus:border-[#1867FF] focus:ring-2 focus:ring-[#1867FF]/15"
                />
              </div>
            </div>
          )}
        </div>

        {/* Scrollable Card Stack */}
        <div className="flex-1 overflow-y-auto custom-scrollbar bg-[#F8FAFC] p-5 flex flex-col gap-3.5">
          {draftTiers.map((tier) => {
            const isExpanded = expandedId === tier.id;
            const meta = TIER_META[tier.id];
            const aiPreviewTemplate = generateAiReply(
              tier.id,
              tier.aiTone,
              aiVariantMap[tier.id],
              tier.aiPrompt
            );

            return (
              <div
                key={tier.id}
                className={`shrink-0 rounded-2xl border bg-white transition-all overflow-hidden ${
                  isExpanded
                    ? 'border-blue-300 shadow-sm ring-2 ring-blue-500/10'
                    : 'border-slate-200/90 shadow-2xs hover:border-slate-300'
                }`}
              >
                {/* Accordion Card Header */}
                <div
                  onClick={() => setExpandedId(isExpanded ? null : tier.id)}
                  className="px-4 py-3.5 flex items-center justify-between gap-2.5 cursor-pointer select-none"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {/* Toggle Switch */}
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

                  <div className="flex items-center gap-2 shrink-0">
                    {/* Mode Status Badge */}
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10.5px] font-extrabold border ${
                        tier.mode === 'ai'
                          ? 'bg-indigo-50 text-indigo-700 border-indigo-200/80'
                          : 'bg-slate-100 text-slate-600 border-slate-200/80'
                      }`}
                    >
                      {tier.mode === 'ai' ? (
                        <>
                          <Sparkles size={10} />
                          AI
                        </>
                      ) : (
                        <>
                          <PenLine size={10} />
                          Manual
                        </>
                      )}
                    </span>

                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
                        isExpanded
                          ? 'bg-blue-50 text-[#1867FF]'
                          : 'bg-slate-50 text-slate-400'
                      }`}
                    >
                      {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                    </span>
                  </div>
                </div>

                {/* Expanded Body */}
                {isExpanded && (
                  <div className="px-4 pb-4 pt-3 border-t border-slate-100 animate-fade-in">
                    {/* Reply Mode Segmented Switcher (AI vs Manual on same screen) */}
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                        Reply Mode
                      </span>
                      <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 border border-slate-200/80">
                        <button
                          type="button"
                          onClick={() => updateTierField(tier.id, 'mode', 'ai')}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11.5px] font-extrabold transition-all cursor-pointer ${
                            tier.mode === 'ai'
                              ? 'bg-white text-[#1867FF] shadow-xs ring-1 ring-blue-500/15'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          <Sparkles size={12} />
                          AI Auto-Reply
                        </button>
                        <button
                          type="button"
                          onClick={() => updateTierField(tier.id, 'mode', 'manual')}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11.5px] font-extrabold transition-all cursor-pointer ${
                            tier.mode === 'manual'
                              ? 'bg-white text-slate-900 shadow-xs ring-1 ring-slate-300/60'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          <PenLine size={12} />
                          Manual Template
                        </button>
                      </div>
                    </div>

                    {/* Dynamic Placeholder Insert Chips */}
                    <div className="mb-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200/70">
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-500">
                          Insert Placeholders
                        </span>
                        <span className="text-[10.5px] font-medium text-slate-400">
                          Click to insert at cursor
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {PLACEHOLDER_CHIPS.map((chip) => {
                          const Icon =
                            chip.key === 'dealer_name'
                              ? Store
                              : chip.key === 'contact_number'
                                ? Phone
                                : User;
                          return (
                            <button
                              key={chip.key}
                              type="button"
                              onClick={() =>
                                handleInsertPlaceholder(
                                  tier,
                                  chip.token,
                                  tier.mode === 'ai' ? 'aiPrompt' : 'content'
                                )
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-blue-300 hover:bg-blue-50/70 text-[11px] font-bold text-slate-700 hover:text-[#1867FF] transition-all cursor-pointer shadow-2xs"
                            >
                              <Plus size={11} className="text-[#1867FF]" />
                              <Icon size={11} className="text-slate-400" />
                              <span>{chip.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {tier.mode === 'ai' ? (
                      <div className="space-y-3">
                        {/* AI Tone Selector */}
                        <div>
                          <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                            AI Response Tone
                          </label>
                          <div className="flex flex-wrap gap-1.5">
                            {AI_TONE_OPTIONS.map((tone) => {
                              const selected = tier.aiTone === tone.id;
                              return (
                                <button
                                  key={tone.id}
                                  type="button"
                                  onClick={() => updateTierField(tier.id, 'aiTone', tone.id)}
                                  className={`px-3 py-1 rounded-full text-[11.5px] font-bold border transition-all cursor-pointer ${
                                    selected
                                      ? 'bg-blue-50 text-[#1867FF] border-[#1867FF]'
                                      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                                  }`}
                                >
                                  {tone.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* AI Instructions / Prompt */}
                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <label className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                              AI Instructions & Prompt
                            </label>
                            <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10.5px] font-bold tabular-nums">
                              {tier.aiPrompt.length}/300 Characters
                            </span>
                          </div>
                          <textarea
                            ref={(el) => {
                              textareaRefs.current[`${tier.id}-aiPrompt`] = el;
                            }}
                            rows={3}
                            maxLength={300}
                            value={tier.aiPrompt}
                            onChange={(e) =>
                              updateTierField(tier.id, 'aiPrompt', e.target.value.slice(0, 300))
                            }
                            placeholder="Guide how AI replies, e.g. Thank {{customer_name}}, mention {{dealer_name}}, and share {{contact_number}}..."
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white text-[12px] font-medium leading-relaxed text-slate-800 outline-none focus:border-[#1867FF] focus:ring-2 focus:ring-[#1867FF]/15 transition-all resize-y"
                          />
                        </div>

                        {/* Live AI Sample Preview */}
                        <div className="rounded-xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/60 via-white to-blue-50/50 p-3">
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-indigo-700">
                              <Bot size={13} />
                              <span>Live AI Reply Preview</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  setAiVariantMap((prev) => ({
                                    ...prev,
                                    [tier.id]: prev[tier.id] + 1,
                                  }))
                                }
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white border border-indigo-200/80 text-[10.5px] font-bold text-indigo-700 hover:bg-indigo-50 transition-colors cursor-pointer"
                              >
                                <RefreshCw size={10} />
                                Regenerate
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  updateTierField(tier.id, 'content', aiPreviewTemplate);
                                  updateTierField(tier.id, 'mode', 'manual');
                                }}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white border border-slate-200 text-[10.5px] font-bold text-slate-700 hover:border-blue-300 hover:text-[#1867FF] transition-colors cursor-pointer"
                              >
                                <Copy size={10} />
                                Edit in Manual
                              </button>
                            </div>
                          </div>

                          <div className="text-[11px] text-slate-500 mb-2 italic">
                            Sample {meta.sampleAuthor}: {meta.sampleReview}
                          </div>
                          <div className="text-[12px] leading-relaxed text-slate-800 bg-white/90 rounded-lg border border-slate-200/70 px-3 py-2">
                            {renderHighlightedPreview(aiPreviewTemplate, {
                              dealer_name: dealerPlaceholderVal,
                              contact_number: contactPlaceholderVal,
                              customer_name: meta.sampleAuthor.split(' ')[0],
                            })}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {/* Manual Content Header with "Write with AI" quick helper */}
                        <div className="flex items-center justify-between gap-2">
                          <label className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                            Auto Responder Content
                          </label>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleDraftManualWithAi(tier)}
                              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 hover:bg-indigo-100/80 text-[11px] font-extrabold transition-colors cursor-pointer"
                            >
                              <Sparkles size={11} />
                              Draft with AI
                            </button>
                            <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-bold tabular-nums">
                              {tier.content.length}/500 Characters
                            </span>
                          </div>
                        </div>

                        <textarea
                          ref={(el) => {
                            textareaRefs.current[`${tier.id}-content`] = el;
                          }}
                          rows={4}
                          maxLength={500}
                          value={tier.content}
                          onChange={(e) =>
                            updateTierField(tier.id, 'content', e.target.value.slice(0, 500))
                          }
                          placeholder="Write your reply template. Click a placeholder above to insert {{dealer_name}} or {{contact_number}}..."
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white text-[12.5px] font-medium leading-relaxed text-slate-800 outline-none focus:border-[#1867FF] focus:ring-2 focus:ring-[#1867FF]/15 transition-all resize-y"
                        />

                        {/* Live Placeholder Preview in Manual Mode */}
                        <div className="rounded-xl bg-slate-50/80 border border-slate-200/70 px-3 py-2.5">
                          <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">
                            Rendered Preview ({meta.sampleAuthor.split(' ')[0]})
                          </div>
                          <div className="text-[12px] leading-relaxed text-slate-700">
                            {renderHighlightedPreview(tier.content, {
                              dealer_name: dealerPlaceholderVal,
                              contact_number: contactPlaceholderVal,
                              customer_name: meta.sampleAuthor.split(' ')[0],
                            })}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Card Footer Buttons */}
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
              {activeCount > 0 && (
                <span className="text-slate-400 font-semibold ml-1.5">
                  ({aiCount} AI, {manualCount} Manual)
                </span>
              )}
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
