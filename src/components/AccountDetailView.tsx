import React, { useState, useMemo } from 'react';
import {
  AlertTriangle,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  Eye,
  EyeOff,
  Filter,
  MoreVertical,
  Pencil,
  Plus,
  Search,
  UserPlus,
} from 'lucide-react';
import { AddNewUserModal, BulkUploadModal } from './AccountUsersModals';
import { AccountOnboardingTab } from './AccountOnboardingTab';
import { UserLimitSelect } from './UserLimitSelect';

export interface AccountServiceSubscription {
  name: string;
  endDate: string;
  userLimit: string;
}

export interface AccountDetailUser {
  id: string;
  name: string;
  email: string;
  applications: string;
  lastActive: string;
  status: 'Active' | 'Inactive';
}

export interface AccountRecord {
  id: string;
  name: string;
  activeService: number;
  usersCount: number;
  status: 'Active' | 'Inactive';
  owner?: string;
  email?: string;
  companyAddress?: string;
  country?: string;
  state?: string;
  city?: string;
  zipCode?: string;
  industry?: string;
  contactNumber?: string;
  productMaster?: string;
  languages?: string[];
  clientType?: 'Brand' | 'Hyperlocal';
  domainAbbr?: string;
  billingType?: string;
  secretKey?: string;
  services?: AccountServiceSubscription[];
  accountUsers?: AccountDetailUser[];
}

interface AccountDetailViewProps {
  account: AccountRecord;
  onBack: () => void;
  onUpdateAccount: (updated: AccountRecord) => void;
  onShowToast?: (message: string, type?: 'success' | 'info' | 'error') => void;
}

const ALL_SERVICES = [
  'GeoBiz',
  'ContentX',
  'BAM',
  'Socionix',
  'Campnex',
  'TrendVizor',
  'Vizorex',
  'SalesConnect',
  'Mint360',
] as const;

const USER_LIMIT_OPTIONS = ['10', '20', '50', '100', '200', '500', '1000', '1500', '2000', '3000'];

