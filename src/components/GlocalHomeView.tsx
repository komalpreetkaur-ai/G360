import React, { useState } from 'react';
import {
  Bell,
  Building2,
  Check,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  ExternalLink,
  Globe,
  Layers,
  ShieldCheck,
  Sparkles,
  User,
  Users,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export type GlocalNavTab =
  | 'my-applications'
  | 'account'
  | 'agency-users'
  | 'master'
  | 'activity-logs';

interface GlocalHomeViewProps {
  activeNav: GlocalNavTab;
  onSelectWorkspace: (workspace: string) => void;
  onShowToast?: (message: string, type?: 'success' | 'info' | 'error') => void;
}

interface PlatformAppItem {
  id: string;
  name: string;
  workspaceKey?: string;
  description: string;
  logo: React.ReactNode;
  status: 'Active' | 'Connected';
  category: string;
}

const ACCOUNTS_LIST = ['NADA', 'Bajaj Auto', 'Triumph India', 'Chetak EV'] as const;

const AGENCY_USERS = [
  { id: 'u-1', name: 'Komalpreet Kaur', email: 'komalpreet@adglobal360.com', role: 'Superadmin', accounts: 'All Accounts', status: 'Active' },
  { id: 'u-2', name: 'Rohan Mehta', email: 'rohan.mehta@adglobal360.com', role: 'Account Lead', accounts: 'NADA, Triumph India', status: 'Active' },
  { id: 'u-3', name: 'Ananya Sharma', email: 'ananya.sharma@adglobal360.com', role: 'Publisher', accounts: 'Bajaj Auto, Chetak EV', status: 'Active' },
  { id: 'u-4', name: 'Vikram Patel', email: 'vikram.patel@adglobal360.com', role: 'Analyst', accounts: 'NADA', status: 'Active' },
];

const MASTER_RECORDS = [
  { id: 'm-1', title: 'Dealer Hierarchy & Zones', count: '148 Outlets', updated: '2 hours ago' },
  { id: 'm-2', title: 'OEM Brand Channels', count: '4 Channels (bajaj mc, chetak, ktm, triumph)', updated: 'Today' },
  { id: 'm-3', title: 'Role & Permission Matrix', count: '3 Roles Configured', updated: '3 days ago' },
  { id: 'm-4', title: 'Notification & Auto-Reply Templates', count: '12 Templates', updated: 'Yesterday' },
];

const GlocalTopLogoMarks = {
  bam: (
    <div className="flex items-center select-none">
      <span className="relative text-[24px] font-black tracking-tight text-slate-900 leading-none pl-1.5">
        <span className="absolute left-0 top-0.5 bottom-0.5 w-[3.5px] bg-[#FF5A1F] rounded-full" />
        B
      </span>
      <span className="text-[24px] font-black tracking-tight text-slate-900 leading-none ml-0.5">AM</span>
    </div>
  ),
  trendvizor: (
    <div className="flex items-center gap-0.5 select-none">
      <svg viewBox="0 0 28 24" fill="none" className="w-6 h-6 shrink-0">
        <path d="M4 5h16L13.5 19H9l5-10H4V5z" fill="#FF5A1F" />
        <path d="M16 11l7-6v4l-7 6v-4z" fill="#1E293B" />
      </svg>
      <span className="text-[20px] font-extrabold tracking-tight text-slate-900 leading-none -ml-0.5">
        rendVizor
      </span>
    </div>
  ),
  salesconnect: (
    <div className="flex items-center gap-2 select-none">
      <div className="w-8 h-8 rounded-full bg-[#FF6B1A]/10 flex items-center justify-center shrink-0">
        <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
          <circle cx="12" cy="12" r="9" stroke="#FF6B1A" strokeWidth="2.5" strokeDasharray="42 14" />
          <path d="M14.5 9.2c0-1.1-1-1.7-2.5-1.7-1.4 0-2.3.6-2.3 1.6 0 2.2 4.9 1.1 4.9 3.6 0 1.2-1 2-2.7 2-1.6 0-2.7-.7-2.8-1.9" stroke="#FF6B1A" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-[16px] font-black text-slate-900 tracking-tight">Sales</span>
        <span className="text-[9.5px] font-extrabold tracking-[0.18em] text-slate-600 uppercase mt-0.5">CONNECT</span>
      </div>
    </div>
  ),
  socionix: (
    <div className="flex items-center select-none">
      <span className="text-[19px] font-black tracking-tight text-slate-900 leading-none mr-0.5">S</span>
      <svg viewBox="0 0 100 100" fill="#FF5A1F" className="w-5 h-5 shrink-0">
        <circle cx="50" cy="15" r="7" />
        <circle cx="75" cy="25" r="6" />
        <circle cx="85" cy="50" r="7" />
        <circle cx="75" cy="75" r="6" />
        <circle cx="50" cy="85" r="7" />
        <circle cx="25" cy="75" r="6" />
        <circle cx="15" cy="50" r="7" />
        <circle cx="25" cy="25" r="6" />
        <circle cx="50" cy="34" r="6" />
        <circle cx="66" cy="50" r="6" />
        <circle cx="50" cy="66" r="6" />
        <circle cx="34" cy="50" r="6" />
        <path d="M50 15V34M75 25L61 39M85 50H66M75 75L61 61M50 85V66M25 75L39 61M15 50H34M25 25L39 39" stroke="#FF5A1F" strokeWidth="5" strokeLinecap="round" />
      </svg>
      <span className="text-[19px] font-black tracking-tight text-slate-900 leading-none ml-0.5">CIONIX</span>
    </div>
  ),
  contentx: (
    <div className="flex items-center gap-0.5 select-none">
      <span className="text-[20px] font-extrabold tracking-tight text-slate-900 leading-none">content</span>
      <svg viewBox="0 0 28 24" fill="none" className="w-6 h-6 shrink-0">
        <path d="M3 5l8 7-8 7h4l6-5.2L19 19h4l-8-7 8-7h-4l-6 5.2L7 5H3z" fill="#FF5A1F" />
        <path d="M21 6h5M22 10h5M21 14h5" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </div>
  ),
  geobiz: (
    <div className="flex items-center select-none">
      <span className="text-[21px] font-black tracking-tight text-slate-900 leading-none">Ge</span>
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 mx-0.5 shrink-0">
        <circle cx="12" cy="10" r="7" stroke="#FF7A1A" strokeWidth="2.5" />
        <circle cx="12" cy="10" r="2.5" fill="#FF7A1A" />
        <path d="M12 17v4" stroke="#FF7A1A" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <span className="text-[21px] font-black tracking-tight text-slate-900 leading-none">biz</span>
    </div>
  ),
  vizorex: (
    <div className="flex items-center select-none">
      <span className="text-[19px] font-black tracking-wide text-slate-900 leading-none">
        V<span className="text-[#FF5A1F]">I</span>ZOREX
      </span>
    </div>
  ),
  campnex: (
    <div className="flex items-center select-none">
      <span className="text-[20px] font-extrabold tracking-tight text-slate-900 leading-none">campne</span>
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 -ml-0.5 shrink-0">
        <path d="M5 6l10 12M15 6L5 18" stroke="#FF6B1A" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M10 6l9 12M19 6l-9 12" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" opacity="0.4" />
      </svg>
    </div>
  ),
  mint360: (
    <div className="flex items-center gap-1.5 select-none">
      <svg viewBox="0 0 26 24" fill="none" className="w-6 h-6 shrink-0">
        <path d="M2 18L7.5 6L13 14L18.5 6L24 18H2Z" fill="#F59E0B" />
        <path d="M7.5 6L13 18L18.5 6" stroke="#FFFFFF" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      <span className="text-[18px] font-extrabold tracking-tight text-slate-800 leading-none">
        MINT<span className="font-semibold text-slate-600">360</span>
      </span>
    </div>
  ),
  webscan: (
    <div className="flex items-center gap-2 select-none">
      <span className="text-[17px] font-extrabold tracking-tight text-slate-900 leading-none">
        Web - Scan
      </span>
    </div>
  ),
};

const ACTIVE_APPLICATIONS: PlatformAppItem[] = [
  {
    id: 'bam',
    name: 'BAM',
    workspaceKey: 'BAM',
    description: 'Easily create and manage marketing materials across channels for streamlined success!',
    logo: GlocalTopLogoMarks.bam,
    status: 'Active',
    category: 'Brand Asset Management',
  },
  {
    id: 'trendvizor',
    name: 'TrendVizor',
    workspaceKey: 'TrendVizor',
    description: 'Unlock powerful insights with our intuitive BI dashboards and reporting tool.',
    logo: GlocalTopLogoMarks.trendvizor,
    status: 'Active',
    category: 'Business Intelligence',
  },
  {
    id: 'sales-connect',
    name: 'Sales CONNECT',
    description: 'Manage sales on-the-go with our powerful mobile app for Android and iOS.',
    logo: GlocalTopLogoMarks.salesconnect,
    status: 'Connected',
    category: 'Field Sales App',
  },
  {
    id: 'socionix',
    name: 'SOCIONIX',
    workspaceKey: 'Socionix',
    description: 'Powerful Social Media Management platform to handle multiple channels across all locations.',
    logo: GlocalTopLogoMarks.socionix,
    status: 'Active',
    category: 'Social Media Management',
  },
  {
    id: 'contentx',
    name: 'contentX',
    description: 'Streamline all your digital content effortlessly with our all-in-one CMS platform!',
    logo: GlocalTopLogoMarks.contentx,
    status: 'Connected',
    category: 'Digital CMS Platform',
  },
  {
    id: 'geobiz',
    name: 'GeoBiz',
    workspaceKey: 'GeoBiz',
    description: 'Effortlessly manage and optimize your GMB profiles, boost local SEO, and drive footfall.',
    logo: GlocalTopLogoMarks.geobiz,
    status: 'Active',
    category: 'Google Business & Local SEO',
  },
  {
    id: 'vizorex',
    name: 'VIZOREX',
    description: 'AI-Powered Creative Studio to localise and resize creatives using simple prompts.',
    logo: GlocalTopLogoMarks.vizorex,
    status: 'Connected',
    category: 'AI Creative Studio',
  },
  {
    id: 'campnex',
    name: 'campnex',
    description: 'Manage Paid Campaigns across Meta and Google',
    logo: GlocalTopLogoMarks.campnex,
    status: 'Connected',
    category: 'Paid Media Campaigns',
  },
  {
    id: 'mint360',
    name: 'MINT360',
    workspaceKey: 'Mint360',
    description: 'Efficiently manage, qualify, and nurture leads to boost conversions with our all-in-one system!',
    logo: GlocalTopLogoMarks.mint360,
    status: 'Active',
    category: 'Lead CRM & Pipeline',
  },
  {
    id: 'web-scan',
    name: 'Web - Scan',
    description: 'Glocal360 Website Scanner',
    logo: GlocalTopLogoMarks.webscan,
    status: 'Connected',
    category: 'Website Audit & Compliance',
  },
];

export function GlocalHomeView({
  activeNav,
  onSelectWorkspace,
  onShowToast,
}: GlocalHomeViewProps) {
  const [selectedAccount, setSelectedAccount] = useState<string>('NADA');
  const [isAccountDropdownOpen, setIsAccountDropdownOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [previewApp, setPreviewApp] = useState<PlatformAppItem | null>(null);

  const handleCardClick = (app: PlatformAppItem) => {
    if (app.workspaceKey) {
      onSelectWorkspace(app.workspaceKey);
      onShowToast?.(`Switched to ${app.name}`, 'info');
      return;
    }
    setPreviewApp(app);
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-[#F8FAFC] font-sans overflow-hidden">
      {/* Top Bar matching reference & G360 polish */}
      <header className="h-[64px] px-5 sm:px-8 bg-white border-b border-slate-200/80 flex items-center justify-between gap-4 shrink-0 relative z-20">
        {/* Account Selector Pill */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setIsAccountDropdownOpen((v) => !v);
              setIsNotifOpen(false);
            }}
            className="inline-flex items-center gap-2.5 h-10 px-4 rounded-xl bg-white border border-slate-200 hover:border-slate-300 shadow-2xs transition-all cursor-pointer select-none"
          >
            <span className="w-2 h-2 rounded-full bg-[#1867FF] shrink-0" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Account
            </span>
            <span className="h-3.5 w-px bg-slate-200" />
            <span className="text-[13px] font-extrabold text-slate-900">{selectedAccount}</span>
            <ChevronDown
              size={14}
              className={`text-slate-400 ml-1 transition-transform duration-200 ${
                isAccountDropdownOpen ? 'rotate-180 text-[#1867FF]' : ''
              }`}
            />
          </button>

          {isAccountDropdownOpen && (
            <>
              <div
                className="fixed inset-0 z-30"
                onClick={() => setIsAccountDropdownOpen(false)}
              />
              <div className="absolute left-0 top-full mt-2 w-64 max-h-[440px] overflow-y-auto custom-scrollbar bg-white border border-slate-200 shadow-xl rounded-2xl p-1.5 z-40">
                <div className="px-3 py-1.5 text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400 border-b border-slate-100 mb-1">
                  Switch Account
                </div>
                {ACCOUNTS_LIST.map((acc) => {
                  const active = selectedAccount === acc;
                  return (
                    <button
                      key={acc}
                      type="button"
                      onClick={() => {
                        setSelectedAccount(acc);
                        setIsAccountDropdownOpen(false);
                        onShowToast?.(`Active account switched to ${acc}`, 'success');
                      }}
                      className={`w-full px-3 py-2 rounded-xl text-left text-[12.5px] font-bold flex items-center justify-between transition-colors cursor-pointer ${
                        active
                          ? 'bg-blue-50 text-[#1867FF]'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span>{acc}</span>
                      {active && <Check size={14} className="text-[#1867FF]" />}
                    </button>
                  );
                })}

                <div className="px-3 pt-2.5 pb-1.5 mt-1 text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400 border-t border-b border-slate-100 mb-1">
                  Platforms
                </div>
                {ACTIVE_APPLICATIONS.map((app) => (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => {
                      setIsAccountDropdownOpen(false);
                      handleCardClick(app);
                    }}
                    className="w-full px-3 py-2 rounded-xl text-left text-[12.5px] font-bold text-slate-700 hover:bg-blue-50/70 hover:text-[#1867FF] flex items-center justify-between transition-colors cursor-pointer"
                  >
                    <span className="truncate">{app.name}</span>
                    <ChevronRight size={13} className="text-slate-400 shrink-0" />
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Right Controls: Notification Bell + User Profile */}
        <div className="flex items-center gap-2.5 relative">
          <button
            type="button"
            aria-label="Notifications"
            onClick={() => setIsNotifOpen((v) => !v)}
            className="relative w-10 h-10 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
          >
            <Bell size={17} />
            <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" />
          </button>

          <button
            type="button"
            aria-label="Account profile"
            onClick={() => onShowToast?.(`Signed in as Komalpreet (${selectedAccount})`, 'info')}
            className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
          >
            <User size={17} />
          </button>

          {isNotifOpen && (
            <>
              <div className="fixed inset-0 z-30" onClick={() => setIsNotifOpen(false)} />
              <div className="absolute right-0 top-full mt-2 w-72 bg-white border border-slate-200 shadow-xl rounded-2xl p-3 z-40">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                  <span className="text-[12px] font-extrabold text-slate-900">Platform Updates</span>
                  <span className="text-[10.5px] font-bold text-[#1867FF]">10 Active</span>
                </div>
                <div className="space-y-2 text-[11.5px]">
                  <div className="p-2 rounded-xl bg-slate-50 text-slate-700">
                    <span className="font-bold text-slate-900">GeoBiz:</span> Auto Responder & Sentiment Analysis active across {selectedAccount}.
                  </div>
                  <div className="p-2 rounded-xl bg-slate-50 text-slate-700">
                    <span className="font-bold text-slate-900">Socionix:</span> Scheduled posts synced for connected outlets.
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </header>

      {/* Main Scrollable Content */}
      <div className="flex-1 overflow-y-auto custom-scrollbar px-5 sm:px-8 py-6">
        {activeNav === 'my-applications' && (
          <div className="max-w-[1320px] mx-auto">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h1 className="text-[12px] font-extrabold uppercase tracking-wider text-slate-800">
                Your Active Applications
              </h1>
              <span className="text-[11.5px] font-bold text-slate-400">
                {ACTIVE_APPLICATIONS.length} platforms enabled for {selectedAccount}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
              {ACTIVE_APPLICATIONS.map((app) => (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => handleCardClick(app)}
                  className="group text-left bg-white border border-slate-200/85 hover:border-blue-300 rounded-[18px] p-5 sm:p-6 shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-between min-h-[144px] cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="min-h-[32px] flex items-center">{app.logo}</div>
                    <ChevronRight
                      size={18}
                      strokeWidth={2.4}
                      className="text-slate-700 group-hover:text-[#1867FF] group-hover:translate-x-0.5 transition-all shrink-0"
                    />
                  </div>
                  <p className="text-[12.5px] font-medium text-slate-600 leading-relaxed">
                    {app.description}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeNav === 'account' && (
          <div className="max-w-[960px] mx-auto bg-white border border-slate-200/85 rounded-2xl p-6 shadow-2xs">
            <div className="flex items-center gap-3 mb-5 pb-4 border-b border-slate-100">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1867FF] flex items-center justify-center">
                <Building2 size={20} />
              </div>
              <div>
                <h2 className="text-[16px] font-black text-slate-900">Account Overview — {selectedAccount}</h2>
                <p className="text-[12px] text-slate-500 font-medium">
                  Active workspace configuration & subscribed Glocal360 suite modules
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
                <div className="text-[11px] font-extrabold uppercase text-slate-400">Account Code</div>
                <div className="text-[16px] font-black text-slate-900 mt-1">{selectedAccount}</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
                <div className="text-[11px] font-extrabold uppercase text-slate-400">Active Platforms</div>
                <div className="text-[16px] font-black text-slate-900 mt-1">10 Applications</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
                <div className="text-[11px] font-extrabold uppercase text-slate-400">Subscription Status</div>
                <div className="inline-flex items-center gap-1.5 text-[14px] font-black text-emerald-600 mt-1">
                  <ShieldCheck size={16} />
                  Enterprise Active
                </div>
              </div>
            </div>
          </div>
        )}

        {activeNav === 'agency-users' && (
          <div className="max-w-[1040px] mx-auto bg-white border border-slate-200/85 rounded-2xl shadow-2xs overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Users size={18} className="text-[#1867FF]" />
                <h2 className="text-[15.5px] font-black text-slate-900">Agency Users</h2>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-blue-50 text-[#1867FF] text-[11px] font-extrabold">
                {AGENCY_USERS.length} Members
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[13px]">
                <thead className="bg-slate-50 text-[11px] font-extrabold uppercase tracking-wider text-slate-500 border-b border-slate-200/70">
                  <tr>
                    <th className="px-6 py-3">User</th>
                    <th className="px-6 py-3">Role</th>
                    <th className="px-6 py-3">Assigned Accounts</th>
                    <th className="px-6 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {AGENCY_USERS.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50/70">
                      <td className="px-6 py-3.5">
                        <div className="font-bold text-slate-900">{u.name}</div>
                        <div className="text-[11.5px] text-slate-500">{u.email}</div>
                      </td>
                      <td className="px-6 py-3.5 font-semibold text-slate-700">{u.role}</td>
                      <td className="px-6 py-3.5 text-slate-600">{u.accounts}</td>
                      <td className="px-6 py-3.5">
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70 text-[11px] font-bold">
                          {u.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeNav === 'master' && (
          <div className="max-w-[1040px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
            {MASTER_RECORDS.map((rec) => (
              <div
                key={rec.id}
                className="bg-white border border-slate-200/85 rounded-2xl p-5 shadow-2xs flex items-start justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1867FF] flex items-center justify-center shrink-0">
                    <Layers size={18} />
                  </div>
                  <div>
                    <h3 className="text-[14px] font-extrabold text-slate-900">{rec.title}</h3>
                    <p className="text-[12.5px] font-semibold text-slate-600 mt-0.5">{rec.count}</p>
                    <span className="text-[11px] text-slate-400 mt-1 block">Updated {rec.updated}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeNav === 'activity-logs' && (
          <div className="max-w-[1040px] mx-auto bg-white border border-slate-200/85 rounded-2xl p-6 shadow-2xs">
            <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-slate-100">
              <ClipboardList size={18} className="text-[#1867FF]" />
              <h2 className="text-[15.5px] font-black text-slate-900">Suite Activity Logs</h2>
            </div>
            <div className="space-y-3">
              {[
                { app: 'GeoBiz', action: 'Updated Auto Responder AI & Manual settings for Store #14390', time: 'Just now' },
                { app: 'Socionix', action: 'Published 6 multi-outlet posts across Facebook & Instagram', time: '2 hours ago' },
                { app: 'BAM', action: 'Added new festive campaign creatives to central repository', time: 'Yesterday' },
                { app: 'Mint360', action: 'Synced 42 showroom inquiry leads for Bajaj & Triumph dealers', time: '2 days ago' },
              ].map((log, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/60 flex items-center justify-between gap-3"
                >
                  <div>
                    <span className="inline-block px-2 py-0.5 rounded-md bg-blue-50 text-[#1867FF] text-[10.5px] font-extrabold mr-2">
                      {log.app}
                    </span>
                    <span className="text-[12.5px] font-semibold text-slate-800">{log.action}</span>
                  </div>
                  <span className="text-[11px] font-bold text-slate-400 shrink-0">{log.time}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Preview Modal for companion modules not yet expanded into full standalone views */}
      <AnimatePresence>
        {previewApp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 backdrop-blur-[2px]"
              onClick={() => setPreviewApp(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              className="relative z-10 w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-2xl p-6"
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>{previewApp.logo}</div>
                <button
                  type="button"
                  onClick={() => setPreviewApp(null)}
                  className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/70 text-emerald-700 text-[11px] font-extrabold mb-3">
                <Globe size={12} />
                <span>{previewApp.category} • {selectedAccount}</span>
              </div>
              <p className="text-[13px] text-slate-600 leading-relaxed mb-5">
                {previewApp.description}
              </p>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 text-[12px] text-slate-600 flex items-center gap-2.5 mb-5">
                <Sparkles size={16} className="text-[#1867FF] shrink-0" />
                <span>
                  Connected to your <strong>{selectedAccount}</strong> organization workspace.
                </span>
              </div>
              <div className="flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setPreviewApp(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-[12px] font-extrabold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onShowToast?.(`${previewApp.name} workspace is synced for ${selectedAccount}`, 'success');
                    setPreviewApp(null);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1867FF] text-white text-[12px] font-extrabold hover:bg-[#0E57E8] cursor-pointer"
                >
                  <ExternalLink size={13} />
                  Open {previewApp.name}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
