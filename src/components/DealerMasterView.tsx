import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  Filter,
  Plus,
  RotateCcw,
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
  required?: boolean;
  kind?: 'text' | 'select';
  options?: readonly string[];
}

const STEP_1_DEALER_FIELDS: readonly FieldSpec[] = [
  { key: 'dealerCode', label: 'Dealer Code', placeholder: 'Enter Dealer Code', required: true },
  { key: 'outletName', label: 'Outlet Name', placeholder: 'Enter Outlet Name', required: true },
  { key: 'parentDealerCode', label: 'Parent Dealer Code', placeholder: 'Enter Parent Dealer Code' },
  { key: 'parentDealerName', label: 'Parent Dealer Name', placeholder: 'Enter Parent Dealer Name' },
  { key: 'category', label: 'Category', placeholder: 'Select category...', kind: 'select', options: ['Motorcycles', 'Electric Vehicles', 'Scooters', 'Service Center'] },
  { key: 'channel', label: 'Channel', placeholder: 'Select Channel...', kind: 'select', options: ['bajaj mc', 'chetak', 'ktm', 'triumph', 'Automotive'] },
  { key: 'outletType', label: 'Outlet Type', placeholder: 'Select Outlet Type...', kind: 'select', options: ['3S Dealership', 'Sales Showroom', 'Authorized Service Center', 'Flagship Store'] },
  { key: 'serviceType', label: 'Service Type', placeholder: 'Enter Service Type' },
];

const STEP_2_LOCATION_FIELDS: readonly FieldSpec[] = [
  { key: 'zone', label: 'Zone', placeholder: 'Select Zone', kind: 'select', options: ['North', 'South', 'East', 'West', 'Central'] },
  { key: 'region', label: 'Region', placeholder: 'Select Region', kind: 'select', options: ['NCR', 'Gujarat', 'Punjab', 'Maharashtra', 'Karnataka', 'Odisha'] },
  { key: 'district', label: 'District', placeholder: 'Select District', kind: 'select', options: ['Gurugram', 'Bharuch', 'Amritsar', 'Mumbai Suburban', 'Bengaluru Urban', 'Thane'] },
  { key: 'city', label: 'City', placeholder: 'Select City', kind: 'select', options: ['Gurugram', 'Ankleshwar', 'Amritsar', 'Mumbai', 'Bengaluru', 'Thane', 'Bathinda'] },
  { key: 'area', label: 'Area', placeholder: 'Select Area', kind: 'select', options: ['Andheri East', 'BTM Layout', 'Sector 29', 'GIDC Phase II', 'Court Road'] },
  { key: 'hyperlocation', label: 'Hyperlocation', placeholder: 'Enter Hyperlocation' },
  { key: 'dealerAddress', label: 'Dealer Address', placeholder: 'Enter Dealer Address' },
  { key: 'latitude', label: 'Latitude', placeholder: 'Enter Latitude' },
  { key: 'longitude', label: 'Longitude', placeholder: 'Enter Longitude' },
  { key: 'locationUrl', label: 'Location URL', placeholder: 'Enter Location URL' },
  { key: 'mapUrl', label: 'Map URL', placeholder: 'Enter Map URL' },
];

const STEP_3_CONTACT_FIELDS: readonly FieldSpec[] = [
  { key: 'dealerEmail', label: 'Dealer Email', placeholder: 'Enter Dealer Email' },
  { key: 'primaryEmail', label: 'Primary Email', placeholder: 'Enter Primary Email' },
  { key: 'serviceEmail', label: 'Service Email', placeholder: 'Enter Primary Service Email' },
  { key: 'notificationEmail', label: 'Notification Email', placeholder: 'Enter Notification Email' },
  { key: 'otherEmail', label: 'Other Email', placeholder: 'Enter Other Email' },
  { key: 'primaryPhoneNumber', label: 'Primary Phone Number', placeholder: 'Enter Primary Phone Number' },
  { key: 'salesPhoneNumber', label: 'Sales Phone Number', placeholder: 'Enter Sales Phone Number' },
  { key: 'servicePhoneNumber', label: 'Service Phone Number', placeholder: 'Enter Service Phone Number' },
  { key: 'virtualPhoneNumber', label: 'Virtual Phone Number', placeholder: 'Enter Virtual Phone Number' },
  { key: 'notificationPhoneNumber', label: 'Notification Phone Number', placeholder: 'Enter Notification Phone Number' },
];

