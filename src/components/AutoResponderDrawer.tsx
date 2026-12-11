import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp, X } from 'lucide-react';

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
    <div className="fixed inset-0 z-50 flex justify-end bg-black/25 backdrop-blur-[1px] animate-fade-in">
      <div className="fixed inset-0" onClick={onClose} />

      <aside className="relative z-10 w-full max-w-[430px] h-full bg-[#F8FAFC] shadow-2xl border-l border-slate-200 flex flex-col">
        {/* Drawer Header */}
        <div className="bg-white px-5 py-4 border-b border-slate-200 flex items-center justify-between shrink-0">
          <h2 className="text-[15.5px] font-bold text-[#111827] tracking-tight">
            Auto Responder - {storeCode}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
            aria-label="Close Auto Responder"
          >
            <X size={17} />
          </button>
        </div>

        {/* Accordion Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-0">
          <div className="bg-white border-b border-slate-200 shadow-xs divide-y divide-slate-200">
            {draftTiers.map((tier) => {
              const isExpanded = expandedId === tier.id;
              return (
                <div key={tier.id} className="bg-white">
                  {/* Accordion Header */}
                  <div
                    onClick={() => setExpandedId(isExpanded ? null : tier.id)}
                    className="px-5 py-4 flex items-center justify-between gap-3 cursor-pointer hover:bg-slate-50/70 transition-colors select-none"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      {/* Material-style Switch */}
                      <button
                        type="button"
                        role="switch"
                        aria-checked={tier.enabled}
                        aria-label={`Toggle ${tier.title}`}
                        onClick={(e) => handleToggleTier(tier.id, e)}
                        className="relative w-9 h-5 flex items-center cursor-pointer shrink-0"
                      >
                        <span
                          className={`w-8 h-3.5 rounded-full transition-colors ${
                            tier.enabled ? 'bg-[#9BC2F7]' : 'bg-slate-300'
                          }`}
                        />
                        <span
                          className={`absolute w-5 h-5 rounded-full shadow-sm transition-transform ${
                            tier.enabled
                              ? 'translate-x-4 bg-[#1677FF]'
                              : 'translate-x-0 bg-white border border-slate-300'
                          }`}
                        />
                      </button>

                      <span className="text-[14px] font-medium text-[#111827] truncate">
                        {tier.title}
                      </span>
                    </div>

                    {isExpanded ? (
                      <ChevronUp size={15} className="text-slate-600 shrink-0" />
                    ) : (
                      <ChevronDown size={15} className="text-slate-600 shrink-0" />
                    )}
                  </div>

                  {/* Expanded Body */}
                  {isExpanded && (
                    <div className="px-5 pb-5 pt-1 animate-fade-in">
                      <label className="block text-[13px] font-medium text-[#111827] mb-1.5">
                        Auto Responder Content
                      </label>
                      <textarea
                        rows={5}
                        maxLength={500}
                        value={tier.content}
                        onChange={(e) => handleContentChange(tier.id, e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-[5px] border border-slate-300 bg-white text-[13.5px] leading-relaxed text-[#111827] outline-none focus:border-[#1677FF] focus:ring-2 focus:ring-[#1677FF]/15 transition-all resize-y"
                      />
                      <div className="text-right text-[12.5px] font-medium text-[#111827] mt-1.5">
                        {tier.content.length}/500 Characters
                      </div>

                      <div className="flex items-center justify-end gap-2.5 mt-4">
                        <button
                          type="button"
                          onClick={() => handleCancelTier(tier.id)}
                          className="px-4 py-1.5 rounded-[4px] border border-slate-300 bg-white text-[12px] font-bold uppercase tracking-wide text-[#111827] hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          CANCEL
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSaveTier(tier)}
                          className="px-5 py-1.5 rounded-[4px] bg-[#0D6EFD] text-white text-[12px] font-bold uppercase tracking-wide hover:bg-[#0B5ED7] transition-colors cursor-pointer shadow-xs"
                        >
                          SAVE
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </aside>
    </div>
  );
}
