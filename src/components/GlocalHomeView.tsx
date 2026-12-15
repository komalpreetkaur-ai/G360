import React, { useState, useMemo, useEffect } from 'react';
import {
  Bell,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Download,
  ExternalLink,
  FileText,
  Filter,
  Globe,
  Layers,
  MoreVertical,
  Plus,
  Search,
  Sparkles,
  User,
  UserCheck,
  UserPlus,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AddNewAccountModal, NewAccountSubmitPayload } from './AddNewAccountModal';
import { AccountDetailView, AccountRecord } from './AccountDetailView';
import { AddAgencyUserModal } from './AccountUsersModals';

export type GlocalNavTab =
  | 'my-applications'
  | 'account'
  | 'agency-users'
  | 'master'
  | 'masters'
  | 'dealer-master'
  | 'product-master'
  | 'activity-logs';

interface GlocalHomeViewProps {
  activeNav: GlocalNavTab;
  onSelectWorkspace: (workspace: string) => void;
  onSelectNav?: (tab: GlocalNavTab) => void;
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

const ACCOUNTS_LIST = ['NADA', 'Bajaj', 'Suzuki', 'Triumph India', 'Chetak EV'] as const;

const INITIAL_ACCOUNT_RECORDS: AccountRecord[] = [
  {
    id: 'acc-1',
    name: 'Bajaj',
    activeService: 5,
    usersCount: 1466,
    status: 'Active',
    owner: 'Admin',
    email: 'Ashrotriya@Bajajauto.Co.In',
    companyAddress: 'Bajaj India',
    country: 'India',
    state: 'State1',
    city: 'Gurugram',
    zipCode: '122016',
    industry: 'Automotive',
    contactNumber: '+919130003811',
    productMaster: 'NA',
    clientType: 'Hyperlocal',
    languages: ['English'],
    domainAbbr: 'Bajaj',
    billingType: 'NA',
    services: [
      { name: 'BAM', endDate: '18/03/2026', userLimit: '1000' },
      { name: 'TrendVizor', endDate: '04/03/2026', userLimit: '2000' },
      { name: 'Socionix', endDate: '02/09/2026', userLimit: '1000' },
      { name: 'ContentX', endDate: '21/03/2026', userLimit: '1000' },
      { name: 'GeoBiz', endDate: '18/03/2026', userLimit: '1000' },
    ],
    accountUsers: [],
  },
  { id: 'acc-2', name: 'Chola Insurance', activeService: 1, usersCount: 0, status: 'Active', services: [{ name: 'GeoBiz', endDate: '15/06/2026', userLimit: '100' }], accountUsers: [] },
  { id: 'acc-3', name: 'Fenesta', activeService: 1, usersCount: 306, status: 'Active', services: [{ name: 'GeoBiz', endDate: '22/08/2026', userLimit: '500' }], accountUsers: [] },
  { id: 'acc-4', name: 'Hindware', activeService: 1, usersCount: 0, status: 'Active', services: [{ name: 'Socionix', endDate: '10/09/2026', userLimit: '100' }], accountUsers: [] },
  { id: 'acc-5', name: 'MSIL', activeService: 1, usersCount: 24, status: 'Active', services: [{ name: 'GeoBiz', endDate: '19/07/2026', userLimit: '50' }], accountUsers: [] },
  {
    id: 'acc-6',
    name: 'NADA',
    activeService: 9,
    usersCount: 22,
    status: 'Active',
    owner: 'Giriraj Vyas',
    email: 'nada-ops@adglobal360.com',
    companyAddress: 'Tysons Corner, Virginia',
    country: 'United States',
    state: 'Virginia',
    city: 'Tysons',
    zipCode: '22102',
    industry: 'Automotive',
    contactNumber: '+17035550192',
    clientType: 'Hyperlocal',
    languages: ['English'],
    domainAbbr: 'NADA',
    services: [
      { name: 'GeoBiz', endDate: '31/12/2026', userLimit: '500' },
      { name: 'ContentX', endDate: '31/12/2026', userLimit: '200' },
      { name: 'BAM', endDate: '31/12/2026', userLimit: '500' },
      { name: 'Socionix', endDate: '31/12/2026', userLimit: '500' },
      { name: 'Campnex', endDate: '31/12/2026', userLimit: '100' },
      { name: 'TrendVizor', endDate: '31/12/2026', userLimit: '200' },
      { name: 'Vizorex', endDate: '31/12/2026', userLimit: '100' },
      { name: 'SalesConnect', endDate: '31/12/2026', userLimit: '200' },
      { name: 'Mint360', endDate: '31/12/2026', userLimit: '200' },
    ],
    accountUsers: [],
  },
  { id: 'acc-7', name: 'PACCL', activeService: 2, usersCount: 0, status: 'Active', services: [{ name: 'GeoBiz', endDate: '12/11/2026', userLimit: '50' }, { name: 'BAM', endDate: '12/11/2026', userLimit: '50' }], accountUsers: [] },
  { id: 'acc-8', name: 'S7 Cars India Pvt. Ltd.', activeService: 1, usersCount: 1, status: 'Active', services: [{ name: 'GeoBiz', endDate: '30/09/2026', userLimit: '20' }], accountUsers: [] },
  { id: 'acc-9', name: 'Shriram Bioseed Genetics', activeService: 1, usersCount: 2, status: 'Active', services: [{ name: 'BAM', endDate: '14/10/2026', userLimit: '20' }], accountUsers: [] },
  { id: 'acc-10', name: 'Suzuki', activeService: 3, usersCount: 742, status: 'Active', services: [{ name: 'GeoBiz', endDate: '25/12/2026', userLimit: '1000' }, { name: 'Socionix', endDate: '25/12/2026', userLimit: '1000' }, { name: 'BAM', endDate: '25/12/2026', userLimit: '500' }], accountUsers: [] },
  { id: 'acc-11', name: 'Triumph India', activeService: 4, usersCount: 118, status: 'Active', services: [{ name: 'GeoBiz', endDate: '15/12/2026', userLimit: '200' }, { name: 'Socionix', endDate: '15/12/2026', userLimit: '200' }], accountUsers: [] },
  { id: 'acc-12', name: 'KTM Network', activeService: 3, usersCount: 84, status: 'Active', services: [{ name: 'GeoBiz', endDate: '18/11/2026', userLimit: '200' }], accountUsers: [] },
  { id: 'acc-13', name: 'Chetak EV', activeService: 2, usersCount: 65, status: 'Active', services: [{ name: 'GeoBiz', endDate: '01/12/2026', userLimit: '100' }, { name: 'Mint360', endDate: '01/12/2026', userLimit: '100' }], accountUsers: [] },
];

interface AgencyUserRecord {
  id: string;
  name: string;
  email: string;
  accounts: string;
  lastActive: string;
  status: 'Active' | 'Inactive';
}

const INITIAL_AGENCY_USERS: AgencyUserRecord[] = [
  { id: 'u-1', name: 'ravindar.chilwal', email: 'ravindar.chilwal@adglobal360.c...', accounts: 'bajaj, nada', lastActive: '--', status: 'Active' },
  { id: 'u-2', name: 'bhuwanesh.bhatt@adglobal360.co...', email: 'bhuwanesh.bhatt@adglobal360.co...', accounts: 'bajaj, fenesta, suzuki, chola ...', lastActive: '--', status: 'Active' },
  { id: 'u-3', name: 'rajesh.yadav@adglobal360.com', email: 'rajesh.yadav@adglobal360.com', accounts: 'bajaj, nada', lastActive: '14/12/2026, 15:29:51', status: 'Active' },
  { id: 'u-4', name: 'auyona.sarkar@adglobal360.com', email: 'auyona.sarkar@adglobal360.com', accounts: 'fenesta', lastActive: '--', status: 'Active' },
  { id: 'u-5', name: 'shakti.saini@adglobal360.com', email: 'shakti.saini@adglobal360.com', accounts: 'bajaj', lastActive: '01/12/2026, 13:07:35', status: 'Active' },
  { id: 'u-6', name: 'karan.narang', email: 'karan.narang@adglobal360.com', accounts: 'Bajaj, Suzuki, S7 Cars India P...', lastActive: '--', status: 'Active' },
  { id: 'u-7', name: 'mahendra.singh', email: 'mahendra.singh@adglobal360.com', accounts: 'bajaj', lastActive: '--', status: 'Inactive' },
  { id: 'u-8', name: 'giriraj.vyas', email: 'giriraj.vyas@adglobal360.com', accounts: 'bajaj, fenesta, s7 cars india ...', lastActive: '18/11/2026, 12:09:50', status: 'Active' },
  { id: 'u-9', name: 'AccountManager', email: 'AccountManager@adglobal360.com', accounts: 'bajaj, Suzuki, nada', lastActive: '--', status: 'Active' },
  { id: 'u-10', name: 'kumar.amit@adglobal360.com', email: 'kumar.amit@adglobal360.com', accounts: 'bajaj, fenesta, s7 cars india ...', lastActive: '10/12/2026, 12:31:43', status: 'Active' },
  { id: 'u-11', name: 'komalpreet.kaur', email: 'komalpreet.kaur@adglobal360.com', accounts: 'bajaj, suzuki, nada, triumph', lastActive: '15/12/2026, 11:45:00', status: 'Active' },
  { id: 'u-12', name: 'ananya.sharma', email: 'ananya.sharma@adglobal360.com', accounts: 'bajaj, chetak', lastActive: '14/12/2026, 18:22:10', status: 'Active' },
];

interface RequestLogRecord {
  id: string;
  account: string;
  requestedService: string;
  requestType: string;
  requestedBy: string;
  date: string;
}

const INITIAL_REQUEST_LOGS: RequestLogRecord[] = [];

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
  onSelectNav,
  onShowToast,
}: GlocalHomeViewProps) {
  const [selectedAccount, setSelectedAccount] = useState<string>('NADA');
  const [isAccountDropdownOpen, setIsAccountDropdownOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [previewApp, setPreviewApp] = useState<PlatformAppItem | null>(null);

  // Accounts & Request Log states
  const [accountSubTab, setAccountSubTab] = useState<'account' | 'request-log'>('account');
  const [accountsList, setAccountsList] = useState<AccountRecord[]>(INITIAL_ACCOUNT_RECORDS);
  const [selectedDetailAccountId, setSelectedDetailAccountId] = useState<string | null>(null);
  const [accountSearch, setAccountSearch] = useState('');

  useEffect(() => {
    if (activeNav !== 'account') {
      setSelectedDetailAccountId(null);
    }
  }, [activeNav]);

  const selectedDetailAccount = useMemo(
    () => accountsList.find((a) => a.id === selectedDetailAccountId) || null,
    [accountsList, selectedDetailAccountId]
  );
  const [accountPage, setAccountPage] = useState(1);
  const [accountPageSize, setAccountPageSize] = useState(10);
  const [requestLogs] = useState<RequestLogRecord[]>(INITIAL_REQUEST_LOGS);
  const [requestSearch, setRequestSearch] = useState('');
  const [showAddAccountModal, setShowAddAccountModal] = useState(false);

  // Agency Users states
  const [agencyUsers, setAgencyUsers] = useState<AgencyUserRecord[]>(INITIAL_AGENCY_USERS);
  const [userSearch, setUserSearch] = useState('');
  const [selectedUserIds, setSelectedUserIds] = useState<string[]>([]);
  const [userPage, setUserPage] = useState(1);
  const [userPageSize, setUserPageSize] = useState(10);
  const [openUserActionId, setOpenUserActionId] = useState<string | null>(null);
  const [showAddUserModal, setShowAddUserModal] = useState(false);

  // Masters states
  const [mastersList, setMastersList] = useState<
    Array<{ id: string; name: string; date: string; status: 'Active' | 'Inactive' }>
  >([]);
  const [masterSearch, setMasterSearch] = useState('');
  const [masterStatusFilter, setMasterStatusFilter] = useState<'All' | 'Active' | 'Inactive'>('All');
  const [isMasterFilterOpen, setIsMasterFilterOpen] = useState(false);
  const [showMasterKeyModal, setShowMasterKeyModal] = useState(false);
  const [masterKeyName, setMasterKeyName] = useState('');
  const [editingMasterId, setEditingMasterId] = useState<string | null>(null);
  const [openMasterActionId, setOpenMasterActionId] = useState<string | null>(null);

  const filteredAccounts = useMemo(() => {
    const q = accountSearch.trim().toLowerCase();
    return q ? accountsList.filter((a) => a.name.toLowerCase().includes(q)) : accountsList;
  }, [accountsList, accountSearch]);

  const totalAccountPages = Math.max(1, Math.ceil(filteredAccounts.length / accountPageSize));
  const pagedAccounts = filteredAccounts.slice(
    (accountPage - 1) * accountPageSize,
    accountPage * accountPageSize
  );

  const filteredRequests = useMemo(() => {
    const q = requestSearch.trim().toLowerCase();
    return q
      ? requestLogs.filter(
          (r) =>
            r.account.toLowerCase().includes(q) ||
            r.requestedService.toLowerCase().includes(q) ||
            r.requestedBy.toLowerCase().includes(q)
        )
      : requestLogs;
  }, [requestLogs, requestSearch]);

  const filteredUsers = useMemo(() => {
    const q = userSearch.trim().toLowerCase();
    return q
      ? agencyUsers.filter(
          (u) =>
            u.name.toLowerCase().includes(q) ||
            u.email.toLowerCase().includes(q) ||
            u.accounts.toLowerCase().includes(q)
        )
      : agencyUsers;
  }, [agencyUsers, userSearch]);

  const totalUserPages = Math.max(1, Math.ceil(filteredUsers.length / userPageSize));
  const pagedUsers = filteredUsers.slice(
    (userPage - 1) * userPageSize,
    userPage * userPageSize
  );

  const handleExportUsersCsv = () => {
    const headers = ['Name', 'Email', 'Accounts', 'Last Active', 'Status'];
    const csvRows = [
      headers.join(','),
      ...filteredUsers.map((u) =>
        [u.name, u.email, u.accounts, u.lastActive, u.status]
          .map((cell) => `"${cell.replace(/"/g, '""')}"`)
          .join(',')
      ),
    ];
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Glocal360_Agency_Users.csv';
    link.click();
    URL.revokeObjectURL(url);
    onShowToast?.(`Exported ${filteredUsers.length} agency users to CSV`, 'success');
  };

  const handleConfirmNewAccount = (payload: NewAccountSubmitPayload) => {
    const next: AccountRecord = {
      id: `acc-${Date.now()}`,
      name: payload.name,
      activeService: payload.activeService,
      usersCount: payload.usersCount,
      status: 'Active',
      owner: payload.owner || 'Admin',
      email: payload.email || `${payload.name.toLowerCase().replace(/\s+/g, '')}@company.com`,
      companyAddress: payload.companyAddress || `${payload.name} India`,
      country: payload.country || 'India',
      state: payload.state || 'Maharashtra',
      city: payload.city || 'Pune',
      zipCode: payload.zipCode || '411001',
      industry: payload.industry || 'Automotive',
      contactNumber: payload.contactNumber ? `+91${payload.contactNumber}` : '+919822000000',
      productMaster: payload.productMaster,
      languages: payload.languages,
      clientType: payload.clientType,
      domainAbbr: payload.domainAbbr || payload.name,
      billingType: payload.billingType || 'NA',
      services: payload.services,
      accountUsers: [],
    };
    setAccountsList((prev) => [next, ...prev]);
    setShowAddAccountModal(false);
    setAccountPage(1);
    onShowToast?.(`Added account "${next.name}" (${next.activeService} services enabled)`, 'success');
  };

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
              <div className="absolute left-0 top-full mt-2 w-56 bg-white border border-slate-200 shadow-xl rounded-2xl p-1.5 z-40">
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

        {activeNav === 'account' && selectedDetailAccount && (
          <AccountDetailView
            account={selectedDetailAccount}
            onBack={() => setSelectedDetailAccountId(null)}
            onUpdateAccount={(updated) =>
              setAccountsList((prev) => prev.map((a) => (a.id === updated.id ? updated : a)))
            }
            onShowToast={onShowToast}
          />
        )}

        {activeNav === 'account' && !selectedDetailAccount && (
          <div className="max-w-[1320px] mx-auto space-y-5">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-[12.5px] font-medium text-slate-400">
              <span>Dashboard</span>
              <span>&gt;</span>
              <span className="font-bold text-slate-800">Accounts</span>
            </div>

            {/* Account / Request Log Tab Card */}
            <div className="bg-white border border-slate-200/85 rounded-2xl px-5 flex items-center gap-6 shadow-2xs">
              <button
                type="button"
                onClick={() => setAccountSubTab('account')}
                className={`inline-flex items-center gap-2 py-3.5 text-[13px] font-bold border-b-2 transition-colors cursor-pointer ${
                  accountSubTab === 'account'
                    ? 'border-[#1867FF] text-[#1867FF]'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <FileText size={15} />
                <span>Account</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-extrabold ${
                    accountSubTab === 'account'
                      ? 'bg-blue-50 text-[#1867FF]'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {accountsList.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setAccountSubTab('request-log')}
                className={`inline-flex items-center gap-2 py-3.5 text-[13px] font-bold border-b-2 transition-colors cursor-pointer ${
                  accountSubTab === 'request-log'
                    ? 'border-[#1867FF] text-[#1867FF]'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <UserCheck size={15} />
                <span>Request Log</span>
              </button>
            </div>

            {accountSubTab === 'account' ? (
              <>
                {/* Title + Search + Add New Account */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-[20px] font-black text-slate-900 tracking-tight">
                    Account List
                  </h2>
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="relative">
                      <Search
                        size={15}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                      />
                      <input
                        type="text"
                        value={accountSearch}
                        onChange={(e) => {
                          setAccountSearch(e.target.value);
                          setAccountPage(1);
                        }}
                        placeholder="Search"
                        className="h-10 w-64 pl-9 pr-3.5 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 placeholder:text-slate-400 outline-none focus:border-[#1867FF] focus:ring-2 focus:ring-[#1867FF]/15 transition-all"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowAddAccountModal(true)}
                      className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-[#1867FF] hover:bg-[#0E57E8] text-white text-[12.5px] font-extrabold shadow-xs active:scale-95 transition-all cursor-pointer"
                    >
                      <UserPlus size={15} />
                      <span>Add New Account</span>
                    </button>
                  </div>
                </div>

                {/* Account List Table */}
                <div className="bg-white border border-slate-200/85 rounded-2xl shadow-2xs overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead className="bg-slate-50/70 border-b border-slate-200/80 text-[12px] font-extrabold text-slate-700">
                        <tr>
                          <th className="px-6 py-3.5">Account Name</th>
                          <th className="px-6 py-3.5">Active Service</th>
                          <th className="px-6 py-3.5">User</th>
                          <th className="px-6 py-3.5">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-[13px]">
                        {pagedAccounts.length > 0 ? (
                          pagedAccounts.map((acc) => (
                            <tr key={acc.id} className="hover:bg-slate-50/70 transition-colors">
                              <td className="px-6 py-3.5">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedAccount(acc.name);
                                    setSelectedDetailAccountId(acc.id);
                                  }}
                                  className="font-bold text-[#1867FF] hover:underline cursor-pointer text-left"
                                >
                                  {acc.name}
                                </button>
                              </td>
                              <td className="px-6 py-3.5 font-semibold text-slate-700 tabular-nums">
                                {acc.activeService}
                              </td>
                              <td className="px-6 py-3.5 font-semibold text-slate-700 tabular-nums">
                                {acc.usersCount}
                              </td>
                              <td className="px-6 py-3.5">
                                <span
                                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11.5px] font-bold ${
                                    acc.status === 'Active'
                                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/70'
                                      : 'bg-slate-100 text-slate-600 border border-slate-200'
                                  }`}
                                >
                                  {acc.status}
                                </span>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan={4} className="px-6 py-10 text-center text-slate-500 font-medium">
                              No accounts match "{accountSearch}".
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Pagination */}
                <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                  <button
                    type="button"
                    disabled={accountPage <= 1}
                    onClick={() => setAccountPage((p) => Math.max(1, p - 1))}
                    className="w-8 h-8 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ChevronLeft size={14} />
                  </button>
                  {Array.from({ length: totalAccountPages }, (_, idx) => idx + 1).map((pageNum) => (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => setAccountPage(pageNum)}
                      className={`w-8 h-8 rounded-lg border text-[12px] font-extrabold flex items-center justify-center transition-colors cursor-pointer ${
                        accountPage === pageNum
                          ? 'border-[#1867FF] bg-blue-50 text-[#1867FF]'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {pageNum}
                    </button>
                  ))}
                  <button
                    type="button"
                    disabled={accountPage >= totalAccountPages}
                    onClick={() => setAccountPage((p) => Math.min(totalAccountPages, p + 1))}
                    className="w-8 h-8 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ChevronRight size={14} />
                  </button>

                  <select
                    value={accountPageSize}
                    onChange={(e) => {
                      setAccountPageSize(Number(e.target.value));
                      setAccountPage(1);
                    }}
                    className="h-8 px-2.5 rounded-lg border border-slate-200 bg-white text-[12px] font-bold text-slate-700 outline-none focus:border-[#1867FF] ml-1 cursor-pointer"
                  >
                    <option value={10}>10 / Page</option>
                    <option value={20}>20 / Page</option>
                  </select>
                </div>
              </>
            ) : (
              <>
                {/* Request List View */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-[20px] font-black text-slate-900 tracking-tight">
                    Request List
                  </h2>
                  <div className="relative">
                    <Search
                      size={15}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                    />
                    <input
                      type="text"
                      value={requestSearch}
                      onChange={(e) => setRequestSearch(e.target.value)}
                      placeholder="Search"
                      className="h-10 w-64 pl-9 pr-3.5 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 placeholder:text-slate-400 outline-none focus:border-[#1867FF] focus:ring-2 focus:ring-[#1867FF]/15 transition-all"
                    />
                  </div>
                </div>

                <div className="bg-white border border-slate-200/85 rounded-2xl shadow-2xs overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead className="bg-slate-50/70 border-b border-slate-200/80 text-[12px] font-extrabold text-slate-700">
                        <tr>
                          <th className="px-6 py-3.5">Account</th>
                          <th className="px-6 py-3.5">Requested Service</th>
                          <th className="px-6 py-3.5">Request Type</th>
                          <th className="px-6 py-3.5">Requested By</th>
                          <th className="px-6 py-3.5">Date</th>
                          <th className="px-6 py-3.5">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredRequests.length > 0 ? (
                          filteredRequests.map((req) => (
                            <tr key={req.id} className="border-t border-slate-100 text-[13px]">
                              <td className="px-6 py-3.5 font-bold text-slate-900">{req.account}</td>
                              <td className="px-6 py-3.5 text-slate-700">{req.requestedService}</td>
                              <td className="px-6 py-3.5 text-slate-700">{req.requestType}</td>
                              <td className="px-6 py-3.5 text-slate-600">{req.requestedBy}</td>
                              <td className="px-6 py-3.5 text-slate-500">{req.date}</td>
                              <td className="px-6 py-3.5 text-slate-400">--</td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan={6} className="px-6 py-12 text-center text-[13.5px] font-medium text-slate-700">
                              No Activity has been reported on this account yet.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {activeNav === 'agency-users' && (
          <div className="max-w-[1320px] mx-auto space-y-5">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-[12.5px] font-medium text-slate-400">
              <span>Dashboard</span>
              <span>&gt;</span>
              <span className="font-bold text-slate-800">Agency Users</span>
            </div>

            {/* Header Row: Title + Search + Export Data + Add User */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[20px] font-black text-slate-900 tracking-tight">
                Agency Users
              </h2>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative">
                  <Search
                    size={15}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                  />
                  <input
                    type="text"
                    value={userSearch}
                    onChange={(e) => {
                      setUserSearch(e.target.value);
                      setUserPage(1);
                    }}
                    placeholder="Search"
                    className="h-10 w-64 pl-9 pr-3.5 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 placeholder:text-slate-400 outline-none focus:border-[#1867FF] focus:ring-2 focus:ring-[#1867FF]/15 transition-all"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleExportUsersCsv}
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-xl border border-blue-200 bg-white hover:bg-blue-50/70 text-[#1867FF] text-[12.5px] font-extrabold transition-colors cursor-pointer"
                >
                  <Download size={14} />
                  <span>Export Data</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowAddUserModal(true)}
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-[#1867FF] hover:bg-[#0E57E8] text-white text-[12.5px] font-extrabold shadow-xs active:scale-95 transition-all cursor-pointer"
                >
                  <UserPlus size={15} />
                  <span>Add User</span>
                </button>
              </div>
            </div>

            {/* Agency Users Table */}
            <div className="bg-white border border-slate-200/85 rounded-2xl shadow-2xs overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-50/70 border-b border-slate-200/80 text-[12px] font-extrabold text-slate-700">
                    <tr>
                      <th className="pl-5 pr-2 py-3.5 w-10">
                        <input
                          type="checkbox"
                          checked={
                            pagedUsers.length > 0 &&
                            pagedUsers.every((u) => selectedUserIds.includes(u.id))
                          }
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedUserIds([
                                ...new Set([...selectedUserIds, ...pagedUsers.map((u) => u.id)]),
                              ]);
                            } else {
                              const pageIds = new Set(pagedUsers.map((u) => u.id));
                              setSelectedUserIds((prev) => prev.filter((id) => !pageIds.has(id)));
                            }
                          }}
                          className="w-4 h-4 rounded border-slate-300 text-[#1867FF] focus:ring-[#1867FF] cursor-pointer"
                        />
                      </th>
                      <th className="px-3 py-3.5">Name</th>
                      <th className="px-3 py-3.5">Email</th>
                      <th className="px-3 py-3.5">Accounts</th>
                      <th className="px-3 py-3.5">Last Active</th>
                      <th className="px-3 py-3.5">Status</th>
                      <th className="px-3 py-3.5 text-right pr-5">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-[12.5px]">
                    {pagedUsers.length > 0 ? (
                      pagedUsers.map((u) => {
                        const checked = selectedUserIds.includes(u.id);
                        return (
                          <tr key={u.id} className="hover:bg-slate-50/70 transition-colors">
                            <td className="pl-4 pr-2 py-3.5">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() =>
                                  setSelectedUserIds((prev) =>
                                    prev.includes(u.id)
                                      ? prev.filter((id) => id !== u.id)
                                      : [...prev, u.id]
                                  )
                                }
                                className="w-4 h-4 rounded border-slate-300 text-[#1867FF] focus:ring-[#1867FF] cursor-pointer"
                              />
                            </td>
                            <td className="px-3 py-3.5 max-w-[200px] truncate">
                              <button
                                type="button"
                                onClick={() => onShowToast?.(`Viewing profile for ${u.name}`, 'info')}
                                className="font-bold text-[#1867FF] hover:underline text-left cursor-pointer truncate max-w-full"
                              >
                                {u.name}
                              </button>
                            </td>
                            <td className="px-3 py-3.5 font-medium text-slate-700 max-w-[215px] truncate">{u.email}</td>
                            <td className="px-3 py-3.5 text-slate-700 max-w-[180px] truncate" title={u.accounts}>
                              {u.accounts}
                            </td>
                            <td className="px-3 py-3.5 text-slate-600 tabular-nums whitespace-nowrap">
                              {u.lastActive}
                            </td>
                            <td className="px-3 py-3.5">
                              <span
                                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                                  u.status === 'Active'
                                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/70'
                                    : 'bg-slate-100 text-slate-600 border border-slate-200'
                                }`}
                              >
                                {u.status}
                              </span>
                            </td>
                            <td className="px-3 py-3.5 text-right pr-5 relative">
                              <button
                                type="button"
                                onClick={() =>
                                  setOpenUserActionId((cur) => (cur === u.id ? null : u.id))
                                }
                                className="w-8 h-8 rounded-lg hover:bg-slate-100 inline-flex items-center justify-center text-slate-500 cursor-pointer"
                              >
                                <MoreVertical size={15} />
                              </button>
                              {openUserActionId === u.id && (
                                <>
                                  <div
                                    className="fixed inset-0 z-20"
                                    onClick={() => setOpenUserActionId(null)}
                                  />
                                  <div className="absolute right-6 top-full mt-1 w-40 bg-white border border-slate-200 rounded-xl shadow-lg p-1 z-30 text-left">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setAgencyUsers((prev) =>
                                          prev.map((row) =>
                                            row.id === u.id
                                              ? {
                                                  ...row,
                                                  status: row.status === 'Active' ? 'Inactive' : 'Active',
                                                }
                                              : row
                                          )
                                        );
                                        setOpenUserActionId(null);
                                        onShowToast?.(`Updated status for ${u.name}`, 'success');
                                      }}
                                      className="w-full px-3 py-1.5 rounded-lg text-[12px] font-bold text-slate-700 hover:bg-slate-50 text-left cursor-pointer"
                                    >
                                      {u.status === 'Active' ? 'Mark Inactive' : 'Mark Active'}
                                    </button>
                                  </div>
                                </>
                              )}
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan={7} className="px-6 py-10 text-center text-slate-500 font-medium">
                          No agency users match "{userSearch}".
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pagination */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <button
                type="button"
                disabled={userPage <= 1}
                onClick={() => setUserPage((p) => Math.max(1, p - 1))}
                className="w-8 h-8 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft size={14} />
              </button>
              {Array.from({ length: totalUserPages }, (_, idx) => idx + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => setUserPage(pageNum)}
                  className={`w-8 h-8 rounded-lg border text-[12px] font-extrabold flex items-center justify-center transition-colors cursor-pointer ${
                    userPage === pageNum
                      ? 'border-[#1867FF] bg-blue-50 text-[#1867FF]'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {pageNum}
                </button>
              ))}
              <button
                type="button"
                disabled={userPage >= totalUserPages}
                onClick={() => setUserPage((p) => Math.min(totalUserPages, p + 1))}
                className="w-8 h-8 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronRight size={14} />
              </button>

              <select
                value={userPageSize}
                onChange={(e) => {
                  setUserPageSize(Number(e.target.value));
                  setUserPage(1);
                }}
                className="h-8 px-2.5 rounded-lg border border-slate-200 bg-white text-[12px] font-bold text-slate-700 outline-none focus:border-[#1867FF] ml-1 cursor-pointer"
              >
                <option value={10}>10 / Page</option>
                <option value={20}>20 / Page</option>
              </select>
            </div>
          </div>
        )}

        {(activeNav === 'master' || activeNav === 'masters') && (
          <div className="max-w-[1320px] mx-auto space-y-5">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-[12.5px] font-medium text-slate-400">
              <span>Dashboard</span>
              <span>&gt;</span>
              <span className="font-bold text-slate-800">Masters</span>
            </div>

            {/* Title + Search + Filter + Add New Master */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[20px] font-black text-slate-900 tracking-tight">Masters</h2>
              <div className="flex flex-wrap items-center gap-2.5 relative">
                <div className="relative">
                  <Search
                    size={15}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                  />
                  <input
                    type="text"
                    value={masterSearch}
                    onChange={(e) => setMasterSearch(e.target.value)}
                    placeholder="Search"
                    className="h-10 w-64 pl-9 pr-3.5 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 placeholder:text-slate-400 outline-none focus:border-[#1867FF] focus:ring-2 focus:ring-[#1867FF]/15 transition-all"
                  />
                </div>

                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setIsMasterFilterOpen((v) => !v)}
                    className={`inline-flex items-center gap-2 h-10 px-4 rounded-xl border text-[12.5px] font-extrabold transition-colors cursor-pointer ${
                      masterStatusFilter !== 'All'
                        ? 'border-[#1867FF] bg-blue-50 text-[#1867FF]'
                        : 'border-blue-400 bg-white hover:bg-blue-50 text-[#1867FF]'
                    }`}
                  >
                    <Filter size={14} />
                    <span>{masterStatusFilter === 'All' ? 'Filter' : `Filter: ${masterStatusFilter}`}</span>
                  </button>

                  {isMasterFilterOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-20"
                        onClick={() => setIsMasterFilterOpen(false)}
                      />
                      <div className="absolute right-0 top-full mt-2 w-44 bg-white border border-slate-200 rounded-xl shadow-lg p-1.5 z-30">
                        <div className="px-2.5 py-1 text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400 border-b border-slate-100 mb-1">
                          Status
                        </div>
                        {(['All', 'Active', 'Inactive'] as const).map((statusOpt) => (
                          <button
                            key={statusOpt}
                            type="button"
                            onClick={() => {
                              setMasterStatusFilter(statusOpt);
                              setIsMasterFilterOpen(false);
                            }}
                            className={`w-full px-2.5 py-1.5 rounded-lg text-left text-[12.5px] font-semibold flex items-center justify-between cursor-pointer ${
                              masterStatusFilter === statusOpt
                                ? 'bg-blue-50 text-[#1867FF]'
                                : 'text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            <span>{statusOpt}</span>
                            {masterStatusFilter === statusOpt && (
                              <Check size={13} className="text-[#1867FF]" />
                            )}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setEditingMasterId(null);
                    setMasterKeyName('');
                    setShowMasterKeyModal(true);
                  }}
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-[#1867FF] hover:bg-[#0E57E8] text-white text-[12.5px] font-extrabold shadow-xs active:scale-95 transition-all cursor-pointer"
                >
                  <Plus size={15} strokeWidth={2.4} />
                  <span>Add New Master</span>
                </button>
              </div>
            </div>

            {/* Masters Table */}
            <div className="bg-white border border-slate-200/85 rounded-2xl shadow-2xs overflow-visible">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/90 border-b border-slate-200/80 text-[12.5px] font-bold text-slate-800">
                      <th className="py-3.5 px-4 w-24">S.No</th>
                      <th className="py-3.5 px-4">Masters</th>
                      <th className="py-3.5 px-4">Date</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4 w-24 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-[13px]">
                    {(() => {
                      const q = masterSearch.trim().toLowerCase();
                      const filteredMasters = mastersList.filter((item) => {
                        const matchesQuery = !q || item.name.toLowerCase().includes(q);
                        const matchesStatus =
                          masterStatusFilter === 'All' || item.status === masterStatusFilter;
                        return matchesQuery && matchesStatus;
                      });

                      if (filteredMasters.length === 0) {
                        return (
                          <tr>
                            <td colSpan={5} className="py-16 px-4 text-center">
                              <span className="text-[14px] font-medium text-slate-800">
                                {mastersList.length === 0
                                  ? 'To add a New Master, click on + Add New Master button'
                                  : 'No masters match the current search or filter.'}
                              </span>
                            </td>
                          </tr>
                        );
                      }

                      return filteredMasters.map((item, idx) => (
                        <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3.5 px-4 font-semibold text-slate-700">{idx + 1}</td>
                          <td className="py-3.5 px-4 font-semibold text-[#1867FF]">{item.name}</td>
                          <td className="py-3.5 px-4 text-slate-600">{item.date}</td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`text-[12.5px] font-semibold ${
                                item.status === 'Active' ? 'text-slate-800' : 'text-slate-400'
                              }`}
                            >
                              {item.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-center relative">
                            <button
                              type="button"
                              aria-label={`Actions for ${item.name}`}
                              onClick={() =>
                                setOpenMasterActionId((prev) => (prev === item.id ? null : item.id))
                              }
                              className="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-500 inline-flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <MoreVertical size={15} />
                            </button>

                            {openMasterActionId === item.id && (
                              <>
                                <div
                                  className="fixed inset-0 z-20"
                                  onClick={() => setOpenMasterActionId(null)}
                                />
                                <div className="absolute right-8 top-10 w-36 bg-white border border-slate-200 rounded-xl shadow-lg p-1.5 z-30 text-left">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setEditingMasterId(item.id);
                                      setMasterKeyName(item.name);
                                      setShowMasterKeyModal(true);
                                      setOpenMasterActionId(null);
                                    }}
                                    className="w-full px-2.5 py-1.5 rounded-lg text-[12px] font-bold text-slate-700 hover:bg-slate-50 cursor-pointer text-left"
                                  >
                                    Edit Name
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setMastersList((prev) =>
                                        prev.map((m) =>
                                          m.id === item.id
                                            ? {
                                                ...m,
                                                status: m.status === 'Active' ? 'Inactive' : 'Active',
                                              }
                                            : m
                                        )
                                      );
                                      setOpenMasterActionId(null);
                                      onShowToast?.(`Updated status for "${item.name}"`, 'success');
                                    }}
                                    className="w-full px-2.5 py-1.5 rounded-lg text-[12px] font-bold text-slate-700 hover:bg-slate-50 cursor-pointer text-left"
                                  >
                                    Toggle Status
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setMastersList((prev) => prev.filter((m) => m.id !== item.id));
                                      setOpenMasterActionId(null);
                                      onShowToast?.(`Deleted "${item.name}"`, 'info');
                                    }}
                                    className="w-full px-2.5 py-1.5 rounded-lg text-[12px] font-bold text-red-600 hover:bg-red-50 cursor-pointer text-left"
                                  >
                                    Delete
                                  </button>
                                </div>
                              </>
                            )}
                          </td>
                        </tr>
                      ));
                    })()}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeNav === 'dealer-master' && (
          <div className="max-w-[1320px] mx-auto space-y-5">
            <div className="flex items-center gap-2 text-[12.5px] font-medium text-slate-400">
              <span>Dashboard</span>
              <span>&gt;</span>
              <span>Master</span>
              <span>&gt;</span>
              <span className="font-bold text-slate-800">Dealer Master</span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[20px] font-black text-slate-900 tracking-tight">Dealer Master</h2>
              <button
                type="button"
                onClick={() => onShowToast?.('Exported Dealer Master CSV', 'success')}
                className="inline-flex items-center gap-2 h-9 px-3.5 rounded-lg border border-blue-400 bg-white hover:bg-blue-50 text-[#1867FF] text-[12.5px] font-bold transition-colors cursor-pointer"
              >
                <Download size={14} />
                <span>Export Data</span>
              </button>
            </div>

            <div className="bg-white border border-slate-200/85 rounded-2xl shadow-2xs overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/90 border-b border-slate-200/80 text-[12.5px] font-bold text-slate-800">
                      <th className="py-3.5 px-4">Dealer Code</th>
                      <th className="py-3.5 px-4">Dealer Name</th>
                      <th className="py-3.5 px-4">Account</th>
                      <th className="py-3.5 px-4">City / State</th>
                      <th className="py-3.5 px-4">Channel</th>
                      <th className="py-3.5 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-[13px]">
                    {[
                      { code: 'BJ-DEL-101', name: 'Bajaj Auto Flagship - Connaught Place', account: 'Bajaj', location: 'New Delhi, Delhi', channel: 'bajaj mc', status: 'Active' },
                      { code: 'BJ-GUR-204', name: 'Chetak Experience Centre - Gurugram', account: 'Chetak EV', location: 'Gurugram, Haryana', channel: 'chetak', status: 'Active' },
                      { code: 'ND-VA-312', name: 'Tysons Premier Motors', account: 'NADA', location: 'Tysons, Virginia', channel: 'Automotive', status: 'Active' },
                      { code: 'SZ-MUM-118', name: 'Suzuki Apex Mobility - Andheri', account: 'Suzuki', location: 'Mumbai, Maharashtra', channel: 'Two Wheeler', status: 'Active' },
                      { code: 'TR-BLR-089', name: 'Keerthi Triumph Indiranagar', account: 'Triumph India', location: 'Bengaluru, Karnataka', channel: 'triumph', status: 'Active' },
                    ].map((dealer) => (
                      <tr key={dealer.code} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3.5 px-4 font-bold text-[#1867FF]">{dealer.code}</td>
                        <td className="py-3.5 px-4 font-semibold text-slate-800">{dealer.name}</td>
                        <td className="py-3.5 px-4 text-slate-700">{dealer.account}</td>
                        <td className="py-3.5 px-4 text-slate-600">{dealer.location}</td>
                        <td className="py-3.5 px-4 text-slate-600">{dealer.channel}</td>
                        <td className="py-3.5 px-4 font-semibold text-slate-800">{dealer.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeNav === 'product-master' && (
          <div className="max-w-[1320px] mx-auto space-y-5">
            <div className="flex items-center gap-2 text-[12.5px] font-medium text-slate-400">
              <span>Dashboard</span>
              <span>&gt;</span>
              <span>Master</span>
              <span>&gt;</span>
              <span className="font-bold text-slate-800">Product Master</span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[20px] font-black text-slate-900 tracking-tight">Product Master</h2>
              <button
                type="button"
                onClick={() => onShowToast?.('Exported Product Master CSV', 'success')}
                className="inline-flex items-center gap-2 h-9 px-3.5 rounded-lg border border-blue-400 bg-white hover:bg-blue-50 text-[#1867FF] text-[12.5px] font-bold transition-colors cursor-pointer"
              >
                <Download size={14} />
                <span>Export Data</span>
              </button>
            </div>

            <div className="bg-white border border-slate-200/85 rounded-2xl shadow-2xs overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/90 border-b border-slate-200/80 text-[12.5px] font-bold text-slate-800">
                      <th className="py-3.5 px-4">SKU Code</th>
                      <th className="py-3.5 px-4">Product Name</th>
                      <th className="py-3.5 px-4">Category</th>
                      <th className="py-3.5 px-4">Sub Category</th>
                      <th className="py-3.5 px-4">Account</th>
                      <th className="py-3.5 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-[13px]">
                    {[
                      { sku: 'PRD-BJ-400', name: 'Pulsar NS400Z', category: 'Motorcycles', sub: 'Sports', account: 'Bajaj', status: 'Active' },
                      { sku: 'PRD-CH-320', name: 'Chetak 3201 Special Edition', category: 'Electric Vehicles', sub: 'Scooter', account: 'Chetak EV', status: 'Active' },
                      { sku: 'PRD-TR-400', name: 'Speed 400', category: 'Motorcycles', sub: 'Modern Classic', account: 'Triumph India', status: 'Active' },
                      { sku: 'PRD-KTM-390', name: 'KTM 390 Duke', category: 'Motorcycles', sub: 'Naked Street', account: 'KTM Network', status: 'Active' },
                      { sku: 'PRD-SZ-125', name: 'Access 125 Ride Connect', category: 'Scooters', sub: 'Commuter', account: 'Suzuki', status: 'Active' },
                    ].map((prod) => (
                      <tr key={prod.sku} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3.5 px-4 font-bold text-[#1867FF]">{prod.sku}</td>
                        <td className="py-3.5 px-4 font-semibold text-slate-800">{prod.name}</td>
                        <td className="py-3.5 px-4 text-slate-700">{prod.category}</td>
                        <td className="py-3.5 px-4 text-slate-600">{prod.sub}</td>
                        <td className="py-3.5 px-4 text-slate-600">{prod.account}</td>
                        <td className="py-3.5 px-4 font-semibold text-slate-800">{prod.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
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
      {/* Add New Account Modal */}
      {showAddAccountModal && (
        <AddNewAccountModal
          onClose={() => setShowAddAccountModal(false)}
          onConfirm={handleConfirmNewAccount}
        />
      )}

      {/* Add Agency User Modal */}
      {showAddUserModal && (
        <AddAgencyUserModal
          onClose={() => setShowAddUserModal(false)}
          onSave={(payload) => {
            const next: AgencyUserRecord = {
              id: `u-${Date.now()}`,
              name: payload.name,
              email: payload.email,
              accounts: payload.accounts,
              lastActive: '--',
              status: 'Active',
            };
            setAgencyUsers((prev) => [next, ...prev]);
            setShowAddUserModal(false);
            setUserPage(1);
            onShowToast?.(`Added agency user "${next.name}"`, 'success');
          }}
        />
      )}

      {/* Master Key Modal */}
      {showMasterKeyModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans"
          role="dialog"
          aria-modal="true"
          aria-labelledby="master-key-modal-title"
        >
          <div
            className="fixed inset-0 bg-black/35 backdrop-blur-[2px]"
            onClick={() => {
              setShowMasterKeyModal(false);
              setEditingMasterId(null);
              setMasterKeyName('');
            }}
          />

          <div className="relative z-10 w-full max-w-[540px] bg-white rounded-2xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-slate-100/80 border-b border-slate-200 flex items-center justify-between shrink-0">
              <h3
                id="master-key-modal-title"
                className="text-[16px] font-extrabold text-slate-900"
              >
                {editingMasterId ? 'Edit Master Key' : 'Master Key'}
              </h3>
              <button
                type="button"
                aria-label="Close Master Key modal"
                onClick={() => {
                  setShowMasterKeyModal(false);
                  setEditingMasterId(null);
                  setMasterKeyName('');
                }}
                className="w-8 h-8 rounded-full hover:bg-slate-200/70 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Body & Footer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const trimmed = masterKeyName.trim();
                if (!trimmed) {
                  onShowToast?.('Please enter a Name for the Master Key.', 'error');
                  return;
                }
                const now = new Date();
                const formattedDate = `${String(now.getDate()).padStart(2, '0')}/${String(
                  now.getMonth() + 1
                ).padStart(2, '0')}/${now.getFullYear()}`;

                if (editingMasterId) {
                  setMastersList((prev) =>
                    prev.map((m) => (m.id === editingMasterId ? { ...m, name: trimmed } : m))
                  );
                  onShowToast?.(`Updated Master "${trimmed}"`, 'success');
                } else {
                  setMastersList((prev) => [
                    {
                      id: `mst-${Date.now()}`,
                      name: trimmed,
                      date: formattedDate,
                      status: 'Active',
                    },
                    ...prev,
                  ]);
                  onShowToast?.(`Added Master "${trimmed}"`, 'success');
                }
                setShowMasterKeyModal(false);
                setEditingMasterId(null);
                setMasterKeyName('');
              }}
              className="flex flex-col"
            >
              <div className="p-6 bg-white">
                <label
                  htmlFor="master-key-name-input"
                  className="block text-[12.5px] font-bold text-slate-800 mb-1.5"
                >
                  Name
                </label>
                <input
                  id="master-key-name-input"
                  type="text"
                  autoFocus
                  value={masterKeyName}
                  onChange={(e) => setMasterKeyName(e.target.value)}
                  placeholder="Enter Name"
                  className="w-full h-10 px-3.5 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 placeholder:text-slate-400 outline-none focus:border-[#1867FF] focus:ring-2 focus:ring-[#1867FF]/15 transition-all"
                />
              </div>

              <div className="px-6 py-4 border-t border-slate-200 bg-white flex items-center justify-end gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setShowMasterKeyModal(false);
                    setEditingMasterId(null);
                    setMasterKeyName('');
                  }}
                  className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-[12.5px] font-bold text-slate-700 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#1867FF] hover:bg-[#0E57E8] text-white text-[12.5px] font-extrabold shadow-xs active:scale-95 transition-all cursor-pointer"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
