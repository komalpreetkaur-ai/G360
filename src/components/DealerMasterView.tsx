import React, { useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Filter,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { BulkUploadModal } from './AccountUsersModals';

export interface VirtualNumberEntry {
  id: string;
  type: string;
  virtualNumber: string;
  salesForwardingNumber: string;
  serviceForwardingNumber: string;
}

export interface CustomFieldEntry {
  id: string;
  fieldName: string;
  value: string;
}

export interface DealerMasterRecord {
  id: string;
  dealerCode: string;
  parentDealerCode: string;
  parentDealer: string;
  outletName: string;
  status: 'Active' | 'Inactive';
  fields?: Record<string, string>;
  virtualNumbers?: VirtualNumberEntry[];
  workingHoursMode?: '24x7' | 'custom';
  customHoursNote?: string;
  customFields?: CustomFieldEntry[];
}

const INITIAL_DEALERS: DealerMasterRecord[] = [
  { id: 'dm-1', dealerCode: '12824', parentDealerCode: '12824', parentDealer: 'Kena', outletName: 'KTM Husqvarna Ankleshwar', status: 'Active' },
  { id: 'dm-2', dealerCode: '12971', parentDealerCode: '12971', parentDealer: 'Rajmandir', outletName: 'KTM Husqvarna Dungarpur', status: 'Inactive' },
  { id: 'dm-3', dealerCode: '12331', parentDealerCode: '12331', parentDealer: 'Doaba', outletName: 'KTM Husqvarna Amritsar', status: 'Active' },
  { id: 'dm-4', dealerCode: '12162', parentDealerCode: '12162', parentDealer: 'Ahuja', outletName: 'KTM Husqvarna Andheri East', status: 'Active' },
  { id: 'dm-5', dealerCode: '12425', parentDealerCode: '12425', parentDealer: 'Akarsh', outletName: 'KTM Husqvarna Anisabad By pass', status: 'Active' },
  { id: 'dm-6', dealerCode: '14144', parentDealerCode: '14144', parentDealer: 'JKH', outletName: 'KTM Husqvarna Barpeta', status: 'Active' },
  { id: 'dm-7', dealerCode: 'A12368', parentDealerCode: '12368', parentDealer: 'Scooter Aid', outletName: 'KTM Husqvarna Bathinda', status: 'Inactive' },
  { id: 'dm-8', dealerCode: '12241', parentDealerCode: '12241', parentDealer: 'Sirsabaha', outletName: 'KTM Husqvarna Berhampur', status: 'Inactive' },
  { id: 'dm-9', dealerCode: 'C12746', parentDealerCode: '12746', parentDealer: 'SK', outletName: 'KTM Husqvarna thane', status: 'Active' },
  { id: 'dm-10', dealerCode: 'U12382', parentDealerCode: '12382', parentDealer: 'Amba', outletName: 'KTM Husqvarna BTM Layout', status: 'Active' },
];

const DEFAULT_CUSTOM_FIELD_NAMES = [
  'asm',
  'dealer_address',
  'dealer_group_code',
  'fb_page_id',
  'fb_profile_url',
  'gbp_id',
  'gbp_name',
  'gbp_phone',
  'insta_profile_url',
  'ivr_type',
] as const;

interface FieldSpec {
  key: string;
  label: string;
  placeholder: string;
  kind?: 'text' | 'select';
  options?: readonly string[];
}

const TOP_SECTION_FIELDS: readonly FieldSpec[] = [
  { key: 'dealerCode', label: 'Dealer Code', placeholder: 'Enter Dealer Code' },
  { key: 'outletName', label: 'Outlet Name', placeholder: 'Enter Outlet Name' },
  { key: 'dealerEmail', label: 'Dealer Email', placeholder: 'Enter Dealer Email' },
  { key: 'virtualPhoneNumber', label: 'Virtual Phone Number', placeholder: 'Enter Virtual Phone Number' },
  { key: 'salesPhoneNumber', label: 'Sales Phone Number', placeholder: 'Enter Sales Phone Number' },
  { key: 'servicePhoneNumber', label: 'Service Phone Number', placeholder: 'Enter Service Phone Number' },
];

const MAIN_GRID_FIELDS: readonly FieldSpec[] = [
  { key: 'parentDealerCode', label: 'Parent Dealer Code', placeholder: 'Enter Parent Dealer Code' },
  { key: 'parentDealerName', label: 'Parent Dealer Name', placeholder: 'Enter Parent Dealer Name' },
  { key: 'zone', label: 'Zone', placeholder: 'Select Zone', kind: 'select', options: ['North', 'South', 'East', 'West', 'Central'] },
  { key: 'region', label: 'Region', placeholder: 'Select Region', kind: 'select', options: ['NCR', 'Gujarat', 'Punjab', 'Maharashtra', 'Karnataka', 'Odisha'] },
  { key: 'district', label: 'District', placeholder: 'Select District', kind: 'select', options: ['Gurugram', 'Bharuch', 'Amritsar', 'Mumbai Suburban', 'Bengaluru Urban', 'Thane'] },
  { key: 'city', label: 'City', placeholder: 'Select City', kind: 'select', options: ['Gurugram', 'Ankleshwar', 'Amritsar', 'Mumbai', 'Bengaluru', 'Thane', 'Bathinda'] },
  { key: 'area', label: 'Area', placeholder: 'Select Area', kind: 'select', options: ['Andheri East', 'BTM Layout', 'Sector 29', 'GIDC Phase II', 'Court Road'] },
  { key: 'hyperlocation', label: 'Hyperlocation', placeholder: 'Enter Hyperlocation' },
  { key: 'domain', label: 'Domain', placeholder: 'Enter Domain' },
  { key: 'latitude', label: 'Latitude', placeholder: 'Enter Latitude' },
  { key: 'longitude', label: 'Longitude', placeholder: 'Enter Longitude' },
  { key: 'category', label: 'Category', placeholder: 'Select category...', kind: 'select', options: ['Motorcycles', 'Electric Vehicles', 'Scooters', 'Service Center'] },
  { key: 'channel', label: 'Channel', placeholder: 'Select Channel...', kind: 'select', options: ['bajaj mc', 'chetak', 'ktm', 'triumph', 'Automotive'] },
  { key: 'outletType', label: 'Outlet Type', placeholder: 'Select Outlet Type...', kind: 'select', options: ['3S Dealership', 'Sales Showroom', 'Authorized Service Center', 'Flagship Store'] },
  { key: 'metaAdAccountId', label: 'Meta Ad Account ID', placeholder: 'Enter Meta Ad Account ID' },
  { key: 'metaAdAccountName', label: 'Meta Ad Account Name', placeholder: 'Enter Meta Ad Account Name' },
  { key: 'googleAdAccountId', label: 'Google Ad Account ID', placeholder: 'Enter Google Ad Account ID' },
  { key: 'googleAdAccountName', label: 'Google Ad Account Name', placeholder: 'Enter Google Ad Account Name' },
  { key: 'dealerAddress', label: 'Dealer Address', placeholder: 'Enter Dealer Address' },
  { key: 'gbpId', label: 'GBP ID', placeholder: 'Enter GBP ID' },
  { key: 'gbpName', label: 'GBP Name', placeholder: 'Enter GBP Name' },
  { key: 'gbpUrl', label: 'GBP URL', placeholder: 'Enter GBP URL' },
  { key: 'gbpWebsite', label: 'GBP Website', placeholder: 'Enter GBP Website' },
  { key: 'fbPageId', label: 'FB Page ID', placeholder: 'Enter FB Page ID' },
  { key: 'fbPageUrl', label: 'FB Page URL', placeholder: 'Enter FB Page URL' },
  { key: 'instagramPageId', label: 'Instagram Page ID', placeholder: 'Enter Instagram Page ID' },
  { key: 'instagramPageUrl', label: 'Instagram Page URL', placeholder: 'Enter Instagram Page URL' },
  { key: 'locationUrl', label: 'Location URL', placeholder: 'Enter Location URL' },
  { key: 'mapUrl', label: 'Map URL', placeholder: 'Enter Map URL' },
  { key: 'serviceType', label: 'Service Type', placeholder: 'Enter Service Type' },
  { key: 'otherEmail', label: 'Other Email', placeholder: 'Enter Other Email' },
  { key: 'serviceEmail', label: 'Service Email', placeholder: 'Enter Primary Service Email' },
  { key: 'primaryEmail', label: 'Primary Email', placeholder: 'Enter Primary Email' },
  { key: 'notificationEmail', label: 'Notification Email', placeholder: 'Enter Notification Email' },
  { key: 'primaryPhoneNumber', label: 'Primary Phone Number', placeholder: 'Enter Primary Phone Number' },
  { key: 'notificationPhoneNumber', label: 'Notification Phone Number', placeholder: 'Enter Notification Phone Number' },
];

const VN_TYPE_OPTIONS = ['Website', 'GBP', 'Meta', 'WhatsApp', 'Other'] as const;

const createInitialCustomFields = (existing?: CustomFieldEntry[]): CustomFieldEntry[] => {
  if (existing && existing.length > 0) return existing;
  return DEFAULT_CUSTOM_FIELD_NAMES.map((fieldName, idx) => ({
    id: `cf-init-${idx}`,
    fieldName,
    value: '',
  }));
};

const inputBaseClass =
  'w-full h-10 px-3.5 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary placeholder:text-text-tertiary outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all';

export function StatusToggle({
  status,
  onToggle,
}: {
  status: 'Active' | 'Inactive';
  onToggle: () => void;
}) {
  const isActive = status === 'Active';
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isActive}
      onClick={onToggle}
      className={`relative inline-flex items-center h-7 w-[88px] rounded-full transition-colors cursor-pointer select-none ${
        isActive ? 'bg-[#0D8BFF] pl-3 pr-1.5' : 'bg-[#8E939D] pl-1.5 pr-3'
      }`}
    >
      {!isActive && <span className="w-5 h-5 rounded-full bg-bg-surface shadow-xs shrink-0" />}
      <span className="flex-1 text-center text-[11px] font-normal text-white leading-none">
        {isActive ? 'Active' : 'Inactive'}
      </span>
      {isActive && <span className="w-5 h-5 rounded-full bg-bg-surface shadow-xs shrink-0" />}
    </button>
  );
}