const STEP_5_DIGITAL_FIELDS: readonly FieldSpec[] = [
  { key: 'domain', label: 'Domain', placeholder: 'Enter Domain' },
  { key: 'gbpId', label: 'GBP ID', placeholder: 'Enter GBP ID' },
  { key: 'gbpName', label: 'GBP Name', placeholder: 'Enter GBP Name' },
  { key: 'gbpUrl', label: 'GBP URL', placeholder: 'Enter GBP URL' },
  { key: 'gbpWebsite', label: 'GBP Website', placeholder: 'Enter GBP Website' },
  { key: 'fbPageId', label: 'FB Page ID', placeholder: 'Enter FB Page ID' },
  { key: 'fbPageUrl', label: 'FB Page URL', placeholder: 'Enter FB Page URL' },
  { key: 'instagramPageId', label: 'Instagram Page ID', placeholder: 'Enter Instagram Page ID' },
  { key: 'instagramPageUrl', label: 'Instagram Page URL', placeholder: 'Enter Instagram Page URL' },
  { key: 'metaAdAccountId', label: 'Meta Ad Account ID', placeholder: 'Enter Meta Ad Account ID' },
  { key: 'metaAdAccountName', label: 'Meta Ad Account Name', placeholder: 'Enter Meta Ad Account Name' },
  { key: 'googleAdAccountId', label: 'Google Ad Account ID', placeholder: 'Enter Google Ad Account ID' },
  { key: 'googleAdAccountName', label: 'Google Ad Account Name', placeholder: 'Enter Google Ad Account Name' },
];