export function AccountDetailView({
  account,
  onBack,
  onUpdateAccount,
  onShowToast,
}: AccountDetailViewProps) {
  const [activeTab, setActiveTab] = useState<'info' | 'services' | 'users' | 'onboarding'>('info');
  const [showSecret, setShowSecret] = useState(false);
  const [copiedSecret, setCopiedSecret] = useState(false);
  const [isEditingInfo, setIsEditingInfo] = useState(false);

  // Editable basic info draft
  const [draftInfo, setDraftInfo] = useState({
    name: account.name,
    owner: account.owner || 'Admin',
    email: account.email || 'Ashrotriya@Bajajauto.Co.In',
    companyAddress: account.companyAddress || `${account.name} India`,
    country: account.country || 'India',
    state: account.state || 'State1',
    city: account.city || 'Gurugram',
    zipCode: account.zipCode || '122016',
    industry: account.industry || 'Automotive',
    contactNumber: account.contactNumber || '+919130003811',
    productMaster: account.productMaster || 'NA',
    clientType: (account.clientType || 'Hyperlocal') as 'Brand' | 'Hyperlocal',
    languages: (account.languages && account.languages.length > 0 ? account.languages : ['English']).join(', '),
    domainAbbr: account.domainAbbr || account.name,
    billingType: account.billingType || 'NA',
  });

  // Services state
  const activeServices: AccountServiceSubscription[] = account.services || [];
  const otherServices = ALL_SERVICES.filter(
    (svc) => !activeServices.some((s) => s.name.toLowerCase() === svc.toLowerCase())
  );
  const [editingDateService, setEditingDateService] = useState<string | null>(null);
  const [tempDateVal, setTempDateVal] = useState('');
  const [cancelConfirmService, setCancelConfirmService] = useState<string | null>(null);

  // Users tab state
  const accountUsers: AccountDetailUser[] = account.accountUsers || [];
  const [userSearch, setUserSearch] = useState('');
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [filterSearch, setFilterSearch] = useState('');
  const [stagedFilterApps, setStagedFilterApps] = useState<string[]>([]);
  const [appliedFilterApps, setAppliedFilterApps] = useState<string[]>([]);
  const [expandedFilterApp, setExpandedFilterApp] = useState<string | null>(null);
  const [stagedFilterRoles, setStagedFilterRoles] = useState<Record<string, string[]>>({});
  const [selectedUserIds, setSelectedUserIds] = useState<string[]>([]);
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [showBulkUploadModal, setShowBulkUploadModal] = useState(false);

  const FILTER_APPS_LIST = [
    'ContentX',
    'GeoBiz',
    'TrendVizor',
    'Mint360',
    'SalesConnect',
    'BAM',
    'Socionix',
    'Campnex',
    'Vizorex',
  ];

  const secretKeyValue =
    account.secretKey || `glc_live_${account.id}_${account.name.toLowerCase().replace(/[^a-z0-9]/g, '')}_98f4a21c`;

  const filteredUsers = useMemo(() => {
    const q = userSearch.trim().toLowerCase();
    return accountUsers.filter((u) => {
      if (
        appliedFilterApps.length > 0 &&
        !appliedFilterApps.some((app) => u.applications.toLowerCase().includes(app.toLowerCase()))
      ) {
        return false;
      }
      if (
        q &&
        !u.name.toLowerCase().includes(q) &&
        !u.email.toLowerCase().includes(q) &&
        !u.applications.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [accountUsers, userSearch, appliedFilterApps]);

  const handleCopySecret = () => {
    navigator.clipboard?.writeText(secretKeyValue);
    setCopiedSecret(true);
    onShowToast?.('Account secret key copied to clipboard', 'success');
    setTimeout(() => setCopiedSecret(false), 1800);
  };

  const handleSaveDetails = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateAccount({
      ...account,
      name: draftInfo.name.trim() || account.name,
      owner: draftInfo.owner.trim() || 'Admin',
      email: draftInfo.email.trim(),
      companyAddress: draftInfo.companyAddress.trim(),
      country: draftInfo.country.trim(),
      state: draftInfo.state.trim(),
      city: draftInfo.city.trim(),
      zipCode: draftInfo.zipCode.trim(),
      industry: draftInfo.industry.trim(),
      contactNumber: draftInfo.contactNumber.trim(),
      productMaster: draftInfo.productMaster.trim() || 'NA',
      clientType: draftInfo.clientType,
      languages: draftInfo.languages
        .split(',')
        .map((l) => l.trim())
        .filter(Boolean),
      domainAbbr: draftInfo.domainAbbr.trim(),
      billingType: draftInfo.billingType.trim() || 'NA',
    });
    setIsEditingInfo(false);
    onShowToast?.(`Updated account details for ${draftInfo.name || account.name}`, 'success');
  };

  const handleUpdateServiceLimit = (serviceName: string, nextLimit: string) => {
    const updatedServices = activeServices.map((s) =>
      s.name === serviceName ? { ...s, userLimit: nextLimit } : s
    );
    onUpdateAccount({
      ...account,
      services: updatedServices,
      activeService: updatedServices.length,
    });
    onShowToast?.(`Updated ${serviceName} user limit to ${nextLimit}`, 'success');
  };

  const handleSaveServiceDate = (serviceName: string) => {
    if (!tempDateVal.trim()) {
      setEditingDateService(null);
      return;
    }
    const updatedServices = activeServices.map((s) =>
      s.name === serviceName ? { ...s, endDate: tempDateVal.trim() } : s
    );
    onUpdateAccount({
      ...account,
      services: updatedServices,
    });
    setEditingDateService(null);
    onShowToast?.(`Updated subscription end date for ${serviceName}`, 'success');
  };

  const handleCancelSubscription = (serviceName: string) => {
    const updatedServices = activeServices.filter((s) => s.name !== serviceName);
    onUpdateAccount({
      ...account,
      services: updatedServices,
      activeService: updatedServices.length,
    });
    onShowToast?.(`Cancelled ${serviceName} subscription`, 'info');
  };

  const handleSubscribeService = (serviceName: string) => {
    const updatedServices: AccountServiceSubscription[] = [
      ...activeServices,
      { name: serviceName, endDate: '31/12/2026', userLimit: '100' },
    ];
    onUpdateAccount({
      ...account,
      services: updatedServices,
      activeService: updatedServices.length,
    });
    onShowToast?.(`Subscribed ${account.name} to ${serviceName}`, 'success');
  };

  const handleExportAccountUsers = () => {
    const headers = ['Name', 'Email', 'Applications', 'Last Active', 'Status'];
    const csvRows = [
      headers.join(','),
      ...filteredUsers.map((u) =>
        [u.name, u.email, u.applications, u.lastActive, u.status]
          .map((cell) => `"${cell.replace(/"/g, '""')}"`)
          .join(',')
      ),
    ];
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${account.name.replace(/\s+/g, '_')}_Users.csv`;
    link.click();
    URL.revokeObjectURL(url);
    onShowToast?.(`Exported ${filteredUsers.length} users for ${account.name}`, 'success');
  };

  const infoGridItems = [
    { label: 'Account Name', value: account.name },
    { label: 'Account Owner', value: account.owner || 'Admin' },
    { label: 'Email Address', value: account.email || 'Ashrotriya@Bajajauto.Co.In' },
    { label: 'Company Address', value: account.companyAddress || `${account.name} India` },
    { label: 'Country', value: account.country || 'India' },
    { label: 'State', value: account.state || 'State1' },
    { label: 'City', value: account.city || 'Gurugram' },
    { label: 'Postal / Zip Code', value: account.zipCode || '122016' },
    { label: 'Industry', value: account.industry || 'Automotive' },
    { label: 'Contact Number', value: account.contactNumber || '+919130003811' },
    { label: 'Status', value: account.status },
    { label: 'Product Master', value: account.productMaster || 'NA' },
    { label: 'Client Type', value: account.clientType || 'Hyperlocal' },
    {
      label: 'Preferred Languages',
      value:
        account.languages && account.languages.length > 0
          ? account.languages.join(', ')
          : 'English',
    },
    { label: 'Preferred Domain Abbreviation', value: account.domainAbbr || account.name },
    { label: 'Billing Type', value: account.billingType || 'NA' },
  ];

  return (
    <div className="max-w-[1320px] mx-auto space-y-5 font-sans">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-[13px] font-normal text-text-tertiary">
        <button
          type="button"
          onClick={onBack}
          className="hover:text-primary transition-colors cursor-pointer"
        >
          Accounts
        </button>
        <span>&gt;</span>
        <span className="font-normal text-text-primary">{account.name}</span>
      </div>

      {/* Tabs Strip */}
      <div className="bg-bg-surface border border-border-default/85 rounded-xl px-6 flex items-center gap-7 shadow-2xs">
        {[
          { id: 'info' as const, label: 'Account Info' },
          { id: 'services' as const, label: 'Active Services' },
          { id: 'users' as const, label: 'Users' },
          { id: 'onboarding' as const, label: 'Onboarding' },
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`py-3.5 text-[13px] font-normal border-b-2 transition-colors cursor-pointer ${
                isActive
                  ? 'border-primary text-primary'
                  : 'border-transparent text-text-secondary hover:text-text-primary'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: ACCOUNT INFO */}
      {activeTab === 'info' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[14.5px] font-bold uppercase tracking-wide text-text-primary">
              Account Information
            </h2>
            <button
              type="button"
              onClick={() => setIsEditingInfo((v) => !v)}
              className="inline-flex items-center gap-2 h-9 px-4 rounded-xl bg-primary hover:bg-primary-dark text-white text-[13px] font-normal shadow-xs active:scale-95 transition-all cursor-pointer"
            >
              <Pencil size={13} />
              <span>{isEditingInfo ? 'Cancel Edit' : 'Edit Details'}</span>
            </button>
          </div>

          <div className="bg-bg-surface border border-border-default/85 rounded-xl p-6 sm:p-7 shadow-2xs">
            {isEditingInfo ? (
              <form onSubmit={handleSaveDetails} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { key: 'name', label: 'Account Name' },
                    { key: 'owner', label: 'Account Owner' },
                    { key: 'email', label: 'Email Address' },
                    { key: 'companyAddress', label: 'Company Address' },
                    { key: 'country', label: 'Country' },
                    { key: 'state', label: 'State' },
                    { key: 'city', label: 'City' },
                    { key: 'zipCode', label: 'Postal / Zip Code' },
                    { key: 'industry', label: 'Industry' },
                    { key: 'contactNumber', label: 'Contact Number' },
                    { key: 'productMaster', label: 'Product Master' },
                    { key: 'languages', label: 'Preferred Languages' },
                    { key: 'domainAbbr', label: 'Preferred Domain Abbreviation' },
                    { key: 'billingType', label: 'Billing Type' },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="block text-[12px] font-normal text-text-secondary mb-1">
                        {field.label}
                      </label>
                      <input
                        type="text"
                        value={draftInfo[field.key as keyof typeof draftInfo] as string}
                        onChange={(e) =>
                          setDraftInfo((prev) => ({ ...prev, [field.key]: e.target.value }))
                        }
                        className="w-full h-9 px-3 rounded-xl border border-border-default bg-bg-page/70 focus:bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:border-primary"
                      />
                    </div>
                  ))}
                  <div>
                    <label className="block text-[12px] font-normal text-text-secondary mb-1">
                      Client Type
                    </label>
                    <select
                      value={draftInfo.clientType}
                      onChange={(e) =>
                        setDraftInfo((prev) => ({
                          ...prev,
                          clientType: e.target.value as 'Brand' | 'Hyperlocal',
                        }))
                      }
                      className="w-full h-9 px-3 rounded-xl border border-border-default bg-bg-page/70 focus:bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:border-primary"
                    >
                      <option value="Brand">Brand</option>
                      <option value="Hyperlocal">Hyperlocal</option>
                    </select>
                  </div>
                </div>
                <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-border-default">
                  <button
                    type="button"
                    onClick={() => setIsEditingInfo(false)}
                    className="px-4 py-2 rounded-xl border border-border-default text-[12px] font-normal text-text-secondary hover:bg-bg-surface-secondary cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-primary hover:bg-primary-dark text-white text-[12px] font-normal cursor-pointer"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
                {infoGridItems.map((item) => (
                  <div key={item.label}>
                    <div className="text-[12px] font-normal text-text-secondary mb-1">
                      {item.label}
                    </div>
                    <div className="text-[14px] font-normal text-text-primary break-words">
                      {item.value}
                    </div>
                  </div>
                ))}

                {/* Account Secret Key */}
                <div className="sm:col-span-2 lg:col-span-1">
                  <div className="text-[12px] font-normal text-text-secondary mb-1.5">
                    Account Secret Key
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[13px] font-sans tabular-nums font-normal text-text-primary tracking-wider truncate">
                      {showSecret ? secretKeyValue : '••••••••••••••••••••••••••••••••'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowSecret((v) => !v)}
                      className="w-7 h-7 rounded-lg border border-border-default bg-bg-surface hover:bg-bg-surface-secondary text-text-secondary flex items-center justify-center shrink-0 cursor-pointer"
                      aria-label={showSecret ? 'Hide secret key' : 'Reveal secret key'}
                    >
                      {showSecret ? <Eye size={13} /> : <EyeOff size={13} />}
                    </button>
                    <button
                      type="button"
                      onClick={handleCopySecret}
                      className="w-7 h-7 rounded-lg border border-border-default bg-bg-surface hover:bg-bg-surface-secondary text-text-secondary flex items-center justify-center shrink-0 cursor-pointer"
                      aria-label="Copy secret key"
                    >
                      {copiedSecret ? (
                        <Check size={13} className="text-success-dark" />
                      ) : (
                        <Copy size={13} />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: ACTIVE SERVICES */}
      {activeTab === 'services' && (
        <div className="space-y-6">
          {/* ACTIVE SERVICES TABLE */}
          <div className="space-y-3">
            <h2 className="text-[14.5px] font-bold uppercase tracking-wide text-text-primary">
              Active Services
            </h2>
            <div className="bg-bg-surface border border-border-default/85 rounded-xl shadow-2xs overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-bg-page/70 border-b border-border-default/80 text-[12px] font-bold text-text-secondary">
                    <tr>
                      <th className="px-6 py-3.5">Services</th>
                      <th className="px-6 py-3.5">Subscription End Date</th>
                      <th className="px-6 py-3.5">User Limit</th>
                      <th className="px-6 py-3.5 text-right pr-8">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-default text-[13px]">
                    {activeServices.length > 0 ? (
                      activeServices.map((svc) => (
                        <tr key={svc.name} className="hover:bg-bg-surface-secondary/60 transition-colors">
                          <td className="px-6 py-3.5 font-normal text-text-primary">{svc.name}</td>
                          <td className="px-6 py-3.5">
                            {editingDateService === svc.name ? (
                              <div className="inline-flex items-center gap-1.5">
                                <input
                                  type="text"
                                  value={tempDateVal}
                                  onChange={(e) => setTempDateVal(e.target.value)}
                                  placeholder="DD/MM/YYYY"
                                  className="h-8 w-28 px-2 rounded-lg border border-primary/40 text-[12px] font-normal text-text-primary outline-none"
                                />
                                <button
                                  type="button"
                                  onClick={() => handleSaveServiceDate(svc.name)}
                                  className="px-2 py-1 rounded-md bg-primary text-white text-[11px] font-normal cursor-pointer"
                                >
                                  Save
                                </button>
                              </div>
                            ) : (
                              <div className="inline-flex items-center gap-3">
                                <span className="font-normal text-text-secondary tabular-nums">
                                  {svc.endDate}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingDateService(svc.name);
                                    setTempDateVal(svc.endDate);
                                  }}
                                  className="w-6 h-6 rounded-md border border-border-default bg-bg-surface hover:bg-bg-surface-secondary text-text-secondary flex items-center justify-center cursor-pointer"
                                  aria-label={`Edit end date for ${svc.name}`}
                                >
                                  <Pencil size={11} />
                                </button>
                              </div>
                            )}
                          </td>
                          <td className="px-6 py-3.5">
                            <UserLimitSelect
                              value={svc.userLimit}
                              options={USER_LIMIT_OPTIONS}
                              ariaLabel={`User limit for ${svc.name}`}
                              onChange={(val) => handleUpdateServiceLimit(svc.name, val)}
                            />
                          </td>
                          <td className="px-6 py-3.5 text-right pr-8">
                            <button
                              type="button"
                              onClick={() => setCancelConfirmService(svc.name)}
                              className="text-[13px] font-normal text-error hover:text-on-error-container hover:underline cursor-pointer"
                            >
                              Cancel Subscription
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4} className="px-6 py-8 text-center text-text-secondary font-normal">
                          No active subscriptions configured for this account. Subscribe below.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* OTHER SERVICES TABLE */}
          {otherServices.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-[14.5px] font-bold uppercase tracking-wide text-text-primary">
                Other Services
              </h2>
              <div className="bg-bg-surface border border-border-default/85 rounded-xl shadow-2xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-bg-page/70 border-b border-border-default/80 text-[12px] font-bold text-text-secondary">
                      <tr>
                        <th className="px-6 py-3.5">Services</th>
                        <th className="px-6 py-3.5 text-right pr-8">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-default text-[13px]">
                      {otherServices.map((svcName) => (
                        <tr key={svcName} className="hover:bg-bg-surface-secondary/60 transition-colors">
                          <td className="px-6 py-3.5 font-normal text-text-primary">{svcName}</td>
                          <td className="px-6 py-3.5 text-right pr-8">
                            <button
                              type="button"
                              onClick={() => handleSubscribeService(svcName)}
                              className="px-4 py-1.5 rounded-lg bg-primary hover:bg-primary-dark text-white text-[12px] font-normal shadow-2xs active:scale-95 transition-all cursor-pointer"
                            >
                              Subscribe
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: USERS */}
      {activeTab === 'users' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[14.5px] font-bold text-text-primary tracking-tight">Accounts</h2>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none"
                />
                <input
                  type="text"
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  placeholder="Search"
                  className="h-9 w-56 pl-9 pr-3.5 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary placeholder:text-text-tertiary outline-none focus:border-primary"
                />
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowFilterMenu((v) => !v)}
                  className={`inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl border text-[13px] font-normal cursor-pointer transition-colors ${
                    appliedFilterApps.length > 0
                      ? 'border-primary bg-primary-container text-primary'
                      : 'border-primary/25 bg-bg-surface hover:bg-primary-container/60 text-primary'
                  }`}
                >
                  <Filter size={13} />
                  <span>Filter{appliedFilterApps.length > 0 ? ` (${appliedFilterApps.length})` : ''}</span>
                </button>
                {showFilterMenu && (
                  <>
                    <div
                      className="fixed inset-0 z-20"
                      onClick={() => setShowFilterMenu(false)}
                    />
                    <div className="absolute right-0 top-full mt-2 w-72 bg-bg-surface border border-border-default rounded-xl shadow-lg p-3 z-30">
                      {/* Header: Clear filters | Apply */}
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <button
                          type="button"
                          onClick={() => {
                            setStagedFilterApps([]);
                            setStagedFilterRoles({});
                            setAppliedFilterApps([]);
                            setFilterSearch('');
                          }}
                          className="text-[13px] font-normal text-primary hover:underline cursor-pointer"
                        >
                          Clear filters
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setAppliedFilterApps(stagedFilterApps);
                            setShowFilterMenu(false);
                          }}
                          className="px-3.5 py-1.5 rounded-lg bg-primary hover:bg-primary-dark text-white text-[12px] font-normal cursor-pointer"
                        >
                          Apply
                        </button>
                      </div>

                      {/* Search Bar */}
                      <div className="relative mb-2">
                        <Search
                          size={14}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none"
                        />
                        <input
                          type="text"
                          value={filterSearch}
                          onChange={(e) => setFilterSearch(e.target.value)}
                          placeholder="Search"
                          className="w-full h-9 pl-8 pr-3 rounded-lg border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary placeholder:text-text-tertiary outline-none focus:border-primary"
                        />
                      </div>

                      {/* Apps Accordion Checkbox List */}
                      <div className="max-h-64 overflow-y-auto custom-scrollbar divide-y divide-border-default">
                        {FILTER_APPS_LIST.filter((app) =>
                          app.toLowerCase().includes(filterSearch.trim().toLowerCase())
                        ).map((app) => {
                          const isChecked = stagedFilterApps.includes(app);
                          const isExpanded = expandedFilterApp === app;
                          const selectedRoles = stagedFilterRoles[app] || [];
                          return (
                            <div key={app} className="py-1">
                              <div className="flex items-center justify-between gap-2 px-1 py-1.5 hover:bg-bg-surface-secondary rounded-lg">
                                <label className="flex items-center gap-2.5 flex-1 min-w-0 cursor-pointer">
                                  <input
                                    type="checkbox"
                                    checked={isChecked}
                                    onChange={() =>
                                      setStagedFilterApps((prev) =>
                                        prev.includes(app)
                                          ? prev.filter((item) => item !== app)
                                          : [...prev, app]
                                      )
                                    }
                                    className="w-4 h-4 rounded border-border-emphasis text-primary focus:ring-primary cursor-pointer"
                                  />
                                  <span className="text-[13px] font-normal text-text-primary truncate">
                                    {app}
                                  </span>
                                </label>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedFilterApp((cur) => (cur === app ? null : app))
                                  }
                                  className="w-6 h-6 rounded flex items-center justify-center text-text-secondary hover:bg-bg-surface-secondary cursor-pointer"
                                  aria-label={`Expand roles for ${app}`}
                                >
                                  {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                                </button>
                              </div>

                              {isExpanded && (
                                <div className="pl-7 pr-2 pb-1.5 flex flex-col gap-1">
                                  {['Admin', 'Viewer'].map((role) => (
                                    <label
                                      key={role}
                                      className="flex items-center gap-2 py-0.5 text-[12px] text-text-secondary cursor-pointer"
                                    >
                                      <input
                                        type="checkbox"
                                        checked={selectedRoles.includes(role)}
                                        onChange={() =>
                                          setStagedFilterRoles((prev) => {
                                            const cur = prev[app] || [];
                                            return {
                                              ...prev,
                                              [app]: cur.includes(role)
                                                ? cur.filter((r) => r !== role)
                                                : [...cur, role],
                                            };
                                          })
                                        }
                                        className="w-3.5 h-3.5 rounded border-border-emphasis text-primary cursor-pointer"
                                      />
                                      <span>{role}</span>
                                    </label>
                                  ))}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={handleExportAccountUsers}
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl border border-primary/25 bg-bg-surface hover:bg-primary-container/60 text-primary text-[13px] font-normal cursor-pointer"
              >
                <Download size={13} />
                <span>Export Data</span>
              </button>

              <button
                type="button"
                onClick={() => setShowBulkUploadModal(true)}
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl border border-primary/25 bg-bg-surface hover:bg-primary-container/60 text-primary text-[13px] font-normal cursor-pointer"
              >
                <Plus size={13} />
                <span>Bulk Upload</span>
              </button>

              <button
                type="button"
                onClick={() => setShowAddUserModal(true)}
                className="inline-flex items-center gap-1.5 h-9 px-4 rounded-xl bg-primary hover:bg-primary-dark text-white text-[13px] font-normal shadow-xs active:scale-95 transition-all cursor-pointer"
              >
                <UserPlus size={14} />
                <span>Add User</span>
              </button>
            </div>
          </div>

          <div className="bg-bg-surface border border-border-default/85 rounded-xl shadow-2xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-bg-page/70 border-b border-border-default/80 text-[12px] font-bold text-text-secondary">
                  <tr>
                    <th className="pl-5 pr-2 py-3.5 w-10">
                      <input
                        type="checkbox"
                        checked={
                          filteredUsers.length > 0 &&
                          filteredUsers.every((u) => selectedUserIds.includes(u.id))
                        }
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedUserIds(filteredUsers.map((u) => u.id));
                          } else {
                            setSelectedUserIds([]);
                          }
                        }}
                        className="w-4 h-4 rounded border-border-emphasis text-primary focus:ring-primary cursor-pointer"
                      />
                    </th>
                    <th className="px-4 py-3.5">Name</th>
                    <th className="px-4 py-3.5">Email</th>
                    <th className="px-4 py-3.5">Applications</th>
                    <th className="px-4 py-3.5">Last Active</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5 text-right pr-6">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-default text-[13px]">
                  {filteredUsers.length > 0 ? (
                    filteredUsers.map((u) => (
                      <tr key={u.id} className="hover:bg-bg-surface-secondary/70">
                        <td className="pl-5 pr-2 py-3.5">
                          <input
                            type="checkbox"
                            checked={selectedUserIds.includes(u.id)}
                            onChange={() =>
                              setSelectedUserIds((prev) =>
                                prev.includes(u.id)
                                  ? prev.filter((id) => id !== u.id)
                                  : [...prev, u.id]
                              )
                            }
                            className="w-4 h-4 rounded border-border-emphasis text-primary focus:ring-primary cursor-pointer"
                          />
                        </td>
                        <td className="px-4 py-3.5 font-normal text-primary">{u.name}</td>
                        <td className="px-4 py-3.5 font-normal text-text-secondary">{u.email}</td>
                        <td className="px-4 py-3.5 text-text-secondary">{u.applications}</td>
                        <td className="px-4 py-3.5 text-text-secondary tabular-nums">{u.lastActive}</td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[12px] font-normal ${
                              u.status === 'Active'
                                ? 'bg-success-container text-on-success-container border border-success/70'
                                : 'bg-bg-surface-secondary text-text-secondary border border-border-default'
                            }`}
                          >
                            {u.status}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-right pr-6">
                          <button
                            type="button"
                            onClick={() => {
                              const toggled = accountUsers.map((row) =>
                                row.id === u.id
                                  ? {
                                      ...row,
                                      status: (row.status === 'Active' ? 'Inactive' : 'Active') as
                                        | 'Active'
                                        | 'Inactive',
                                    }
                                  : row
                              );
                              onUpdateAccount({ ...account, accountUsers: toggled });
                              onShowToast?.(`Toggled status for ${u.name}`, 'info');
                            }}
                            className="w-8 h-8 rounded-lg hover:bg-bg-surface-secondary inline-flex items-center justify-center text-text-secondary cursor-pointer"
                            title="Toggle Active / Inactive"
                          >
                            <MoreVertical size={15} />
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="px-6 py-12 text-center">
                        <div className="text-[14px] font-normal text-text-secondary">
                          No users has been created for your account yet.
                        </div>
                        <div className="text-[13px] text-text-secondary mt-1.5">
                          Please click on{' '}
                          <button
                            type="button"
                            onClick={() => setShowAddUserModal(true)}
                            className="font-normal text-primary hover:underline cursor-pointer"
                          >
                            Add User.
                          </button>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: ONBOARDING */}
      {activeTab === 'onboarding' && (
        <AccountOnboardingTab
          accountName={account.name}
          onShowToast={onShowToast}
        />
      )}

      {/* Add New User Modal */}
      {showAddUserModal && (
        <AddNewUserModal
          accountName={account.name}
          onClose={() => setShowAddUserModal(false)}
          onSave={(newUser) => {
            const nextUsers = [newUser, ...accountUsers];
            onUpdateAccount({
              ...account,
              accountUsers: nextUsers,
              usersCount: account.usersCount + 1,
            });
            setShowAddUserModal(false);
            onShowToast?.(`Added user "${newUser.name}" to ${account.name}`, 'success');
          }}
        />
      )}

      {/* Bulk Upload Modal */}
      {showBulkUploadModal && (
        <BulkUploadModal
          accountName={account.name}
          onClose={() => setShowBulkUploadModal(false)}
          onShowToast={onShowToast}
        />
      )}

      {/* Cancel Subscription Confirmation Popup */}
      {cancelConfirmService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Confirm cancel subscription"
        >
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={() => setCancelConfirmService(null)}
          />
          <div className="relative bg-bg-surface rounded-[20px] shadow-2xl max-w-md w-full overflow-hidden border border-border-default/90 p-6 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-error-container border border-error-container flex items-center justify-center text-error mb-4">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <h3 className="text-[16px] font-bold text-text-primary tracking-tight mb-2">
              Cancel {cancelConfirmService} Subscription?
            </h3>
            <p className="text-[13px] font-normal text-text-secondary mb-6 leading-relaxed">
              Are you sure you want to cancel{' '}
              <span className="font-normal text-text-primary">{cancelConfirmService}</span>{' '}
              for <span className="font-normal text-text-primary">{account.name}</span>? Users under this account will lose access to this service.
            </p>

            <div className="flex w-full gap-3">
              <button
                type="button"
                onClick={() => setCancelConfirmService(null)}
                className="flex-1 h-10 rounded-xl border border-border-default bg-bg-surface hover:bg-bg-surface-secondary text-[13px] font-normal text-text-secondary transition-colors cursor-pointer"
              >
                Keep Subscription
              </button>
              <button
                type="button"
                onClick={() => {
                  handleCancelSubscription(cancelConfirmService);
                  setCancelConfirmService(null);
                }}
                className="flex-1 h-10 rounded-xl bg-error-strong hover:bg-rose-700 text-white text-[13px] font-normal transition-colors shadow-sm cursor-pointer"
              >
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