export function DealerMasterView({
  selectedAccount,
  onShowToast,
}: {
  selectedAccount: string;
  onShowToast?: (message: string, type?: 'success' | 'info' | 'error') => void;
}) {
  const [dealers, setDealers] = useState<DealerMasterRecord[]>(INITIAL_DEALERS);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'Inactive'>('All');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [showBulkModal, setShowBulkModal] = useState(false);

  // Add / Edit Dealer form state
  const [formMode, setFormMode] = useState<'list' | 'add' | 'edit'>('list');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formStatus, setFormStatus] = useState<'Active' | 'Inactive'>('Inactive');
  const [fieldValues, setFieldValues] = useState<Record<string, string>>({});
  const [virtualNumbers, setVirtualNumbers] = useState<VirtualNumberEntry[]>([
    { id: 'vn-1', type: 'Website', virtualNumber: '', salesForwardingNumber: '', serviceForwardingNumber: '' },
  ]);
  const [workingHoursMode, setWorkingHoursMode] = useState<'24x7' | 'custom'>('24x7');
  const [customHoursStart, setCustomHoursStart] = useState('09:00');
  const [customHoursEnd, setCustomHoursEnd] = useState('19:00');
  const [customFields, setCustomFields] = useState<CustomFieldEntry[]>(() => createInitialCustomFields());

  const filteredDealers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return dealers.filter((d) => {
      const matchesQuery =
        !q ||
        d.dealerCode.toLowerCase().includes(q) ||
        d.parentDealerCode.toLowerCase().includes(q) ||
        d.parentDealer.toLowerCase().includes(q) ||
        d.outletName.toLowerCase().includes(q);
      const matchesStatus = statusFilter === 'All' || d.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [dealers, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredDealers.length / pageSize));
  const pagedDealers = filteredDealers.slice((page - 1) * pageSize, page * pageSize);

  const openAddForm = () => {
    setFormMode('add');
    setEditingId(null);
    setFormStatus('Inactive');
    setFieldValues({});
    setVirtualNumbers([
      { id: `vn-${Date.now()}`, type: 'Website', virtualNumber: '', salesForwardingNumber: '', serviceForwardingNumber: '' },
    ]);
    setWorkingHoursMode('24x7');
    setCustomFields(createInitialCustomFields());
  };

  const openEditForm = (dealer: DealerMasterRecord) => {
    setFormMode('edit');
    setEditingId(dealer.id);
    setFormStatus(dealer.status);
    setFieldValues({
      ...(dealer.fields || {}),
      dealerCode: dealer.dealerCode,
      outletName: dealer.outletName,
      parentDealerCode: dealer.parentDealerCode,
      parentDealerName: dealer.parentDealer,
    });
    setVirtualNumbers(
      dealer.virtualNumbers && dealer.virtualNumbers.length > 0
        ? dealer.virtualNumbers
        : [{ id: `vn-${Date.now()}`, type: 'Website', virtualNumber: '', salesForwardingNumber: '', serviceForwardingNumber: '' }]
    );
    setWorkingHoursMode(dealer.workingHoursMode || '24x7');
    setCustomFields(createInitialCustomFields(dealer.customFields));
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    const dealerCode = (fieldValues.dealerCode || '').trim();
    const outletName = (fieldValues.outletName || '').trim();
    if (!dealerCode || !outletName) {
      onShowToast?.('Please enter both Dealer Code and Outlet Name.', 'error');
      return;
    }

    const record: DealerMasterRecord = {
      id: editingId || `dm-${Date.now()}`,
      dealerCode,
      parentDealerCode: (fieldValues.parentDealerCode || dealerCode).trim(),
      parentDealer: (fieldValues.parentDealerName || 'Direct').trim(),
      outletName,
      status: formStatus,
      fields: { ...fieldValues },
      virtualNumbers: [...virtualNumbers],
      workingHoursMode,
      customHoursNote: workingHoursMode === 'custom' ? `${customHoursStart} - ${customHoursEnd}` : undefined,
      customFields: [...customFields],
    };

    if (formMode === 'edit' && editingId) {
      setDealers((prev) => prev.map((d) => (d.id === editingId ? record : d)));
      onShowToast?.(`Updated dealer "${outletName}"`, 'success');
    } else {
      setDealers((prev) => [record, ...prev]);
      setPage(1);
      onShowToast?.(`Added dealer "${outletName}"`, 'success');
    }
    setFormMode('list');
  };

  const renderField = (spec: FieldSpec) => {
    const val = fieldValues[spec.key] || '';
    const updateVal = (next: string) =>
      setFieldValues((prev) => ({ ...prev, [spec.key]: next }));

    return (
      <div key={spec.key}>
        <label className="block text-[13px] font-normal text-text-primary mb-1.5">
          {spec.label}
        </label>
        {spec.kind === 'select' ? (
          <div className="relative">
            <select
              value={val}
              onChange={(e) => updateVal(e.target.value)}
              className={`${inputBaseClass} appearance-none pr-9 ${
                val ? 'text-text-primary' : 'text-text-tertiary'
              }`}
            >
              <option value="">{spec.placeholder}</option>
              {(spec.options || []).map((opt) => (
                <option key={opt} value={opt} className="text-text-primary">
                  {opt}
                </option>
              ))}
            </select>
            <ChevronDown
              size={15}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none"
            />
          </div>
        ) : (
          <input
            type="text"
            value={val}
            onChange={(e) => updateVal(e.target.value)}
            placeholder={spec.placeholder}
            className={inputBaseClass}
          />
        )}
      </div>
    );
  };

  if (formMode !== 'list') {
    return (
      <div className="max-w-[1320px] mx-auto space-y-5">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[13px] font-normal text-text-tertiary">
          <span>Dashboard</span>
          <span>&gt;</span>
          <button
            type="button"
            onClick={() => setFormMode('list')}
            className="hover:text-primary transition-colors cursor-pointer"
          >
            Dealer Master
          </button>
          <span>&gt;</span>
          <span className="font-normal text-text-primary">
            {formMode === 'edit' ? 'Edit Dealer' : 'Add New Dealer'}
          </span>
        </div>

        {/* Form Card */}
        <form
          onSubmit={handleSaveForm}
          className="bg-bg-surface border border-border-default/85 rounded-xl shadow-2xs p-6 sm:p-7 space-y-6"
        >
          {/* Card Header */}
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-[20px] font-normal text-text-primary tracking-tight">
              {formMode === 'edit' ? 'Edit Dealer' : 'Add New Dealer'}
            </h2>
            <StatusToggle
              status={formStatus}
              onToggle={() => setFormStatus((s) => (s === 'Active' ? 'Inactive' : 'Active'))}
            />
          </div>

          {/* Primary Dealer & Phone Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-4">
            {TOP_SECTION_FIELDS.map(renderField)}
          </div>

          {/* Virtual Numbers Repeatable Section */}
          <div className="pt-4 border-t border-border-default/80 space-y-4">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() =>
                  setVirtualNumbers((prev) => [
                    ...prev,
                    {
                      id: `vn-${Date.now()}`,
                      type: 'Website',
                      virtualNumber: '',
                      salesForwardingNumber: '',
                      serviceForwardingNumber: '',
                    },
                  ])
                }
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-primary hover:bg-primary-dark text-white text-[13px] font-normal shadow-xs active:scale-95 transition-all cursor-pointer"
              >
                <Plus size={15} strokeWidth={2.4} />
                <span>Add New VN</span>
              </button>
            </div>

            <div className="space-y-3">
              {virtualNumbers.map((vn) => (
                <div
                  key={vn.id}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end"
                >
                  <div>
                    <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                      Type
                    </label>
                    <div className="relative">
                      <select
                        value={vn.type}
                        onChange={(e) =>
                          setVirtualNumbers((prev) =>
                            prev.map((item) =>
                              item.id === vn.id ? { ...item, type: e.target.value } : item
                            )
                          )
                        }
                        className={`${inputBaseClass} appearance-none pr-9`}
                      >
                        {VN_TYPE_OPTIONS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        size={15}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                      Virtual Number
                    </label>
                    <input
                      type="text"
                      value={vn.virtualNumber}
                      onChange={(e) =>
                        setVirtualNumbers((prev) =>
                          prev.map((item) =>
                            item.id === vn.id ? { ...item, virtualNumber: e.target.value } : item
                          )
                        )
                      }
                      placeholder="Enter Virtual Number"
                      className={inputBaseClass}
                    />
                  </div>

                  <div>
                    <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                      Sales Forwarding Number
                    </label>
                    <input
                      type="text"
                      value={vn.salesForwardingNumber}
                      onChange={(e) =>
                        setVirtualNumbers((prev) =>
                          prev.map((item) =>
                            item.id === vn.id
                              ? { ...item, salesForwardingNumber: e.target.value }
                              : item
                          )
                        )
                      }
                      placeholder="Sales Forwarding Number"
                      className={inputBaseClass}
                    />
                  </div>

                  <div className="flex items-end gap-2">
                    <div className="flex-1 min-w-0">
                      <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                        Service Forwarding Number
                      </label>
                      <input
                        type="text"
                        value={vn.serviceForwardingNumber}
                        onChange={(e) =>
                          setVirtualNumbers((prev) =>
                            prev.map((item) =>
                              item.id === vn.id
                                ? { ...item, serviceForwardingNumber: e.target.value }
                                : item
                            )
                          )
                        }
                        placeholder="Service Forwarding Number"
                        className={inputBaseClass}
                      />
                    </div>
                    {virtualNumbers.length > 1 && (
                      <button
                        type="button"
                        aria-label="Remove Virtual Number row"
                        onClick={() =>
                          setVirtualNumbers((prev) => prev.filter((item) => item.id !== vn.id))
                        }
                        className="h-10 w-10 rounded-xl border border-border-default text-text-secondary hover:text-on-error-container hover:bg-error-container flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                      >
                        <Trash2 size={15} />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Location, Accounts, Social & Contact Fields */}
          <div className="pt-4 border-t border-border-default/80 grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-4">
            {MAIN_GRID_FIELDS.map(renderField)}
          </div>

          {/* Working Hours Section */}
          <div className="pt-2 space-y-3">
            <h3 className="text-[14px] font-normal text-text-primary">Working Hours</h3>
            <p className="text-[13px] font-normal text-text-primary">Set Business Hours</p>
            <div className="space-y-3">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="workingHoursMode"
                  checked={workingHoursMode === '24x7'}
                  onChange={() => setWorkingHoursMode('24x7')}
                  className="mt-0.5 w-4 h-4 accent-[#1867FF] cursor-pointer"
                />
                <div>
                  <span className="block text-[13px] font-normal text-text-primary">
                    24 hours x 7 days
                  </span>
                  <span className="block text-[12px] text-text-secondary">
                    Round the clock support
                  </span>
                </div>
              </label>

              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="workingHoursMode"
                  checked={workingHoursMode === 'custom'}
                  onChange={() => setWorkingHoursMode('custom')}
                  className="mt-0.5 w-4 h-4 accent-[#1867FF] cursor-pointer"
                />
                <div>
                  <span className="block text-[13px] font-normal text-text-primary">
                    Custom Business Hours
                  </span>
                  <span className="block text-[12px] text-text-secondary">
                    Setup custom Business Hours for your team
                  </span>
                </div>
              </label>

              {workingHoursMode === 'custom' && (
                <div className="ml-7 p-3.5 rounded-xl bg-bg-page border border-border-default/80 flex flex-wrap items-center gap-3 max-w-md">
                  <div className="flex items-center gap-2">
                    <span className="text-[12px] font-normal text-text-secondary">Open:</span>
                    <input
                      type="time"
                      value={customHoursStart}
                      onChange={(e) => setCustomHoursStart(e.target.value)}
                      className="h-9 px-2.5 rounded-lg border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[12px] font-normal text-text-secondary">Close:</span>
                    <input
                      type="time"
                      value={customHoursEnd}
                      onChange={(e) => setCustomHoursEnd(e.target.value)}
                      className="h-9 px-2.5 rounded-lg border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Custom Fields Section */}
          <div className="pt-4 border-t border-border-default/80 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-[14px] font-normal text-text-primary">Custom Fields</h3>
              <button
                type="button"
                onClick={() =>
                  setCustomFields((prev) => [
                    ...prev,
                    { id: `cf-${Date.now()}`, fieldName: '', value: '' },
                  ])
                }
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-primary hover:bg-primary-dark text-white text-[13px] font-normal shadow-xs active:scale-95 transition-all cursor-pointer"
              >
                <Plus size={15} strokeWidth={2.4} />
                <span>Add New Field</span>
              </button>
            </div>

            <div className="space-y-3">
              {customFields.map((cf) => (
                <div
                  key={cf.id}
                  className="grid grid-cols-1 md:grid-cols-[1fr_2fr_auto] gap-3 items-end"
                >
                  <div>
                    <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                      Field Name
                    </label>
                    <input
                      type="text"
                      value={cf.fieldName}
                      onChange={(e) =>
                        setCustomFields((prev) =>
                          prev.map((item) =>
                            item.id === cf.id ? { ...item, fieldName: e.target.value } : item
                          )
                        )
                      }
                      placeholder="Field Name"
                      className={inputBaseClass}
                    />
                  </div>

                  <div>
                    <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                      Value
                    </label>
                    <input
                      type="text"
                      value={cf.value}
                      onChange={(e) =>
                        setCustomFields((prev) =>
                          prev.map((item) =>
                            item.id === cf.id ? { ...item, value: e.target.value } : item
                          )
                        )
                      }
                      placeholder="Enter Value"
                      className={inputBaseClass}
                    />
                  </div>

                  <button
                    type="button"
                    aria-label={`Remove ${cf.fieldName || 'custom field'}`}
                    onClick={() =>
                      setCustomFields((prev) => prev.filter((item) => item.id !== cf.id))
                    }
                    className="h-10 w-10 rounded-xl hover:bg-bg-surface-secondary text-text-secondary flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Form Actions Footer */}
          <div className="pt-4 border-t border-border-default/80 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setFormMode('list')}
              className="px-4 py-2 rounded-xl border border-border-default bg-bg-surface hover:bg-bg-surface-secondary text-[13px] font-normal text-text-secondary transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-primary hover:bg-primary-dark text-white text-[13px] font-normal shadow-xs active:scale-95 transition-all cursor-pointer"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-[1320px] mx-auto space-y-5">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-[13px] font-normal text-text-tertiary">
        <span>Dashboard</span>
        <span>&gt;</span>
        <span className="font-normal text-text-primary">Dealer Master</span>
      </div>

      {/* Header Row: Title + Search + Filter + Export Data + Bulk Upload + Add Dealer */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[20px] font-normal text-text-primary tracking-tight">
          Dealer Master
        </h2>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search"
              className="h-10 w-60 pl-9 pr-3.5 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary placeholder:text-text-tertiary outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all"
            />
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setIsFilterOpen((v) => !v)}
              className={`inline-flex items-center gap-2 h-10 px-4 rounded-xl border text-[13px] font-normal transition-colors cursor-pointer ${
                statusFilter !== 'All'
                  ? 'border-primary bg-primary-container text-primary'
                  : 'border-primary bg-bg-surface hover:bg-primary-container text-primary'
              }`}
            >
              <Filter size={14} />
              <span>{statusFilter === 'All' ? 'Filter' : `Filter: ${statusFilter}`}</span>
            </button>

            {isFilterOpen && (
              <>
                <div
                  className="fixed inset-0 z-20"
                  onClick={() => setIsFilterOpen(false)}
                />
                <div className="absolute right-0 top-full mt-2 w-44 bg-bg-surface border border-border-default rounded-xl shadow-lg p-1.5 z-30">
                  <div className="px-2.5 py-1 text-[11px] font-normal uppercase tracking-wider text-text-tertiary border-b border-border-default mb-1">
                    Status
                  </div>
                  {(['All', 'Active', 'Inactive'] as const).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setStatusFilter(opt);
                        setPage(1);
                        setIsFilterOpen(false);
                      }}
                      className={`w-full px-2.5 py-1.5 rounded-lg text-left text-[13px] font-normal flex items-center justify-between cursor-pointer ${
                        statusFilter === opt
                          ? 'bg-primary-container text-primary'
                          : 'text-text-secondary hover:bg-bg-surface-secondary'
                      }`}
                    >
                      <span>{opt}</span>
                      {statusFilter === opt && <Check size={13} className="text-primary" />}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() =>
              onShowToast?.(
                `Exported ${filteredDealers.length} Dealer Master record(s) to CSV`,
                'success'
              )
            }
            className="inline-flex items-center gap-2 h-10 px-4 rounded-xl border border-primary bg-bg-surface hover:bg-primary-container text-primary text-[13px] font-normal shadow-2xs transition-colors cursor-pointer"
          >
            <Download size={15} />
            <span>Export Data</span>
          </button>

          <button
            type="button"
            onClick={() => setShowBulkModal(true)}
            className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl border border-primary bg-bg-surface hover:bg-primary-container text-primary text-[13px] font-normal shadow-2xs transition-colors cursor-pointer"
          >
            <Plus size={15} strokeWidth={2.4} />
            <span>Bulk Upload</span>
          </button>

          <button
            type="button"
            onClick={openAddForm}
            className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-primary hover:bg-primary-dark text-white text-[13px] font-normal shadow-xs active:scale-95 transition-all cursor-pointer"
          >
            <Plus size={15} strokeWidth={2.4} />
            <span>Add Dealer</span>
          </button>
        </div>
      </div>

      {/* Dealer Master Table */}
      <div className="bg-bg-surface border border-border-default/85 rounded-xl shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-bg-page/90 border-b border-border-default/80 text-[13px] font-normal text-text-primary">
                <th className="py-3.5 px-3 w-10">
                  <input
                    type="checkbox"
                    aria-label="Select all dealers on page"
                    checked={
                      pagedDealers.length > 0 &&
                      pagedDealers.every((d) => selectedIds.includes(d.id))
                    }
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedIds((prev) => [
                          ...new Set([...prev, ...pagedDealers.map((d) => d.id)]),
                        ]);
                      } else {
                        const pageSet = new Set(pagedDealers.map((d) => d.id));
                        setSelectedIds((prev) => prev.filter((id) => !pageSet.has(id)));
                      }
                    }}
                    className="w-4 h-4 rounded border-border-emphasis accent-[#1867FF] cursor-pointer"
                  />
                </th>
                <th className="py-3.5 px-3 w-20">S.No</th>
                <th className="py-3.5 px-3">Dealer Code</th>
                <th className="py-3.5 px-3">Parent Dealer Code</th>
                <th className="py-3.5 px-3">Parent Dealer</th>
                <th className="py-3.5 px-3">Outlet Name</th>
                <th className="py-3.5 px-4 w-32">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-default text-[13px]">
              {pagedDealers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-14 px-4 text-center text-text-secondary font-normal">
                    No dealers match your current search or filter.
                  </td>
                </tr>
              ) : (
                pagedDealers.map((dealer, index) => (
                  <tr key={dealer.id} className="hover:bg-bg-surface-secondary/80 transition-colors">
                    <td className="py-3 px-3">
                      <input
                        type="checkbox"
                        aria-label={`Select ${dealer.outletName}`}
                        checked={selectedIds.includes(dealer.id)}
                        onChange={() =>
                          setSelectedIds((prev) =>
                            prev.includes(dealer.id)
                              ? prev.filter((id) => id !== dealer.id)
                              : [...prev, dealer.id]
                          )
                        }
                        className="w-4 h-4 rounded border-border-emphasis accent-[#1867FF] cursor-pointer"
                      />
                    </td>
                    <td className="py-3 px-3 font-normal text-text-secondary">
                      {(page - 1) * pageSize + index + 1}
                    </td>
                    <td className="py-3 px-3">
                      <button
                        type="button"
                        onClick={() => openEditForm(dealer)}
                        className="font-normal text-primary hover:underline cursor-pointer text-left"
                      >
                        {dealer.dealerCode}
                      </button>
                    </td>
                    <td className="py-3 px-3 text-text-primary font-normal">
                      {dealer.parentDealerCode}
                    </td>
                    <td className="py-3 px-3 text-text-primary font-normal">
                      {dealer.parentDealer}
                    </td>
                    <td className="py-3 px-3 text-text-primary font-normal">
                      {dealer.outletName}
                    </td>
                    <td className="py-3 px-4">
                      <StatusToggle
                        status={dealer.status}
                        onToggle={() => {
                          const nextStatus =
                            dealer.status === 'Active' ? 'Inactive' : 'Active';
                          setDealers((prev) =>
                            prev.map((d) =>
                              d.id === dealer.id ? { ...d, status: nextStatus } : d
                            )
                          );
                          onShowToast?.(
                            `${dealer.outletName} marked ${nextStatus}`,
                            'success'
                          );
                        }}
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
        <button
          type="button"
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          aria-label="Previous dealer page"
          className="w-9 h-9 rounded-lg border border-border-default bg-bg-surface text-text-secondary hover:bg-bg-surface-secondary disabled:opacity-45 flex items-center justify-center cursor-pointer"
        >
          <ChevronLeft size={15} />
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPage(p)}
            className={`w-9 h-9 rounded-lg border text-[13px] font-normal flex items-center justify-center transition-colors cursor-pointer ${
              page === p
                ? 'border-primary bg-primary-container text-primary'
                : 'border-border-default bg-bg-surface text-text-secondary hover:bg-bg-surface-secondary'
            }`}
          >
            {p}
          </button>
        ))}

        <button
          type="button"
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
          aria-label="Next dealer page"
          className="w-9 h-9 rounded-lg border border-border-default bg-bg-surface text-text-secondary hover:bg-bg-surface-secondary disabled:opacity-45 flex items-center justify-center cursor-pointer"
        >
          <ChevronRight size={15} />
        </button>

        <select
          value={pageSize}
          onChange={(e) => {
            setPageSize(Number(e.target.value));
            setPage(1);
          }}
          aria-label="Dealer rows per page"
          className="h-9 px-3 rounded-lg border border-border-default bg-bg-surface text-[13px] font-normal text-text-secondary outline-none cursor-pointer"
        >
          {[10, 20, 50].map((size) => (
            <option key={size} value={size}>
              {size} / Page
            </option>
          ))}
        </select>
      </div>

      {/* Bulk Upload Modal */}
      {showBulkModal && (
        <BulkUploadModal
          accountName={selectedAccount}
          onClose={() => setShowBulkModal(false)}
          onShowToast={onShowToast}
        />
      )}
    </div>
  );
}