const DEALER_STEP_DEFINITIONS = [
  { num: 1, shortLabel: 'Dealer Info', title: 'Dealer Identity & Classification' },
  { num: 2, shortLabel: 'Location', title: 'Location & Address Details' },
  { num: 3, shortLabel: 'Contact', title: 'Contact & Notification Details' },
  { num: 4, shortLabel: 'Virtual Numbers', title: 'Virtual Numbers & Forwarding' },
  { num: 5, shortLabel: 'Digital & Ads', title: 'Website, Social & Ad Accounts' },
  { num: 6, shortLabel: 'Working Hours', title: 'Working Hours' },
  { num: 7, shortLabel: 'Custom Fields', title: 'Custom Fields' },
] as const;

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

  // Add / Edit Dealer step-wise form state
  const [formMode, setFormMode] = useState<'list' | 'add' | 'edit'>('list');
  const [activeStep, setActiveStep] = useState<number>(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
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
    setActiveStep(1);
    setCompletedSteps([]);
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
    setActiveStep(1);
    setCompletedSteps([]);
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

  const handleResetForm = () => {
    setActiveStep(1);
    setCompletedSteps([]);
    setFormStatus('Inactive');
    setFieldValues({});
    setVirtualNumbers([
      { id: `vn-${Date.now()}`, type: 'Website', virtualNumber: '', salesForwardingNumber: '', serviceForwardingNumber: '' },
    ]);
    setWorkingHoursMode('24x7');
    setCustomHoursStart('09:00');
    setCustomHoursEnd('19:00');
    setCustomFields(createInitialCustomFields());
    onShowToast?.('Form reset to default.', 'info');
  };

  const isStep1Valid =
    (fieldValues.dealerCode || '').trim().length > 0 &&
    (fieldValues.outletName || '').trim().length > 0;

  const markCompletedAndAdvance = (current: number, next: number) => {
    setCompletedSteps((prev) => (prev.includes(current) ? prev : [...prev, current]));
    setActiveStep(next);
  };

  const handleSaveForm = () => {
    const dealerCode = (fieldValues.dealerCode || '').trim();
    const outletName = (fieldValues.outletName || '').trim();
    if (!dealerCode || !outletName) {
      setActiveStep(1);
      onShowToast?.('Please enter both Dealer Code and Outlet Name in Step 1.', 'error');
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
          {spec.required && <span className="text-error"> *</span>}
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
    const getStepSummary = (stepNum: number): string => {
      switch (stepNum) {
        case 1: {
          const code = (fieldValues.dealerCode || '').trim();
          const name = (fieldValues.outletName || '').trim();
          const cat = (fieldValues.category || '').trim();
          return code || name
            ? [code || 'No Code', name || 'Unnamed Outlet', cat].filter(Boolean).join(' • ')
            : 'Dealer code, outlet name, parent hierarchy & category';
        }
        case 2: {
          const parts = [
            fieldValues.zone,
            fieldValues.region,
            fieldValues.city,
            fieldValues.dealerAddress,
          ]
            .map((v) => (v || '').trim())
            .filter(Boolean);
          return parts.length > 0
            ? parts.join(', ')
            : 'Zone, region, city, address & map coordinates';
        }
        case 3: {
          const parts = [
            fieldValues.dealerEmail || fieldValues.primaryEmail,
            fieldValues.salesPhoneNumber || fieldValues.primaryPhoneNumber,
            fieldValues.servicePhoneNumber,
          ]
            .map((v) => (v || '').trim())
            .filter(Boolean);
          return parts.length > 0
            ? parts.join(' • ')
            : 'Dealer emails, sales, service & notification numbers';
        }
        case 4: {
          const filledCount = virtualNumbers.filter(
            (vn) =>
              vn.virtualNumber.trim() ||
              vn.salesForwardingNumber.trim() ||
              vn.serviceForwardingNumber.trim()
          ).length;
          return filledCount > 0
            ? `${filledCount} virtual number mapping${filledCount > 1 ? 's' : ''} configured`
            : `${virtualNumbers.length} virtual number slot${virtualNumbers.length > 1 ? 's' : ''} ready`;
        }
        case 5: {
          const filled = STEP_5_DIGITAL_FIELDS.filter((f) => (fieldValues[f.key] || '').trim()).length;
          return filled > 0
            ? `${filled} digital/ad account field${filled > 1 ? 's' : ''} entered`
            : 'Domain, Google Business Profile, social URLs & ad accounts';
        }
        case 6:
          return workingHoursMode === '24x7'
            ? '24 hours x 7 days — Round the clock support'
            : `Custom Business Hours (${customHoursStart} - ${customHoursEnd})`;
        case 7: {
          const filledCustom = customFields.filter((cf) => cf.value.trim()).length;
          return filledCustom > 0
            ? `${filledCustom} custom field value${filledCustom > 1 ? 's' : ''} entered (${customFields.length} total)`
            : `${customFields.length} custom metadata fields`;
        }
        default:
          return '';
      }
    };

    const nextBtnClass = (enabled: boolean) =>
      `px-5 py-2 rounded-xl text-[12px] font-normal uppercase tracking-wide transition-all ${
        enabled
          ? 'bg-primary text-white hover:bg-primary-dark active:scale-95 cursor-pointer shadow-xs'
          : 'bg-bg-surface-secondary text-text-tertiary border border-border-default cursor-not-allowed'
      }`;

    const prevBtnClass =
      'px-4 py-2 rounded-xl border border-border-default bg-bg-surface text-[12px] font-normal uppercase tracking-wide text-text-secondary hover:bg-bg-surface-secondary transition-colors cursor-pointer';

    const cardShellClass = (stepNum: number) =>
      `bg-bg-surface rounded-xl border transition-all duration-200 overflow-visible ${
        activeStep === stepNum
          ? 'border-primary/90 shadow-md ring-2 ring-primary/10 relative z-20'
          : 'border-border-default/80 shadow-xs hover:border-border-emphasis relative z-10'
      }`;

    const renderStepCardHeader = (stepNum: number, title: string) => {
      const isActive = activeStep === stepNum;
      const isDone = completedSteps.includes(stepNum) && !isActive;

      return (
        <button
          type="button"
          onClick={() => setActiveStep(isActive ? 0 : stepNum)}
          className={`w-full px-6 py-4 flex items-center justify-between gap-4 bg-bg-surface hover:bg-bg-surface-secondary/70 transition-colors text-left cursor-pointer ${
            isActive ? 'rounded-t-xl' : 'rounded-xl'
          }`}
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <span
              className={`px-2.5 py-1 rounded-lg text-[11px] font-normal uppercase tracking-wider shrink-0 flex items-center gap-1.5 ${
                isDone
                  ? 'bg-success-container text-on-success-container border border-success/80'
                  : isActive
                    ? 'bg-primary-container text-primary border border-primary/80'
                    : 'bg-bg-surface-secondary text-text-secondary border border-border-default/80'
              }`}
            >
              {isDone && <Check size={11} strokeWidth={3} />}
              Step {stepNum}
            </span>
            <div className="min-w-0">
              <h3 className="text-[14.5px] font-bold text-text-primary truncate">{title}</h3>
              <p className="text-[12px] font-normal text-text-secondary mt-0.5 truncate">
                {getStepSummary(stepNum)}
              </p>
            </div>
          </div>
          <span
            className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
              isActive ? 'bg-primary-container text-primary' : 'bg-bg-page text-text-tertiary'
            }`}
          >
            <ChevronDown
              size={17}
              className={`transition-transform duration-300 ${isActive ? 'rotate-180' : ''}`}
            />
          </span>
        </button>
      );
    };

    const renderStepFooter = (stepNum: number, options?: { canAdvance?: boolean; showSkip?: boolean; nextLabel?: string; onNext?: () => void }) => {
      const canAdvance = options?.canAdvance ?? true;
      const showSkip = options?.showSkip ?? stepNum > 1;
      const nextStep = stepNum < 7 ? stepNum + 1 : 0;
      return (
        <div className="flex justify-end gap-2.5 pt-4 mt-2 border-t border-border-default/80">
          {stepNum > 1 && (
            <button
              type="button"
              onClick={() => setActiveStep(stepNum - 1)}
              className={prevBtnClass}
            >
              PREVIOUS
            </button>
          )}
          {showSkip && (
            <button
              type="button"
              onClick={() => markCompletedAndAdvance(stepNum, nextStep)}
              className={prevBtnClass}
            >
              SKIP
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              if (options?.onNext) {
                options.onNext();
              } else {
                markCompletedAndAdvance(stepNum, nextStep);
              }
            }}
            className={nextBtnClass(canAdvance)}
          >
            {options?.nextLabel || 'NEXT'}
          </button>
        </div>
      );
    };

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

        {/* Product Header matching CreateBusinessProfileForm */}
        <div className="bg-bg-surface border border-border-default/85 rounded-xl shadow-2xs px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <button
              type="button"
              onClick={() => setFormMode('list')}
              className="w-9 h-9 rounded-xl bg-bg-surface-secondary/80 hover:bg-border-default/70 flex items-center justify-center text-text-secondary transition-colors cursor-pointer shrink-0"
              title="Back to Dealer Master"
            >
              <ArrowLeft size={17} />
            </button>
            <div className="w-9 h-9 rounded-xl bg-primary-container text-primary border border-primary-container flex items-center justify-center shrink-0">
              <Building2 size={18} />
            </div>
            <div className="min-w-0">
              <h2 className="text-[16px] font-bold text-text-primary tracking-tight truncate">
                {formMode === 'edit' ? 'Edit Dealer' : 'Add New Dealer'}
              </h2>
              <p className="text-[12px] font-normal text-text-secondary truncate">
                Configure dealer details, channels, virtual numbers, and hours step by step
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <StatusToggle
              status={formStatus}
              onToggle={() => setFormStatus((s) => (s === 'Active' ? 'Inactive' : 'Active'))}
            />
            <button
              type="button"
              onClick={handleResetForm}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border-default bg-bg-surface text-[13px] font-normal text-text-secondary hover:bg-bg-surface-secondary transition-colors cursor-pointer"
            >
              <RotateCcw size={14} />
              Reset
            </button>
            <button
              type="button"
              disabled={!isStep1Valid}
              onClick={handleSaveForm}
              className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-[13px] font-normal transition-all ${
                isStep1Valid
                  ? 'bg-primary text-white shadow-sm shadow-blue-500/20 hover:bg-primary-dark active:scale-95 cursor-pointer'
                  : 'bg-bg-surface-secondary text-text-tertiary border border-border-default cursor-not-allowed'
              }`}
            >
              <CheckCircle2 size={15} />
              Save Dealer
            </button>
          </div>
        </div>

        {/* Horizontal 7-Step Pill Bar */}
        <div className="bg-bg-surface rounded-xl border border-border-default/80 px-5 py-4 shadow-2xs overflow-x-auto custom-scrollbar">
          <div className="flex items-center min-w-[700px] justify-between gap-1">
            {DEALER_STEP_DEFINITIONS.map((step, idx) => {
              const isCurrent = activeStep === step.num;
              const isDone = completedSteps.includes(step.num) && !isCurrent;
              return (
                <React.Fragment key={step.num}>
                  <button
                    type="button"
                    onClick={() => setActiveStep(step.num)}
                    className="flex flex-col items-center gap-1.5 group cursor-pointer shrink-0 px-1"
                  >
                    <span
                      className={`w-7 h-7 rounded-full text-[12px] font-normal flex items-center justify-center transition-all ${
                        isDone
                          ? 'bg-success text-white shadow-xs'
                          : isCurrent
                            ? 'bg-primary text-white shadow-sm ring-4 ring-blue-100'
                            : 'bg-bg-surface-secondary text-text-secondary border border-border-default group-hover:border-primary group-hover:text-primary'
                      }`}
                    >
                      {isDone ? <Check size={13} strokeWidth={3} /> : step.num}
                    </span>
                    <span
                      className={`text-[12px] whitespace-nowrap transition-colors ${
                        isCurrent
                          ? 'font-normal text-primary'
                          : 'font-normal text-text-secondary group-hover:text-text-primary'
                      }`}
                    >
                      {step.shortLabel}
                    </span>
                  </button>
                  {idx < DEALER_STEP_DEFINITIONS.length - 1 && (
                    <div
                      className={`flex-1 h-[2px] min-w-[18px] -mt-5 rounded-full transition-colors ${
                        isDone ? 'bg-emerald-400' : 'bg-border-default'
                      }`}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Stepper Accordion Cards */}
        <div className="flex flex-col gap-3.5">
          {/* STEP 1: Dealer Identity & Classification */}
          <div className={cardShellClass(1)}>
            {renderStepCardHeader(1, DEALER_STEP_DEFINITIONS[0].title)}
            <AnimatePresence initial={false}>
              {activeStep === 1 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="border-t border-border-default overflow-hidden"
                >
                  <div className="p-6 bg-bg-surface flex flex-col gap-4 rounded-b-xl">
                    <p className="text-[13px] font-normal text-text-secondary">
                      Enter the required dealer identifiers and hierarchy details to register this outlet.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-4">
                      {STEP_1_DEALER_FIELDS.map(renderField)}
                    </div>
                    {renderStepFooter(1, {
                      canAdvance: isStep1Valid,
                      showSkip: false,
                      onNext: () => {
                        if (!isStep1Valid) {
                          onShowToast?.('Please enter both Dealer Code and Outlet Name before continuing.', 'error');
                          return;
                        }
                        markCompletedAndAdvance(1, 2);
                      },
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* STEP 2: Location & Address Details */}
          <div className={cardShellClass(2)}>
            {renderStepCardHeader(2, DEALER_STEP_DEFINITIONS[1].title)}
            <AnimatePresence initial={false}>
              {activeStep === 2 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="border-t border-border-default overflow-hidden"
                >
                  <div className="p-6 bg-bg-surface flex flex-col gap-4 rounded-b-xl">
                    <p className="text-[13px] font-normal text-text-secondary">
                      Specify territory hierarchy, full street address, and GPS coordinates.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-4">
                      {STEP_2_LOCATION_FIELDS.map(renderField)}
                    </div>
                    {renderStepFooter(2)}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* STEP 3: Contact & Notification Details */}
          <div className={cardShellClass(3)}>
            {renderStepCardHeader(3, DEALER_STEP_DEFINITIONS[2].title)}
            <AnimatePresence initial={false}>
              {activeStep === 3 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="border-t border-border-default overflow-hidden"
                >
                  <div className="p-6 bg-bg-surface flex flex-col gap-4 rounded-b-xl">
                    <p className="text-[13px] font-normal text-text-secondary">
                      Provide customer-facing emails and sales, service, and notification phone numbers.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-4">
                      {STEP_3_CONTACT_FIELDS.map(renderField)}
                    </div>
                    {renderStepFooter(3)}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* STEP 4: Virtual Numbers & Forwarding */}
          <div className={cardShellClass(4)}>
            {renderStepCardHeader(4, DEALER_STEP_DEFINITIONS[3].title)}
            <AnimatePresence initial={false}>
              {activeStep === 4 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="border-t border-border-default overflow-hidden"
                >
                  <div className="p-6 bg-bg-surface flex flex-col gap-4 rounded-b-xl">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="text-[13px] font-normal text-text-secondary">
                        Map virtual tracking numbers by channel and assign sales/service forwarding lines.
                      </p>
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

                    {renderStepFooter(4)}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* STEP 5: Website, Social & Ad Accounts */}
          <div className={cardShellClass(5)}>
            {renderStepCardHeader(5, DEALER_STEP_DEFINITIONS[4].title)}
            <AnimatePresence initial={false}>
              {activeStep === 5 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="border-t border-border-default overflow-hidden"
                >
                  <div className="p-6 bg-bg-surface flex flex-col gap-4 rounded-b-xl">
                    <p className="text-[13px] font-normal text-text-secondary">
                      Connect Google Business Profile, Facebook, Instagram, and paid ad account IDs.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-4">
                      {STEP_5_DIGITAL_FIELDS.map(renderField)}
                    </div>
                    {renderStepFooter(5)}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* STEP 6: Working Hours */}
          <div className={cardShellClass(6)}>
            {renderStepCardHeader(6, DEALER_STEP_DEFINITIONS[5].title)}
            <AnimatePresence initial={false}>
              {activeStep === 6 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="border-t border-border-default overflow-hidden"
                >
                  <div className="p-6 bg-bg-surface flex flex-col gap-4 rounded-b-xl">
                    <p className="text-[13px] font-normal text-text-secondary">
                      Set Business Hours for this dealer outlet.
                    </p>
                    <div className="space-y-3">
                      <label className="flex items-start gap-3 cursor-pointer p-3.5 rounded-xl border border-border-default/80 hover:border-primary/40 transition-colors">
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

                      <label className="flex items-start gap-3 cursor-pointer p-3.5 rounded-xl border border-border-default/80 hover:border-primary/40 transition-colors">
                        <input
                          type="radio"
                          name="workingHoursMode"
                          checked={workingHoursMode === 'custom'}
                          onChange={() => setWorkingHoursMode('custom')}
                          className="mt-0.5 w-4 h-4 accent-[#1867FF] cursor-pointer"
                        />
                        <div className="flex-1">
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

                    {renderStepFooter(6)}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* STEP 7: Custom Fields */}
          <div className={cardShellClass(7)}>
            {renderStepCardHeader(7, DEALER_STEP_DEFINITIONS[6].title)}
            <AnimatePresence initial={false}>
              {activeStep === 7 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="border-t border-border-default overflow-hidden"
                >
                  <div className="p-6 bg-bg-surface flex flex-col gap-4 rounded-b-xl">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="text-[13px] font-normal text-text-secondary">
                        Configure additional dealer metadata attributes or add custom key-value fields.
                      </p>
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

                    {renderStepFooter(7, { nextLabel: 'FINISH' })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Completion & Save Card */}
        <div className="bg-bg-surface rounded-xl border border-border-default/80 shadow-2xs px-6 py-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center border ${
                isStep1Valid
                  ? 'bg-success-container text-success-dark border-success/25'
                  : 'bg-bg-surface-secondary text-text-tertiary border-border-default'
              }`}
            >
              <Clock size={17} />
            </div>
            <div>
              <p className="text-[14px] font-normal text-text-primary">
                {completedSteps.length === DEALER_STEP_DEFINITIONS.length
                  ? "All steps completed - you're finished"
                  : `${completedSteps.length} of ${DEALER_STEP_DEFINITIONS.length} steps reviewed`}
              </p>
              <p className="text-[12px] font-normal text-text-secondary">
                {isStep1Valid
                  ? 'Ready to save this dealer record to Dealer Master.'
                  : 'Fill in Dealer Code and Outlet Name in Step 1 to enable saving.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setFormMode('list')}
              className="px-5 py-2 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal uppercase tracking-wide text-text-secondary hover:bg-bg-surface-secondary transition-colors cursor-pointer"
            >
              CANCEL
            </button>
            <button
              type="button"
              disabled={!isStep1Valid}
              onClick={handleSaveForm}
              className={`px-6 py-2 rounded-xl text-[13px] font-normal uppercase tracking-wide transition-all ${
                isStep1Valid
                  ? 'bg-primary text-white hover:bg-primary-dark active:scale-95 cursor-pointer shadow-sm'
                  : 'bg-bg-surface-secondary text-text-tertiary border border-border-default cursor-not-allowed'
              }`}
            >
              {formMode === 'edit' ? 'UPDATE' : 'SAVE'}
            </button>
          </div>
        </div>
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
        <h2 className="text-[14.5px] font-bold text-text-primary tracking-tight">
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
              <tr className="bg-bg-page/90 border-b border-border-default/80 text-[13px] font-bold text-text-primary">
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
