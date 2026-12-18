import React, { useState } from 'react';
import { ArrowLeft, Check, ChevronDown, Home } from 'lucide-react';

interface WorkspaceAccountBarProps {
  selectedAccount: string;
  accountsList: readonly string[];
  onSelectAccount: (account: string) => void;
  onGoMainDashboard: () => void;
}

export function WorkspaceAccountBar({
  selectedAccount,
  accountsList,
  onSelectAccount,
  onGoMainDashboard,
}: WorkspaceAccountBarProps) {
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  return (
    <div className="h-12 px-4 sm:px-6 bg-bg-surface border-b border-border-default/85 flex items-center justify-between gap-3 shrink-0 relative z-30 font-sans">
      <div className="flex items-center gap-2.5 min-w-0">
        {/* Back to Main Dashboard button */}
        <button
          type="button"
          onClick={onGoMainDashboard}
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border border-border-default bg-bg-page/70 hover:bg-primary-container hover:border-primary/40 text-text-secondary hover:text-primary text-[12px] font-normal transition-colors cursor-pointer shrink-0"
        >
          <ArrowLeft size={13} />
          <Home size={13} />
          <span>Main Dashboard</span>
        </button>

        <span className="h-4 w-px bg-border-default shrink-0 hidden sm:inline-block" />

        {/* Account Switcher Dropdown Pill */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsAccountOpen((v) => !v)}
            className="inline-flex items-center gap-2 h-8 px-3 rounded-lg bg-bg-surface border border-border-default hover:border-border-emphasis shadow-2xs transition-all cursor-pointer select-none"
          >
            <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
            <span className="text-[11px] font-normal uppercase tracking-wider text-text-tertiary">
              Account
            </span>
            <span className="h-3 w-px bg-border-default" />
            <span className="text-[13px] font-normal text-text-primary truncate max-w-[140px]">
              {selectedAccount}
            </span>
            <ChevronDown
              size={13}
              className={`text-text-tertiary transition-transform duration-150 ${
                isAccountOpen ? 'rotate-180 text-primary' : ''
              }`}
            />
          </button>

          {isAccountOpen && (
            <>
              <div
                className="fixed inset-0 z-30"
                onClick={() => setIsAccountOpen(false)}
              />
              <div className="absolute left-0 top-full mt-1.5 w-56 bg-bg-surface border border-border-default shadow-xl rounded-xl p-1.5 z-40 max-h-72 overflow-y-auto">
                <div className="px-3 py-1.5 text-[11px] font-normal uppercase tracking-wider text-text-tertiary border-b border-border-default mb-1">
                  Switch Account
                </div>
                {accountsList.map((acc) => {
                  const active = selectedAccount === acc;
                  return (
                    <button
                      key={acc}
                      type="button"
                      onClick={() => {
                        onSelectAccount(acc);
                        setIsAccountOpen(false);
                      }}
                      className={`w-full px-3 py-2 rounded-xl text-left text-[13px] font-normal flex items-center justify-between transition-colors cursor-pointer ${
                        active
                          ? 'bg-primary-container text-primary'
                          : 'text-text-secondary hover:bg-bg-surface-secondary'
                      }`}
                    >
                      <span className="truncate">{acc}</span>
                      {active && <Check size={14} className="text-primary shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
