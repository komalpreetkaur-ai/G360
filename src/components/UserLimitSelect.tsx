import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

interface UserLimitSelectProps {
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
  disabled?: boolean;
  placeholder?: string;
  className?: string;
  ariaLabel?: string;
}

export function UserLimitSelect({
  value,
  options,
  onChange,
  disabled = false,
  placeholder = 'Select...',
  className = 'w-36',
  ariaLabel = 'User Limit',
}: UserLimitSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [coords, setCoords] = useState<{
    top?: number;
    bottom?: number;
    left: number;
    width: number;
  }>({ left: 0, width: 144 });
  const btnRef = useRef<HTMLButtonElement | null>(null);

  const openMenu = () => {
    if (disabled || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const flipUp = spaceBelow < 250 && rect.top > spaceBelow;
    setCoords({
      top: flipUp ? undefined : rect.bottom + 6,
      bottom: flipUp ? window.innerHeight - rect.top + 6 : undefined,
      left: rect.left,
      width: Math.max(rect.width, 132),
    });
    setIsOpen((prev) => !prev);
  };

  useEffect(() => {
    if (!isOpen) return;
    const close = () => setIsOpen(false);
    window.addEventListener('scroll', close, true);
    window.addEventListener('resize', close);
    return () => {
      window.removeEventListener('scroll', close, true);
      window.removeEventListener('resize', close);
    };
  }, [isOpen]);

  return (
    <div className={`relative inline-block ${className}`}>
      {isOpen && (
        <div
          className="fixed inset-0 z-[80]"
          onClick={() => setIsOpen(false)}
        />
      )}

      <button
        ref={btnRef}
        type="button"
        disabled={disabled}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={openMenu}
        className={`w-full h-9 px-3 rounded-xl border text-[13px] font-normal flex items-center justify-between gap-2 outline-none transition-all ${
          disabled
            ? 'border-border-default bg-bg-page text-text-tertiary cursor-not-allowed'
            : isOpen
            ? 'border-primary ring-2 ring-primary/15 bg-bg-surface text-text-primary cursor-pointer'
            : `border-border-default bg-bg-surface hover:border-border-emphasis cursor-pointer ${
                value ? 'text-text-primary' : 'text-text-tertiary'
              }`
        }`}
      >
        <span className="truncate tabular-nums">{value || placeholder}</span>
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
          aria-label={`${ariaLabel} options`}
          style={{
            position: 'fixed',
            top: coords.top,
            bottom: coords.bottom,
            left: coords.left,
            width: coords.width,
          }}
          className="z-[90] bg-bg-surface border border-border-default/90 rounded-xl shadow-xl py-1.5 max-h-60 overflow-y-auto px-1 space-y-0.5"
        >
          {options.map((opt) => {
            const active = value === opt;
            return (
              <button
                key={opt}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  onChange(opt);
                  setIsOpen(false);
                }}
                className={`w-full px-2.5 py-1.5 rounded-lg text-left text-[13px] flex items-center justify-between gap-2 tabular-nums transition-colors cursor-pointer ${
                  active
                    ? 'bg-primary-container text-primary font-normal'
                    : 'text-text-secondary font-normal hover:bg-bg-surface-secondary hover:text-text-primary'
                }`}
              >
                <span>{opt}</span>
                {active && <Check size={13} className="text-primary shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
