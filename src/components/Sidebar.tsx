import { useState, useRef, useEffect, type ComponentType } from 'react';
import { 
  Clock, 
  CalendarCheck, 
  ChevronDown, 
  ChevronLeft, 
  ChevronRight, 
  Settings, 
  LayoutGrid, 
  Check, 
  Calendar, 
  UserCog, 
  FileText, 
  List,
  Database,
  Lightbulb,
  Languages,
  Image,
  SlidersHorizontal,
  Home,
  Box,
  MessageSquare,
  Upload,
  FileSearch,
  Repeat,
  FolderOpen,
  ChevronUp,
  Search,
  GraduationCap,
  BarChart2,
  X,
  Users,
  Building2,
  FilePlus2
} from 'lucide-react';
import type { GlocalNavTab } from './GlocalHomeView';

import { motion, AnimatePresence } from 'motion/react';

// Custom icons matching the platform logos in the user's shared image
const GlocalHomeIcon = ({ className = 'w-5 h-5 shrink-0' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.5" className={`${className} text-text-primary`}>
    <circle cx="12" cy="10" r="5" stroke="currentColor" />
    <path d="M6 14c0 3 2.7 5 6 5s6-2 6-5" stroke="#FF5A1F" strokeLinecap="round" />
  </svg>
);

const BamIcon = ({ className = 'w-5 h-5 shrink-0' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={`${className} text-text-primary`}>
    <path d="M6 3h6.5c2.2 0 3.8 1.2 3.8 3.2 0 1.5-.8 2.5-2 2.8 1.4.3 2.2 1.3 2.2 3 0 2.2-1.6 3.5-4 3.5H6V3zm3.5 3v3.5h2.5c.8 0 1.2-.4 1.2-1.8 0-1.2-.4-1.7-1.2-1.7H9.5zm0 6.5v3.5h3c.8 0 1.2-.4 1.2-1.8 0-1.2-.4-1.7-1.2-1.7h-3z" />
  </svg>
);

const Mint360Icon = ({ className = 'w-5 h-5 shrink-0' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.5" className={className}>
    <path d="M12 3L5 10l7 7 7-7-7-7z" stroke="#F59E0B" />
    <path d="M12 7l4 4-4 4-4-4 4-4z" fill="#F59E0B" />
  </svg>
);

const ContentXIcon = ({ className = 'w-5 h-5 shrink-0' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" className={`${className} text-text-primary`}>
    <rect x="7" y="7" width="12" height="12" rx="2" stroke="currentColor" />
    <path d="M3 14l3.5-3.5L10 14" stroke="#FF5A1F" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const SocionixIcon = ({ className = 'w-5 h-5 shrink-0' }: { className?: string }) => (
  <svg viewBox="0 0 100 100" fill="#FF5A1F" className={className}>
    <circle cx="50" cy="15" r="7"/>
    <circle cx="75" cy="25" r="6"/>
    <circle cx="85" cy="50" r="7"/>
    <circle cx="75" cy="75" r="6"/>
    <circle cx="50" cy="85" r="7"/>
    <circle cx="25" cy="75" r="6"/>
    <circle cx="15" cy="50" r="7"/>
    <circle cx="25" cy="25" r="6"/>

    <circle cx="50" cy="30" r="6"/>
    <circle cx="70" cy="50" r="6"/>
    <circle cx="50" cy="70" r="6"/>
    <circle cx="30" cy="50" r="6"/>
    
    <path d="M50 15 L50 30 M75 25 L64 36 M85 50 L70 50 M75 75 L64 64 M50 85 L50 70 M25 75 L36 64 M15 50 L30 50 M25 25 L36 36" stroke="#FF5A1F" strokeWidth="4" strokeLinecap="round"/>
  </svg>
);

const GeoBizIcon = ({ className = 'w-5 h-5 shrink-0' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.5" className={className}>
    <circle cx="12" cy="9" r="4" stroke="#FF5A1F" />
    <path d="M12 13c-3.3 0-6 2.7-6 6h12c0-3.3-2.7-6-6-6z" stroke="currentColor" />
  </svg>
);

const TrendVizorIcon = ({ className = 'w-5 h-5 shrink-0' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.5" className={`${className} text-text-primary`}>
    <path d="M6 18V8h6" stroke="currentColor" strokeLinecap="round" />
    <path d="M11 13l6-6m0 0h-4m4 0v4" stroke="#FF5A1F" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CampnexIcon = ({ className = 'w-5 h-5 shrink-0' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#FF5A1F" strokeWidth="2.5" className={className}>
    <path d="M5 5l14 14 M19 5L5 19 M12 5v14 M5 12h14" strokeLinecap="round" />
  </svg>
);

const SocionixLogo = ({ collapsed, scale = 1 }: { collapsed?: boolean, scale?: number }) => (
  <div 
    className={`flex items-center justify-center transition-all ${collapsed ? 'w-fit mx-auto' : ''}`} 
    style={{ transform: `scale(${scale})`, transformOrigin: 'left center' }}
  >
    {!collapsed && (
      <span className="text-[20px] font-normal bg-gradient-to-r from-slate-900 via-slate-800 to-slate-600 bg-clip-text text-transparent tracking-tight leading-none mr-[1.5px]">
        S
      </span>
    )}
    <div className={`relative ${collapsed ? 'w-8 h-8' : 'w-[20px] h-[20px] mx-[1px]'} text-[#FF5A1F] hover:rotate-12 transition-transform duration-500 shrink-0`}>
      <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full filter drop-shadow-[0_2px_6px_rgba(255,90,31,0.3)]">
        <circle cx="50" cy="15" r="5"/>
        <circle cx="75" cy="25" r="4"/>
        <circle cx="85" cy="50" r="5"/>
        <circle cx="75" cy="75" r="4"/>
        <circle cx="50" cy="85" r="5"/>
        <circle cx="25" cy="75" r="4"/>
        <circle cx="15" cy="50" r="5"/>
        <circle cx="25" cy="25" r="4"/>

        <circle cx="50" cy="30" r="4"/>
        <circle cx="64" cy="36" r="3"/>
        <circle cx="70" cy="50" r="4"/>
        <circle cx="64" cy="64" r="3"/>
        <circle cx="50" cy="70" r="4"/>
        <circle cx="36" cy="64" r="3"/>
        <circle cx="30" cy="50" r="4"/>
        <circle cx="36" cy="36" r="3"/>
        
        <path d="M50 15 L50 30 M75 25 L64 36 M85 50 L70 50 M75 75 L64 64 M50 85 L50 70 M25 75 L36 64 M15 50 L30 50 M25 25 L36 36" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
    </div>
    {!collapsed && (
      <span className="text-[20px] font-normal bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent tracking-[-0.02em] leading-none">
        CIONIX
      </span>
    )}
  </div>
);

const BamLogo = ({ collapsed }: { collapsed?: boolean }) => (
  <div className={`flex items-center transition-all ${collapsed ? 'w-fit mx-auto' : 'justify-start'}`}>
    <div className="flex items-center gap-1.5 font-sans">
      <div className="relative font-normal text-[20px] tracking-tight leading-none select-none flex items-center">
        {/* The B has a small left vertical bar in orange */}
        <span className="relative text-text-primary pl-1.5">
          <span className="absolute left-0 top-0.5 bottom-0.5 w-[3px] bg-[#FF5A1F] rounded-full" />
          B
        </span>
        {!collapsed && <span className="text-text-primary ml-0.5">AM</span>}
      </div>
    </div>
  </div>
);

const Mint360Logo = ({ collapsed }: { collapsed?: boolean }) => (
  <div className={`flex items-center transition-all ${collapsed ? 'w-fit mx-auto' : 'justify-start'}`}>
    <div className="flex items-center gap-2 select-none">
      <div className="relative w-8 h-8 flex items-center justify-center shrink-0">
        <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8 filter drop-shadow-[0_2px_6px_rgba(255,90,31,0.25)]">
          <path d="M12 2L15.5 8.5L22 12L15.5 15.5L12 22L8.5 15.5L2 12L8.5 8.5L12 2Z" fill="#FF5A1F" />
          <path d="M12 6L14 10.5L18 12L14 13.5L12 18L10 13.5L6 12L10 10.5L12 6Z" fill="#FF8459" />
        </svg>
      </div>
      {!collapsed && (
        <span className="text-[20px] font-normal text-text-primary tracking-tight leading-none">
          MINT<span className="text-primary font-normal">360</span>
        </span>
      )}
    </div>
  </div>
);

const platformWordmarks: Record<string, { first: string; accent: string; spaced?: boolean; Icon: ComponentType<{ className?: string }> }> = {
  'glocal home': { first: 'GLOCAL', accent: 'HOME', spaced: true, Icon: GlocalHomeIcon },
  'contentx': { first: 'CONTENT', accent: 'X', Icon: ContentXIcon },
  'geobiz': { first: 'GEO', accent: 'BIZ', Icon: GeoBizIcon },
  'trendvizor': { first: 'TREND', accent: 'VIZOR', Icon: TrendVizorIcon },
  'campnex': { first: 'CAMP', accent: 'NEX', Icon: CampnexIcon }
};

const GlocalLogo = ({ collapsed }: { collapsed?: boolean }) => (
  <div className={`flex items-center transition-all ${collapsed ? 'w-fit mx-auto' : 'justify-start'}`}>
    {collapsed ? (
      <GlocalHomeIcon className="w-7 h-7 shrink-0" />
    ) : (
      <div className="relative inline-flex items-center select-none pt-2">
        <svg
          viewBox="0 0 38 14"
          fill="none"
          className="absolute -top-0.5 left-[19px] w-7 h-3 pointer-events-none"
        >
          <path
            d="M3 12C9 2 29 2 35 12"
            stroke="#FF5A1F"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
        <span className="text-[20px] font-normal tracking-tight text-text-primary leading-none">
          Glocal
        </span>
      </div>
    )}
  </div>
);

export const PlatformBrandLogo = ({ workspace, collapsed }: { workspace: string; collapsed?: boolean }) => {
  const key = workspace.toLowerCase();
  if (key === 'glocal home') return <GlocalLogo collapsed={collapsed} />;
  if (key === 'bam') return <BamLogo collapsed={collapsed} />;
  if (key === 'mint360' || key === 'mint-360') return <Mint360Logo collapsed={collapsed} />;
  if (key === 'socionix') return <SocionixLogo collapsed={collapsed} scale={1.05} />;

  const entry = platformWordmarks[key];
  if (!entry) return <SocionixLogo collapsed={collapsed} scale={1.05} />;

  const { first, accent, spaced, Icon } = entry;
  return (
    <div className={`flex items-center transition-all ${collapsed ? 'w-fit mx-auto' : 'justify-start'}`}>
      <div className="flex items-center gap-2 select-none">
        <div className="flex items-center justify-center w-8 h-8 shrink-0">
          <Icon className="w-7 h-7 shrink-0" />
        </div>
        {!collapsed && (
          <span className="text-[20px] font-normal tracking-tight leading-none">
            <span className="text-text-primary">{first}</span>
            <span className={`text-[#FF5A1F] ${spaced ? 'ml-1.5' : 'ml-0.5'}`}>{accent}</span>
          </span>
        )}
      </div>
    </div>
  );
};

const bamMenuItems = [
  { id: 'repository', label: 'Repository', icon: Database },
  { id: 'creative-approval', label: 'Creative Approval', icon: Lightbulb },
  { id: 'translation', label: 'Translation', icon: Languages },
  { id: 'image-editor', label: 'Image Editor', icon: Image }
] as const;

type BamMenuTabId = typeof bamMenuItems[number]['id'];

const bamMenuByRole = {
  publisher: ['repository', 'creative-approval', 'translation', 'image-editor'],
  editor: ['repository', 'creative-approval', 'translation', 'image-editor'],
  superadmin: ['repository', 'creative-approval', 'translation', 'image-editor']
} as const;

export function Sidebar({ 
  activeId, 
  setActiveId,
  selectedWorkspace,
  setSelectedWorkspace,
  activeBamTab,
  setActiveBamTab,
  activeMint360Tab = 'dashboard',
  setActiveMint360Tab,
  activeGlocalTab = 'my-applications',
  setActiveGlocalTab,
  userProfile,
  setUserProfile,
  mobileOpen = false,
  onCloseMobile
}: { 
  activeId: 'recent' | 'calendar' | 'accounts' | 'reports' | 'competitors' | 'approvals' | 'activity-logs' | 'learning'; 
  setActiveId: (id: 'recent' | 'calendar' | 'accounts' | 'reports' | 'competitors' | 'approvals' | 'activity-logs' | 'learning') => void; 
  selectedWorkspace: string;
  setSelectedWorkspace: (workspace: string) => void;
  activeBamTab: 'repository' | 'creative-approval' | 'translation' | 'image-editor';
  setActiveBamTab: (tab: 'repository' | 'creative-approval' | 'translation' | 'image-editor') => void;
  activeMint360Tab?: 'dashboard' | 'leads' | 'followups' | 'settings' | 'lead-listing' | 'open-leads';
  setActiveMint360Tab?: (tab: 'dashboard' | 'leads' | 'followups' | 'settings' | 'lead-listing' | 'open-leads') => void;
  activeGlocalTab?: GlocalNavTab;
  setActiveGlocalTab?: (tab: GlocalNavTab) => void;
  userProfile: 'publisher' | 'editor' | 'superadmin';
  setUserProfile: (profile: 'publisher' | 'editor' | 'superadmin') => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}) {
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isMint360SettingsOpen, setIsMint360SettingsOpen] = useState(true);
  const [isGlocalMasterOpen, setIsGlocalMasterOpen] = useState(false);
  const isGlocalMasterActive =
    activeGlocalTab === 'master' ||
    activeGlocalTab === 'masters' ||
    activeGlocalTab === 'dealer-master' ||
    activeGlocalTab === 'product-master';

  useEffect(() => {
    if (isGlocalMasterActive) {
      setIsGlocalMasterOpen(true);
    }
  }, [isGlocalMasterActive]);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const mql = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => {
      setIsDesktop(e.matches);
      if (e.matches && onCloseMobile) onCloseMobile();
    };
    setIsDesktop(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [onCloseMobile]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || isDesktop) {
      if (dialog?.open) dialog.close();
      return;
    }
    if (mobileOpen && !dialog.open) {
      dialog.showModal();
    } else if (!mobileOpen && dialog.open) {
      dialog.close();
    }
  }, [mobileOpen, isDesktop]);

  const effectiveCollapsed = isDesktop && isCollapsed;

  const profileDetails = {
    publisher: {
      name: 'Komalpreet',
      role: 'Publisher',
      email: 'publisher@adglobal.com',
      avatarColor: 'from-primary to-indigo-500',
      initials: 'P'
    },
    editor: {
      name: 'Komalpreet',
      role: 'Editor',
      email: 'editor@adglobal.com',
      avatarColor: 'from-emerald-500 to-teal-600',
      initials: 'E'
    },
    superadmin: {
      name: 'Komalpreet',
      role: 'Superadmin',
      email: 'superadmin@adglobal.com',
      avatarColor: 'from-amber-500 to-orange-600',
      initials: 'S'
    }
  };

  const allMenuItems = [
    { id: 'recent', label: 'Dashboard', icon: Clock },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'accounts', label: 'Accounts', icon: UserCog },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'competitors', label: 'Competitors', icon: BarChart2 },
    { id: 'approvals', label: 'Approvals', icon: CalendarCheck },
    { id: 'activity-logs', label: 'Activity Logs', icon: List }
  ] as const;

  type MenuTabId = typeof allMenuItems[number]['id'];

  const menuByRole: Record<'publisher' | 'editor' | 'superadmin', readonly MenuTabId[]> = {
    publisher: ['recent', 'approvals'],
    editor: ['recent', 'approvals'],
    superadmin: ['recent', 'calendar', 'accounts', 'reports', 'competitors', 'approvals', 'activity-logs']
  };

  const platforms = [
    { id: 'glocal-home', name: 'Glocal Home', icon: GlocalHomeIcon, launchable: true },
    { id: 'bam', name: 'BAM', icon: BamIcon, launchable: true },
    { id: 'trend-vizor', name: 'TrendVizor', icon: TrendVizorIcon, launchable: true },
    { id: 'sales-connect', name: 'Sales CONNECT', icon: Box, launchable: false },
    { id: 'socionix', name: 'Socionix', icon: SocionixIcon, launchable: true },
    { id: 'content-x', name: 'contentX', icon: ContentXIcon, launchable: false },
    { id: 'geo-biz', name: 'GeoBiz', icon: GeoBizIcon, launchable: true },
    { id: 'vizorex', name: 'VIZOREX', icon: Image, launchable: false },
    { id: 'campnex', name: 'campnex', icon: CampnexIcon, launchable: true },
    { id: 'mint-360', name: 'Mint360', icon: Mint360Icon, launchable: true },
    { id: 'web-scan', name: 'Web - Scan', icon: FileSearch, launchable: false },
  ];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelectWorkspace = (name: string) => {
    const target = platforms.find(p => p.name === name);
    setSelectedWorkspace(target && !target.launchable ? 'Glocal Home' : name);
    if (name.toLowerCase() !== 'socionix' && (activeId === 'learning' || activeId === 'competitors')) {
      setActiveId('recent');
    }
    setIsProfileMenuOpen(false);
    setIsDropdownOpen(false);
    onCloseMobile?.();
  };

  const handleSelectNav = (tabId: Parameters<typeof setActiveId>[0]) => {
    setActiveId(tabId);
    onCloseMobile?.();
  };

  const SelectedIcon = platforms.find(p => p.name.toLowerCase() === selectedWorkspace.toLowerCase())?.icon || SocionixIcon;
  const collapsed = effectiveCollapsed;

  const sidebarContent = (
    <>
      {/* Collapse Button (Desktop) */}
      {isDesktop && (
        <button 
          type="button"
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3.5 top-9 flex h-7 w-7 items-center justify-center rounded-full border border-border-default bg-bg-surface text-text-tertiary hover:text-text-secondary shadow-md hover:bg-bg-surface-secondary z-10 transition-all hover:scale-110 cursor-pointer"
        >
          {isCollapsed ? <ChevronRight size={14} strokeWidth={2.5} /> : <ChevronLeft size={14} strokeWidth={2.5} />}
        </button>
      )}

      {/* 1. Dynamic Platform Logo Header */}
      <div className={`px-4.5 mb-5 shrink-0 flex items-center ${collapsed ? 'justify-center' : 'justify-between'}`}>
        <div
          onClick={() => selectedWorkspace !== 'Glocal Home' && handleSelectWorkspace('Glocal Home')}
          className={selectedWorkspace !== 'Glocal Home' ? 'cursor-pointer' : ''}
          title={selectedWorkspace !== 'Glocal Home' ? 'Back to Glocal Home' : undefined}
        >
          <PlatformBrandLogo workspace={selectedWorkspace} collapsed={collapsed} />
        </div>
        {!isDesktop && (
          <button
            type="button"
            autoFocus
            aria-label="Close navigation menu"
            onClick={() => onCloseMobile?.()}
            className="w-11 h-11 -mr-2 flex items-center justify-center rounded-xl text-text-secondary hover:text-text-primary hover:bg-bg-surface-secondary transition-colors cursor-pointer shrink-0"
          >
            <X size={20} />
          </button>
        )}
      </div>

      {/* 2. Top-of-SideNav Switch Platform Dropdown (in platform workspaces) */}
      {selectedWorkspace !== 'Glocal Home' && (
        <div className="px-3 mb-4 shrink-0 relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className={`flex items-center ${
              isCollapsed
                ? 'justify-center w-12 h-12 mx-auto rounded-full'
                : 'justify-between w-full h-[50px] px-4 rounded-xl'
            } bg-bg-surface border border-border-default hover:border-border-emphasis hover:bg-bg-surface-secondary/40 outline-none transition-all shadow-sm group cursor-pointer`}
          >
            {isCollapsed ? (
              <SelectedIcon />
            ) : (
              <>
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="scale-95 inline-block shrink-0"><SelectedIcon /></span>
                  <span className="text-[14px] font-normal text-text-primary leading-tight truncate">
                    {selectedWorkspace}
                  </span>
                </div>
                <ChevronDown size={16} className={`text-text-tertiary group-hover:text-text-secondary transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </>
            )}
          </button>

          <AnimatePresence>
            {isDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                className={`absolute bg-bg-surface border border-border-default shadow-2xl rounded-xl py-1 z-50 overflow-hidden flex flex-col ${
                  isCollapsed
                    ? 'left-full top-0 ml-3.5 w-56'
                    : 'top-full left-3 right-3 mt-1.5'
                }`}
              >
                <div className="max-h-[320px] overflow-y-auto custom-scrollbar flex flex-col">
                  {platforms.map(platform => {
                    const Icon = platform.icon;
                    const isSelected = selectedWorkspace.toLowerCase() === platform.name.toLowerCase();
                    return (
                      <div key={platform.id} className="flex flex-col w-full">
                        <button
                          type="button"
                          onClick={() => handleSelectWorkspace(platform.name)}
                          className={`flex items-center gap-3 px-4 py-2.5 w-full text-[13px] font-normal transition-all text-left cursor-pointer ${
                            isSelected
                              ? 'bg-primary-container/60 text-primary'
                              : 'text-text-secondary hover:bg-bg-surface-secondary hover:text-text-primary'
                          }`}
                        >
                          <Icon />
                          <span className="flex-1 truncate">{platform.name}</span>
                          {isSelected && <Check className="w-4 h-4 text-primary shrink-0" strokeWidth={2.5} />}
                        </button>
                        <div className="border-b border-border-default/80 last:hidden" />
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* 2. Navigation Links */}
      <div className="flex flex-col gap-2 px-2.5 flex-1 overflow-y-auto custom-scrollbar">
        {selectedWorkspace === 'BAM' ? (
          bamMenuByRole[userProfile].map((tabId) => {
            const item = bamMenuItems.find(i => i.id === tabId);
            if (!item) return null;
            const IconComponent = item.icon;
            const isActive = activeBamTab === tabId;

            return (
              <button
                key={tabId}
                type="button"
                onClick={() => {
                  setActiveBamTab(tabId);
                  onCloseMobile?.();
                }}
                className={`relative flex items-center group ${
                  isCollapsed 
                    ? 'justify-center w-12 h-12 mx-auto rounded-full' 
                    : 'w-full px-5 h-12 rounded-[14px] gap-3.5'
                } transition-all duration-200 outline-none shrink-0 cursor-pointer ${
                  isActive 
                    ? 'bg-primary-container/70 text-primary border border-primary/20 shadow-sm shadow-primary/5' 
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg-surface-secondary border border-transparent'
                }`}
              >
                {isActive && (
                  <span className="absolute left-0 top-0 bottom-0 w-[4px] bg-primary rounded-r-full" />
                )}

                <IconComponent 
                  size={20} 
                  strokeWidth={isActive ? 2.5 : 2} 
                  className={`transition-transform duration-200 group-hover:scale-110 shrink-0 ${
                    isActive ? 'text-primary-light' : 'text-text-tertiary group-hover:text-text-secondary'
                  }`} 
                />
                
                <AnimatePresence mode="wait">
                  {!isCollapsed && (
                    <motion.span 
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      className={`text-[13px] whitespace-nowrap overflow-hidden tracking-wide ${
                        isActive ? 'font-normal' : 'font-normal'
                      }`}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>

                {isCollapsed && (
                  <div className="absolute left-[58px] top-1/2 -translate-y-1/2 bg-slate-900 text-white text-[12px] font-normal px-3 py-1.5 rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 shadow-lg pointer-events-none z-50 whitespace-nowrap select-none">
                    {item.label}
                    <div className="absolute -left-1 top-1/2 -translate-y-1/2 border-r-[4px] border-r-slate-900 border-y-[4px] border-y-transparent" />
                  </div>
                )}
              </button>
            );
          })
        ) : selectedWorkspace === 'TrendVizor' ? (
          [
            { id: 'recent', label: 'Live Creatives', icon: SlidersHorizontal }
          ].map((item) => {
            const isActive = activeId === item.id;
            const IconComponent = item.icon;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveId(item.id as any);
                  onCloseMobile?.();
                }}
                className={`relative flex items-center group ${
                  isCollapsed 
                    ? 'justify-center w-12 h-12 mx-auto rounded-full' 
                    : 'w-full px-5 h-12 rounded-[14px] gap-3.5'
                } transition-all duration-200 outline-none shrink-0 cursor-pointer ${
                  isActive 
                    ? 'bg-primary-container/70 text-primary border border-primary/20 shadow-sm shadow-primary/5' 
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg-surface-secondary border border-transparent'
                }`}
              >
                {isActive && (
                  <span className="absolute left-0 top-0 bottom-0 w-[4px] bg-primary rounded-r-full" />
                )}

                <IconComponent 
                  size={20} 
                  strokeWidth={isActive ? 2.5 : 2} 
                  className={`transition-transform duration-200 group-hover:scale-110 shrink-0 ${
                    isActive ? 'text-primary-light' : 'text-text-tertiary group-hover:text-text-secondary'
                  }`} 
                />
                
                <AnimatePresence mode="wait">
                  {!isCollapsed && (
                    <motion.span 
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      className={`text-[13px] whitespace-nowrap overflow-hidden tracking-wide ${
                        isActive ? 'font-normal' : 'font-normal'
                      }`}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>

                {isCollapsed && (
                  <div className="absolute left-[58px] top-1/2 -translate-y-1/2 bg-slate-900 text-white text-[12px] font-normal px-3 py-1.5 rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 shadow-lg pointer-events-none z-50 whitespace-nowrap select-none">
                    {item.label}
                    <div className="absolute -left-1 top-1/2 -translate-y-1/2 border-r-[4px] border-r-slate-900 border-y-[4px] border-y-transparent" />
                  </div>
                )}
              </button>
            );
          })
        ) : selectedWorkspace.toLowerCase() === 'campnex' ? (
          [
            { id: 'recent', label: 'Ad Library', icon: Search }
          ].map((item) => {
            const isActive = true;
            const IconComponent = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveId(item.id as any);
                  onCloseMobile?.();
                }}
                title={isCollapsed ? item.label : undefined}
                className={`relative flex items-center group ${
                  isCollapsed
                    ? 'justify-center w-12 h-12 mx-auto rounded-full'
                    : 'w-full px-5 h-12 rounded-[14px] gap-3.5'
                } transition-all duration-200 outline-none shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-primary-container/70 text-primary border border-primary/20 shadow-sm shadow-primary/5'
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg-surface-secondary border border-transparent'
                }`}
              >
                {isActive && (
                  <span className="absolute left-0 top-0 bottom-0 w-[4px] bg-primary rounded-r-full" />
                )}

                <IconComponent 
                  size={20} 
                  strokeWidth={2.5} 
                  className="transition-transform duration-200 group-hover:scale-110 shrink-0 text-primary-light" 
                />
                
                <AnimatePresence mode="wait">
                  {!isCollapsed && (
                    <motion.span 
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      className="text-[13px] whitespace-nowrap overflow-hidden tracking-wide font-normal"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>

                {isCollapsed && (
                  <div className="absolute left-[58px] top-1/2 -translate-y-1/2 bg-slate-900 text-white text-[12px] font-normal px-3 py-1.5 rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 shadow-lg pointer-events-none z-50 whitespace-nowrap select-none">
                    {item.label}
                    <div className="absolute -left-1 top-1/2 -translate-y-1/2 border-r-[4px] border-r-slate-900 border-y-[4px] border-y-transparent" />
                  </div>
                )}
              </button>
            );
          })
        ) : selectedWorkspace === 'GeoBiz' ? (
          [
            { id: 'recent', label: 'Dashboard', icon: Home },
            { id: 'geobiz-keywords', label: 'Keyword Tracker', icon: Search },
            { id: 'geobiz-status', label: 'Status', icon: Box },
            { id: 'geobiz-reviews', label: 'Reviews', icon: MessageSquare },
            { id: 'geobiz-updates', label: 'Updates', icon: Upload },
            { id: 'geobiz-audit', label: 'Audit', icon: FileSearch }
          ].map((item) => {
            const isActive = (activeId as string) === item.id || (item.id === 'recent' && (activeId === 'recent' || (activeId as string) === 'geobiz-dashboard'));
            const IconComponent = item.icon;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveId(item.id as any);
                  onCloseMobile?.();
                }}
                className={`relative flex items-center group ${
                  isCollapsed 
                    ? 'justify-center w-12 h-12 mx-auto rounded-full' 
                    : 'w-full px-5 h-12 rounded-[14px] gap-3.5'
                } transition-all duration-200 outline-none shrink-0 cursor-pointer ${
                  isActive 
                    ? 'bg-primary-container/70 text-primary border border-primary/20 shadow-sm shadow-primary/5' 
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg-surface-secondary border border-transparent'
                }`}
              >
                {isActive && (
                  <span className="absolute left-0 top-0 bottom-0 w-[4px] bg-primary rounded-r-full" />
                )}

                <IconComponent 
                  size={20} 
                  strokeWidth={isActive ? 2.5 : 2} 
                  className={`transition-transform duration-200 group-hover:scale-110 shrink-0 ${
                    isActive ? 'text-primary-light' : 'text-text-tertiary group-hover:text-text-secondary'
                  }`} 
                />
                
                <AnimatePresence mode="wait">
                  {!isCollapsed && (
                    <motion.span 
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      className={`text-[13px] whitespace-nowrap overflow-hidden tracking-wide ${
                        isActive ? 'font-normal' : 'font-normal'
                      }`}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>

                {isCollapsed && (
                  <div className="absolute left-[58px] top-1/2 -translate-y-1/2 bg-slate-900 text-white text-[12px] font-normal px-3 py-1.5 rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 shadow-lg pointer-events-none z-50 whitespace-nowrap select-none">
                    {item.label}
                    <div className="absolute -left-1 top-1/2 -translate-y-1/2 border-r-[4px] border-r-slate-900 border-y-[4px] border-y-transparent" />
                  </div>
                )}
              </button>
            );
          })
        ) : selectedWorkspace === 'Mint360' || selectedWorkspace === 'mint-360' ? (
          [
            { id: 'dashboard', label: 'Dashboard', icon: Home },
            { id: 'leads', label: 'Leads', icon: FileText },
            { id: 'settings', label: 'Settings', icon: Settings, isExpandable: true },
          ].map((item) => {
            const isActive = activeMint360Tab === item.id;
            const IconComponent = item.icon;

            if (item.isExpandable) {
              const isSubActive = activeMint360Tab === 'lead-listing';
              const isParentActive = isActive || isSubActive;
              return (
                <div key={item.id} className="flex flex-col gap-1 w-full">
                  <button
                    type="button"
                    onClick={() => setIsMint360SettingsOpen(!isMint360SettingsOpen)}
                    className={`relative flex items-center group ${
                      isCollapsed 
                        ? 'justify-center w-12 h-12 mx-auto rounded-full' 
                        : 'w-full px-5 h-12 rounded-[14px] gap-3.5 justify-between'
                    } transition-all duration-200 outline-none shrink-0 cursor-pointer ${
                      isParentActive 
                        ? 'bg-primary-container/70 text-primary border border-primary/20 shadow-sm shadow-primary/5' 
                        : 'text-text-secondary hover:text-text-primary hover:bg-bg-surface-secondary border border-transparent'
                    }`}
                  >
                    {isParentActive && (
                      <span className="absolute left-0 top-0 bottom-0 w-[4px] bg-primary rounded-r-full" />
                    )}

                    <div className="flex items-center gap-3.5 min-w-0">
                      <IconComponent 
                        size={20} 
                        strokeWidth={isParentActive ? 2.5 : 2} 
                        className={`transition-transform duration-200 group-hover:scale-110 shrink-0 ${
                          isParentActive ? 'text-primary-light' : 'text-text-tertiary group-hover:text-text-secondary'
                        }`} 
                      />
                      {!isCollapsed && (
                        <span className={`text-[13px] whitespace-nowrap overflow-hidden tracking-wide ${isParentActive ? 'font-normal' : 'font-normal'}`}>
                          {item.label}
                        </span>
                      )}
                    </div>
                    {!isCollapsed && (
                      <ChevronUp size={14} className={`text-text-tertiary transition-transform duration-200 ${isMint360SettingsOpen ? '' : 'rotate-180'}`} />
                    )}
                  </button>

                  {!isCollapsed && isMint360SettingsOpen && (
                    <div className="my-0.5 pl-6 pr-1 flex flex-col gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveMint360Tab && setActiveMint360Tab('lead-listing');
                          onCloseMobile?.();
                        }}
                        className={`w-full py-2.5 px-4 rounded-xl text-[13px] transition-all cursor-pointer text-left flex items-center justify-between ${
                          activeMint360Tab === 'lead-listing'
                            ? 'bg-primary-container/60 text-primary font-normal border border-primary/20 shadow-2xs'
                            : 'text-text-secondary hover:text-text-primary hover:bg-bg-surface-secondary font-normal'
                        }`}
                      >
                        <span>Lead Listing</span>
                        {activeMint360Tab === 'lead-listing' && <Check size={14} className="text-primary shrink-0" strokeWidth={2.5} />}
                      </button>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveMint360Tab && setActiveMint360Tab(item.id as any);
                  onCloseMobile?.();
                }}
                className={`relative flex items-center group ${
                  isCollapsed 
                    ? 'justify-center w-12 h-12 mx-auto rounded-full' 
                    : 'w-full px-5 h-12 rounded-[14px] gap-3.5'
                } transition-all duration-200 outline-none shrink-0 cursor-pointer ${
                  isActive 
                    ? 'bg-primary-container/70 text-primary border border-primary/20 shadow-sm shadow-primary/5' 
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg-surface-secondary border border-transparent'
                }`}
              >
                {isActive && (
                  <span className="absolute left-0 top-0 bottom-0 w-[4px] bg-primary rounded-r-full" />
                )}

                <IconComponent 
                  size={20} 
                  strokeWidth={isActive ? 2.5 : 2} 
                  className={`transition-transform duration-200 group-hover:scale-110 shrink-0 ${
                    isActive ? 'text-primary-light' : 'text-text-tertiary group-hover:text-text-secondary'
                  }`} 
                />
                
                <AnimatePresence mode="wait">
                  {!isCollapsed && (
                    <motion.span 
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      className={`text-[13px] whitespace-nowrap overflow-hidden tracking-wide ${
                        isActive ? 'font-normal' : 'font-normal'
                      }`}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>

                {isCollapsed && (
                  <div className="absolute left-[58px] top-1/2 -translate-y-1/2 bg-slate-900 text-white text-[12px] font-normal px-3 py-1.5 rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 shadow-lg pointer-events-none z-50 whitespace-nowrap select-none">
                    {item.label}
                    <div className="absolute -left-1 top-1/2 -translate-y-1/2 border-r-[4px] border-r-slate-900 border-y-[4px] border-y-transparent" />
                  </div>
                )}
              </button>
            );
          })
        ) : selectedWorkspace === 'Glocal Home' ? (
          [
            { id: 'my-applications' as const, label: 'Dashboard', icon: Home },
            { id: 'account' as const, label: 'Account', icon: Building2 },
            { id: 'agency-users' as const, label: 'Agency Users', icon: Users },
            { id: 'master' as const, label: 'Master', icon: FilePlus2, isExpandable: true },
            { id: 'activity-logs' as const, label: 'Activity Logs', icon: MessageSquare },
          ].map((item) => {
            const IconComponent = item.icon;

            if (item.isExpandable) {
              const masterSubItems = [
                { id: 'masters' as const, label: 'Masters' },
                { id: 'dealer-master' as const, label: 'Dealer Master' },
                { id: 'product-master' as const, label: 'Product Master' },
              ];
              const isParentHighlighted = isGlocalMasterActive || (!isCollapsed && isGlocalMasterOpen);

              return (
                <div key={item.id} className="flex flex-col gap-1 w-full">
                  <button
                    type="button"
                    onClick={() => {
                      if (isCollapsed) {
                        setActiveGlocalTab?.('masters');
                        onCloseMobile?.();
                        return;
                      }
                      const nextOpen = !isGlocalMasterOpen;
                      setIsGlocalMasterOpen(nextOpen);
                      if (nextOpen && !isGlocalMasterActive) {
                        setActiveGlocalTab?.('masters');
                      }
                    }}
                    className={`relative flex items-center group ${
                      isCollapsed
                        ? 'justify-center w-12 h-12 mx-auto rounded-full'
                        : 'w-full px-5 h-12 rounded-[14px] gap-3.5 justify-between'
                    } transition-all duration-200 outline-none shrink-0 cursor-pointer ${
                      isParentHighlighted
                        ? 'bg-primary-container text-primary'
                        : 'text-text-secondary hover:text-text-primary hover:bg-bg-surface-secondary border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <IconComponent
                        size={20}
                        strokeWidth={isParentHighlighted ? 2.2 : 2}
                        className={`transition-transform duration-200 group-hover:scale-110 shrink-0 ${
                          isParentHighlighted ? 'text-text-primary' : 'text-text-tertiary group-hover:text-text-secondary'
                        }`}
                      />

                      <AnimatePresence mode="wait">
                        {!isCollapsed && (
                          <motion.span
                            initial={{ opacity: 0, width: 0 }}
                            animate={{ opacity: 1, width: 'auto' }}
                            exit={{ opacity: 0, width: 0 }}
                            className={`text-[13px] whitespace-nowrap overflow-hidden tracking-wide ${
                              isParentHighlighted ? 'font-normal text-primary' : 'font-normal'
                            }`}
                          >
                            {item.label}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </div>

                    {!isCollapsed && (
                      <ChevronUp
                        size={15}
                        strokeWidth={2.2}
                        className={`shrink-0 transition-transform duration-200 ${
                          isGlocalMasterOpen ? 'text-text-primary rotate-0' : 'text-text-tertiary rotate-180'
                        }`}
                      />
                    )}

                    {isCollapsed && (
                      <div className="absolute left-[58px] top-1/2 -translate-y-1/2 bg-slate-900 text-white text-[12px] font-normal px-3 py-1.5 rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 shadow-lg pointer-events-none z-50 whitespace-nowrap select-none">
                        {item.label}
                        <div className="absolute -left-1 top-1/2 -translate-y-1/2 border-r-[4px] border-r-slate-900 border-y-[4px] border-y-transparent" />
                      </div>
                    )}
                  </button>

                  {!isCollapsed && isGlocalMasterOpen && (
                    <div className="flex flex-col gap-0.5 w-full">
                      {masterSubItems.map((sub) => {
                        const isSubActive =
                          activeGlocalTab === sub.id ||
                          (sub.id === 'masters' && activeGlocalTab === 'master');

                        return (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() => {
                              setActiveGlocalTab?.(sub.id);
                              onCloseMobile?.();
                            }}
                            className={`relative w-full pl-[54px] pr-5 h-11 rounded-xl text-[13px] text-left transition-all duration-150 cursor-pointer flex items-center ${
                              isSubActive
                                ? 'bg-primary-container text-primary font-normal'
                                : 'text-text-primary hover:bg-bg-surface-secondary font-normal'
                            }`}
                          >
                            <span>{sub.label}</span>
                            {isSubActive && (
                              <span className="absolute right-0 top-0.5 bottom-0.5 w-[6px] bg-primary rounded-full" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            const isActive = activeGlocalTab === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveGlocalTab?.(item.id);
                  onCloseMobile?.();
                }}
                className={`relative flex items-center group ${
                  isCollapsed
                    ? 'justify-center w-12 h-12 mx-auto rounded-full'
                    : 'w-full px-5 h-12 rounded-[14px] gap-3.5 justify-between'
                } transition-all duration-200 outline-none shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-primary-container/70 text-primary border border-primary/20 shadow-sm shadow-primary/5'
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg-surface-secondary border border-transparent'
                }`}
              >
                {isActive && (
                  <span className="absolute left-0 top-0 bottom-0 w-[4px] bg-primary rounded-r-full" />
                )}

                <div className="flex items-center gap-3.5 min-w-0">
                  <IconComponent
                    size={20}
                    strokeWidth={isActive ? 2.5 : 2}
                    className={`transition-transform duration-200 group-hover:scale-110 shrink-0 ${
                      isActive ? 'text-primary-light' : 'text-text-tertiary group-hover:text-text-secondary'
                    }`}
                  />

                  <AnimatePresence mode="wait">
                    {!isCollapsed && (
                      <motion.span
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: 'auto' }}
                        exit={{ opacity: 0, width: 0 }}
                        className={`text-[13px] whitespace-nowrap overflow-hidden tracking-wide ${
                          isActive ? 'font-normal' : 'font-normal'
                        }`}
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>

                {isCollapsed && (
                  <div className="absolute left-[58px] top-1/2 -translate-y-1/2 bg-slate-900 text-white text-[12px] font-normal px-3 py-1.5 rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 shadow-lg pointer-events-none z-50 whitespace-nowrap select-none">
                    {item.label}
                    <div className="absolute -left-1 top-1/2 -translate-y-1/2 border-r-[4px] border-r-slate-900 border-y-[4px] border-y-transparent" />
                  </div>
                )}
              </button>
            );
          })
        ) : (
          <div className="flex flex-col gap-1.5 w-full">
            {!isCollapsed && (
              <div className="px-4 pb-1 pt-0.5">
                <span className="text-[11px] leading-[14px] font-normal text-text-tertiary uppercase tracking-[0.05em]">
                  Main Menu
                </span>
              </div>
            )}
            {menuByRole[userProfile].map((tabId) => {
              if (tabId === 'competitors' && selectedWorkspace.toLowerCase() !== 'socionix') return null;
              const item = allMenuItems.find(i => i.id === tabId);
              if (!item) return null;
              const IconComponent = item.icon;
              const isActive = activeId === tabId;

              return (
                <button
                  key={tabId}
                  type="button"
                  onClick={() => handleSelectNav(tabId)}
                  className={`relative flex items-center group ${
                    isCollapsed 
                      ? 'justify-center w-12 h-12 mx-auto rounded-full' 
                      : 'w-full px-5 h-12 rounded-[14px] gap-3.5'
                  } transition-all duration-200 outline-none shrink-0 cursor-pointer ${
                    isActive 
                      ? 'bg-primary-container/70 text-primary border border-primary/20 shadow-sm shadow-primary/5' 
                      : 'text-text-secondary hover:text-text-primary hover:bg-bg-surface-secondary border border-transparent'
                  }`}
                >
                  {isActive && (
                    <span className="absolute left-0 top-0 bottom-0 w-[4px] bg-primary rounded-r-full" />
                  )}

                  <IconComponent 
                    size={20} 
                    strokeWidth={isActive ? 2.5 : 2} 
                    className={`transition-transform duration-200 group-hover:scale-110 shrink-0 ${
                      isActive ? 'text-primary-light' : 'text-text-tertiary group-hover:text-text-secondary'
                    }`} 
                  />
                  
                  <AnimatePresence mode="wait">
                    {!isCollapsed && (
                      <motion.span 
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: 'auto' }}
                        exit={{ opacity: 0, width: 0 }}
                        className={`text-[13px] whitespace-nowrap overflow-hidden tracking-wide ${
                          isActive ? 'font-normal' : 'font-normal'
                        }`}
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>

                  {isCollapsed && (
                    <div className="absolute left-[58px] top-1/2 -translate-y-1/2 bg-slate-900 text-white text-[12px] font-normal px-3 py-1.5 rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 shadow-lg pointer-events-none z-50 whitespace-nowrap select-none">
                      {item.label}
                      <div className="absolute -left-1 top-1/2 -translate-y-1/2 border-r-[4px] border-r-slate-900 border-y-[4px] border-y-transparent" />
                    </div>
                  )}
                </button>
              );
            })}

            {/* SEPARATE LEARNING SECTION - ONLY IN SOCIONIX */}
            {selectedWorkspace.toLowerCase() === 'socionix' && (
              <>
                <div className="pt-3 pb-1">
                  <div className="h-[1px] bg-border-default/80 mx-2 mb-2" />
                  {!isCollapsed && (
                    <div className="px-4 py-1 flex items-center justify-between">
                      <span className="text-[11px] leading-[14px] font-normal text-text-tertiary uppercase tracking-[0.05em]">
                        Learning & Academy
                      </span>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedWorkspace('Socionix');
                    handleSelectNav('learning');
                  }}
                  className={`relative flex items-center group ${
                    isCollapsed 
                      ? 'justify-center w-12 h-12 mx-auto rounded-full' 
                      : 'w-full px-5 h-12 rounded-[14px] gap-3.5'
                  } transition-all duration-200 outline-none shrink-0 cursor-pointer ${
                    activeId === 'learning' 
                      ? 'bg-primary-container/70 text-primary border border-primary/20 shadow-sm shadow-primary/5' 
                      : 'text-text-secondary hover:text-text-primary hover:bg-bg-surface-secondary border border-transparent'
                  }`}
                >
                  {activeId === 'learning' && (
                    <span className="absolute left-0 top-0 bottom-0 w-[4px] bg-primary rounded-r-full" />
                  )}

                  <GraduationCap 
                    size={20} 
                    strokeWidth={activeId === 'learning' ? 2.5 : 2} 
                    className={`transition-transform duration-200 group-hover:scale-110 shrink-0 ${
                      activeId === 'learning' ? 'text-primary-light' : 'text-text-tertiary group-hover:text-text-secondary'
                    }`} 
                  />
                  
                  <AnimatePresence mode="wait">
                    {!isCollapsed && (
                      <div className="flex items-center justify-between flex-1 overflow-hidden">
                        <motion.span 
                          initial={{ opacity: 0, width: 0 }}
                          animate={{ opacity: 1, width: 'auto' }}
                          exit={{ opacity: 0, width: 0 }}
                          className={`text-[13px] whitespace-nowrap overflow-hidden tracking-wide ${
                            activeId === 'learning' ? 'font-normal' : 'font-normal'
                          }`}
                        >
                          Learning
                        </motion.span>
                      </div>
                    )}
                  </AnimatePresence>

                  {isCollapsed && (
                    <div className="absolute left-[58px] top-1/2 -translate-y-1/2 bg-slate-900 text-white text-[12px] font-normal px-3 py-1.5 rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 shadow-lg pointer-events-none z-50 whitespace-nowrap select-none">
                      Learning Hub
                      <div className="absolute -left-1 top-1/2 -translate-y-1/2 border-r-[4px] border-r-slate-900 border-y-[4px] border-y-transparent" />
                    </div>
                  )}
                </button>
              </>
            )}
          </div>
        )}
      </div>
      {/* 3. Account & Profile Switcher Footer (Socionix only) */}
      {selectedWorkspace.toLowerCase() === 'socionix' && (
        <div className="mt-auto flex flex-col gap-2 px-3 pt-3 overflow-visible relative" ref={profileMenuRef}>
          <div className="h-[1px] bg-bg-surface-secondary mx-2 my-1" />

          <button 
            type="button"
            onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
            className={`flex items-center text-left shrink-0 ${
              isCollapsed 
                ? 'justify-center w-12 h-12 mx-auto rounded-full bg-bg-surface-secondary border border-border-default/60 hover:bg-bg-surface-secondary cursor-pointer transition-all' 
                : 'w-full p-2 h-[60px] rounded-xl gap-2.5 bg-bg-surface-secondary border border-border-default/60 hover:bg-bg-surface-secondary/60 cursor-pointer transition-colors'
            } outline-none mt-1`}
          >
            <div className="relative shrink-0">
              <div className={`flex items-center justify-center w-9.5 h-9.5 rounded-full bg-gradient-to-tr ${profileDetails[userProfile].avatarColor} text-white font-normal text-[14px] shadow-sm select-none`}>
                {profileDetails[userProfile].initials}
              </div>
              <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-success ring-2 ring-white" />
            </div>

            {!isCollapsed && (
              <>
                <div className="flex flex-col items-start overflow-hidden whitespace-nowrap">
                  <span className="text-[13px] font-normal text-text-primary leading-tight">
                    {profileDetails[userProfile].name}
                  </span>
                  <span className="text-[10px] font-normal text-text-secondary bg-bg-surface border border-border-default px-1.5 py-0.5 rounded mt-0.5 uppercase tracking-wider">
                    {profileDetails[userProfile].role}
                  </span>
                </div>
                <div className="text-text-tertiary ml-auto hover:text-text-secondary transition-colors">
                  <ChevronDown size={14} className={`transition-transform duration-200 ${isProfileMenuOpen ? 'rotate-180 text-primary' : ''}`} />
                </div>
              </>
            )}
          </button>

          <AnimatePresence>
            {isProfileMenuOpen && (
              <motion.div 
                initial={{ opacity: 0, y: isCollapsed ? 0 : 8, x: isCollapsed ? -8 : 0, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
                exit={{ opacity: 0, y: isCollapsed ? 0 : 8, x: isCollapsed ? -8 : 0, scale: 0.96 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                className={`absolute bg-bg-surface border border-border-default shadow-2xl rounded-xl py-2.5 z-50 flex flex-col font-sans max-h-[420px] overflow-y-auto custom-scrollbar ${
                  isCollapsed 
                    ? 'left-full bottom-2 ml-3.5 w-60' 
                    : 'bottom-full left-3 right-3 mb-2 w-[calc(100%-24px)]'
                }`}
              >
                {/* Platforms Switcher Section */}
                <div className="px-4 pb-1.5 pt-0.5 border-b border-border-default mb-1">
                  <span className="text-[10px] font-normal text-text-tertiary uppercase tracking-widest block">
                    Platforms
                  </span>
                </div>
                <div className="flex flex-col gap-0.5 mb-2">
                  {platforms.map((platform) => {
                    const Icon = platform.icon;
                    const isCurrent = selectedWorkspace === platform.name;
                    return (
                      <button
                        key={platform.id}
                        type="button"
                        onClick={() => handleSelectWorkspace(platform.name)}
                        className={`flex items-center gap-2.5 px-4 py-2 w-full text-left text-[13px] transition-all hover:bg-bg-surface-secondary/80 cursor-pointer ${
                          isCurrent ? 'bg-primary-container/80 text-primary font-normal' : 'text-text-secondary font-normal hover:text-text-primary'
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="flex-1 truncate">{platform.name}</span>
                        {isCurrent && <Check className="w-3.5 h-3.5 text-primary shrink-0" strokeWidth={2.5} />}
                      </button>
                    );
                  })}
                </div>

                {/* Switch Profile Roles (Socionix) */}
                {selectedWorkspace.toLowerCase() === 'socionix' && (
                  <>
                    <div className="px-4 pb-1.5 pt-1.5 border-t border-b border-border-default mb-1">
                      <span className="text-[10px] font-normal text-text-tertiary uppercase tracking-widest block">
                        Switch Profile
                      </span>
                    </div>
                    <div className="flex flex-col gap-0.5">
                      {(Object.keys(profileDetails) as Array<keyof typeof profileDetails>).map(roleKey => {
                        const details = profileDetails[roleKey];
                        const isSelected = userProfile === roleKey;
                        return (
                          <button
                            key={roleKey}
                            type="button"
                            onClick={() => {
                              setUserProfile(roleKey);
                              setIsProfileMenuOpen(false);
                              onCloseMobile?.();
                            }}
                            className={`flex items-center gap-3 px-4 py-2 w-full text-left transition-all hover:bg-bg-surface-secondary/80 group cursor-pointer ${
                              isSelected ? 'text-primary font-normal' : 'text-text-secondary hover:text-text-primary'
                            }`}
                          >
                            <div className={`flex items-center justify-center w-6.5 h-6.5 rounded-full bg-gradient-to-tr ${details.avatarColor} text-white font-normal text-[11px] shrink-0`}>
                              {details.initials}
                            </div>
                            <div className="flex flex-col flex-1 min-w-0">
                              <span className={`text-[12px] leading-tight ${isSelected ? 'font-normal' : 'font-normal'}`}>
                                {details.role}
                              </span>
                            </div>
                            {isSelected && (
                              <Check className="w-3.5 h-3.5 text-primary shrink-0" strokeWidth={2.5} />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </>
  );

  if (isDesktop) {
    return (
      <motion.aside
        initial={false}
        animate={{ width: isCollapsed ? 80 : 270 }}
        aria-label="Primary navigation"
        className="z-40 flex flex-col border-r border-border-default/80 bg-bg-surface py-5 shrink-0 h-dvh relative shadow-[4px_0_20px_rgba(0,0,0,0.03)] text-text-secondary font-sans"
      >
        {sidebarContent}
      </motion.aside>
    );
  }

  return (
    <dialog
      ref={dialogRef}
      id="app-nav-drawer"
      aria-label="Navigation menu"
      className="nav-drawer-dialog"
      onCancel={(e) => {
        e.preventDefault();
        onCloseMobile?.();
      }}
      onClick={(e) => {
        if (!sheetRef.current?.contains(e.target as Node)) {
          onCloseMobile?.();
        }
      }}
    >
      <div
        ref={sheetRef}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
          if (touchStartX.current - endX > 60) {
            onCloseMobile?.();
          }
          touchStartX.current = null;
        }}
        className="nav-drawer-sheet flex flex-col w-[min(290px,84dvw)] h-dvh bg-bg-surface py-5 border-r border-border-default/80 shadow-2xl text-text-secondary font-sans relative"
      >
        {sidebarContent}
      </div>
    </dialog>
  );
}
