import React, { useState } from 'react';
import { ArrowLeft, Check, ChevronDown, Home, LayoutGrid } from 'lucide-react';

interface WorkspaceAccountBarProps {
  selectedWorkspace: string;
  selectedAccount: string;
  accountsList: readonly string[];
  onSelectAccount: (account: string) => void;
  onGoMainDashboard: () => void;
  onSelectWorkspace?: (workspace: string) => void;
}

const QUICK_PLATFORMS = [
  'Glocal Home',
  'BAM',
  'Socionix',
  'GeoBiz',
  'Mint360',
  'TrendVizor',
] as const;

export function WorkspaceAccountBar({
  selectedWorkspace,
  selectedAccount,
  accountsList,
  onSelectAccount,
  onGoMainDashboard,
  onSelectWorkspace,
}: WorkspaceAccountBarProps) {
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isPlatformOpen, setIsPlatformOpen] = useState(false);

  return (
    <div className="h-12 px-4 sm:px-6 bg-white border-b border-slate-200/85 flex items-center justify-between gap-3 shrink-0 relative z-30 font-sans">
      <div className="flex items-center gap-2.5 min-w-0">
        {/* Back to Main Dashboard button */}
        <button
          type="button"
          onClick={onGoMainDashboard}
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border border-slate-200 bg-slate-50/70 hover:bg-blue-50 hover:border-[#1867FF]/40 text-slate-700 hover:text-[#1867FF] text-[12px] font-bold transition-colors cursor-pointer shrink-0"
        >
          <ArrowLeft size={13} />
          <Home size={13} />
          <span>Main Dashboard</span>
        </button>

        <span className="h-4 w-px bg-slate-200 shrink-0 hidden sm:inline-block" />

        {/* Account Switcher Dropdown Pill */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setIsAccountOpen((v) => !v);
              setIsPlatformOpen(false);
            }}
            className="inline-flex items-center gap-2 h-8 px-3 rounded-lg bg-white border border-slate-200 hover:border-slate-300 shadow-2xs transition-all cursor-pointer select-none"
          >
            <span className="w-2 h-2 rounded-full bg-[#1867FF] shrink-0" />
            <span className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400">
              Account
            </span>
            <span className="h-3 w-px bg-slate-200" />
            <span className="text-[12.5px] font-extrabold text-slate-900 truncate max-w-[140px]">
              {selectedAccount}
            </span>
            <ChevronDown
              size={13}
              className={`text-slate-400 transition-transform duration-150 ${
                isAccountOpen ? 'rotate-180 text-[#1867FF]' : ''
              }`}
            />
          </button>

          {isAccountOpen && (
            <>
              <div
                className="fixed inset-0 z-30"
                onClick={() => setIsAccountOpen(false)}
              />
              <div className="absolute left-0 top-full mt-1.5 w-56 bg-white border border-slate-200 shadow-xl rounded-2xl p-1.5 z-40 max-h-72 overflow-y-auto">
                <div className="px-3 py-1.5 text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400 border-b border-slate-100 mb-1">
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
                      className={`w-full px-3 py-2 rounded-xl text-left text-[12.5px] font-bold flex items-center justify-between transition-colors cursor-pointer ${
                        active
                          ? 'bg-blue-50 text-[#1867FF]'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className="truncate">{acc}</span>
                      {active && <Check size={14} className="text-[#1867FF] shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Right side: Quick Platform Switcher */}
      <div className="relative shrink-0">
        <button
          type="button"
          onClick={() => {
            setIsPlatformOpen((v) => !v);
            setIsAccountOpen(false);
          }}
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[12px] font-bold text-slate-700 transition-colors cursor-pointer"
        >
          <LayoutGrid size={13} className="text-[#1867FF]" />
          <span className="hidden sm:inline text-slate-400 font-semibold">Platform:</span>
          <span className="text-slate-900">{selectedWorkspace}</span>
          <ChevronDown
            size={13}
            className={`text-slate-400 transition-transform duration-150 ${
              isPlatformOpen ? 'rotate-180 text-[#1867FF]' : ''
            }`}
          />
        </button>

        {isPlatformOpen && (
          <>
            <div
              className="fixed inset-0 z-30"
              onClick={() => setIsPlatformOpen(false)}
            />
            <div className="absolute right-0 top-full mt-1.5 w-52 bg-white border border-slate-200 shadow-xl rounded-2xl p-1.5 z-40">
              <div className="px-3 py-1.5 text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400 border-b border-slate-100 mb-1">
                Switch Platform
              </div>
              {QUICK_PLATFORMS.map((plat) => {
                const active = selectedWorkspace.toLowerCase() === plat.toLowerCase();
                return (
                  <button
                    key={plat}
                    type="button"
                    onClick={() => {
                      if (plat === 'Glocal Home') {
                        onGoMainDashboard();
                      } else {
                        onSelectWorkspace?.(plat);
                      }
                      setIsPlatformOpen(false);
                    }}
                    className={`w-full px-3 py-2 rounded-xl text-left text-[12.5px] font-bold flex items-center justify-between transition-colors cursor-pointer ${
                      active
                        ? 'bg-blue-50 text-[#1867FF]'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{plat === 'Glocal Home' ? 'Main Dashboard' : plat}</span>
                    {active && <Check size={14} className="text-[#1867FF] shrink-0" />}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
