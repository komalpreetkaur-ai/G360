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
  X,
} from 'lucide-react';
import { BulkUploadModal } from './AccountUsersModals';
import { StatusToggle, type CustomFieldEntry } from './DealerMasterView';

export interface ProductMasterRecord {
  id: string;
  name: string;
  code: string;
  description: string;
  type: string;
  category: string;
  subCategory?: string;
  channels?: string[];
  acceptEnquiry?: 'Yes' | 'No';
  status: 'Active' | 'Inactive';
  customFields?: CustomFieldEntry[];
}

const INITIAL_PRODUCTS: ProductMasterRecord[] = [
  { id: 'pm-1', name: 'PULSAR N160 UG', code: '00JR33', description: '', type: '', category: '~~', status: 'Inactive' },
  { id: 'pm-2', name: 'PULSAR N250 UG', code: '00JR34', description: '', type: '', category: '~~', status: 'Inactive' },
  { id: 'pm-3', name: 'PULSAR NS 160 DC', code: '00JF45', description: '', type: '', category: 'PULSAR~~PULSAR', status: 'Active' },
  { id: 'pm-4', name: 'PULSAR NS 400', code: '00JL28', description: '', type: '', category: '~~', status: 'Inactive' },
  { id: 'pm-5', name: 'CHETAK C3503', code: '00GL0M', description: '', type: '', category: 'CHETAK~~CHETAK', status: 'Active' },
  { id: 'pm-6', name: 'KTM 390 Adventure R', code: '00JG0P', description: 'KTM 390 Adventure R Orange', type: '', category: 'Travel~~Travel', status: 'Active' },
  { id: 'pm-7', name: 'Bonneville Bobber', code: 'DVB', description: 'Bonneville Bobber MT GRAPHITE-...', type: '', category: 'Big Bikes~~Big Bikes', status: 'Active' },
  { id: 'pm-8', name: 'PULSAR NS 125 DISC', code: '00JF46', description: '', type: '', category: '~~', status: 'Inactive' },
  { id: 'pm-9', name: 'PULSAR N 160 TC SS', code: '00JR45', description: '', type: '', category: '~~', status: 'Inactive' },
  { id: 'pm-10', name: 'CHETAK C30 01', code: '00GL0L', description: '', type: '', category: '~~', status: 'Inactive' },
];

const PRODUCT_TYPES = ['Two Wheeler', 'Electric Vehicle', 'Superbike', 'Accessory'] as const;
const CATEGORY_OPTIONS = ['PULSAR', 'CHETAK', 'Travel', 'Big Bikes', 'Naked Street'] as const;
const SUBCATEGORY_OPTIONS = ['PULSAR', 'CHETAK', 'Travel', 'Big Bikes', 'Commuter', 'Sports'] as const;
const CHANNEL_OPTIONS = ['Bajaj Mc', 'Chetak', 'Ktm', 'Triumph'] as const;

const inputBaseClass =
  'w-full h-10 px-3.5 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 placeholder:text-slate-400 outline-none focus:border-[#1867FF] focus:ring-2 focus:ring-[#1867FF]/15 transition-all';

export function ProductMasterView({
  selectedAccount,
  onShowToast,
}: {
  selectedAccount: string;
  onShowToast?: (message: string, type?: 'success' | 'info' | 'error') => void;
}) {
  const [products, setProducts] = useState<ProductMasterRecord[]>(INITIAL_PRODUCTS);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'Inactive'>('All');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [showBulkModal, setShowBulkModal] = useState(false);

  // Add / Edit Product form state
  const [formMode, setFormMode] = useState<'list' | 'add' | 'edit'>('list');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [description, setDescription] = useState('');
  const [productType, setProductType] = useState('');
  const [category, setCategory] = useState('');
  const [subCategory, setSubCategory] = useState('');
  const [channels, setChannels] = useState<string[]>([...CHANNEL_OPTIONS]);
  const [isChannelPickerOpen, setIsChannelPickerOpen] = useState(false);
  const [status, setStatus] = useState<'Active' | 'Inactive'>('Inactive');
  const [acceptEnquiry, setAcceptEnquiry] = useState<'Yes' | 'No'>('Yes');
  const [customFields, setCustomFields] = useState<CustomFieldEntry[]>([]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [products, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const pagedProducts = filteredProducts.slice((page - 1) * pageSize, page * pageSize);

  const openAddForm = () => {
    setFormMode('add');
    setEditingId(null);
    setName('');
    setCode('');
    setDescription('');
    setProductType('');
    setCategory('');
    setSubCategory('');
    setChannels([...CHANNEL_OPTIONS]);
    setIsChannelPickerOpen(false);
    setStatus('Inactive');
    setAcceptEnquiry('Yes');
    setCustomFields([]);
  };

  const openEditForm = (item: ProductMasterRecord) => {
    const [catPart = '', subPart = ''] = item.category.split('~~');
    setFormMode('edit');
    setEditingId(item.id);
    setName(item.name);
    setCode(item.code);
    setDescription(item.description);
    setProductType(item.type);
    setCategory(catPart);
    setSubCategory(item.subCategory || subPart);
    setChannels(item.channels && item.channels.length > 0 ? item.channels : [...CHANNEL_OPTIONS]);
    setIsChannelPickerOpen(false);
    setStatus(item.status);
    setAcceptEnquiry(item.acceptEnquiry || 'Yes');
    setCustomFields(item.customFields || []);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedCode = code.trim();
    if (!trimmedName || !trimmedCode) {
      onShowToast?.('Please enter both Product Name and Code.', 'error');
      return;
    }

    const composedCategory = `${category.trim()}~~${subCategory.trim()}`;
    const record: ProductMasterRecord = {
      id: editingId || `pm-${Date.now()}`,
      name: trimmedName,
      code: trimmedCode,
      description: description.trim(),
      type: productType,
      category: composedCategory,
      subCategory: subCategory.trim(),
      channels: [...channels],
      acceptEnquiry,
      status,
      customFields: [...customFields],
    };

    if (formMode === 'edit' && editingId) {
      setProducts((prev) => prev.map((p) => (p.id === editingId ? record : p)));
      onShowToast?.(`Updated product "${trimmedName}"`, 'success');
    } else {
      setProducts((prev) => [record, ...prev]);
      setPage(1);
      onShowToast?.(`Added product "${trimmedName}"`, 'success');
    }
    setFormMode('list');
  };

  if (formMode !== 'list') {
    const remainingChannels = CHANNEL_OPTIONS.filter((ch) => !channels.includes(ch));
    return (
      <div className="max-w-[1320px] mx-auto space-y-5">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[12.5px] font-medium text-slate-400">
          <span>Dashboard</span>
          <span>&gt;</span>
          <button
            type="button"
            onClick={() => setFormMode('list')}
            className="hover:text-[#1867FF] transition-colors cursor-pointer"
          >
            Product Master
          </button>
          <span>&gt;</span>
          <span className="font-bold text-slate-800">
            {formMode === 'edit' ? 'Edit Product' : 'Add New Product'}
          </span>
        </div>

        {/* Add / Edit Product Card */}
        <form
          onSubmit={handleSave}
          className="bg-white border border-slate-200/85 rounded-2xl shadow-2xs p-6 sm:p-7 space-y-5"
        >
          <h2 className="text-[18px] font-black text-slate-900 tracking-tight">
            {formMode === 'edit' ? 'Edit Product' : 'Add New Product'}
          </h2>

          {/* Row 1: Name | Code */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-4">
            <div>
              <label className="block text-[12.5px] font-bold text-slate-800 mb-1.5">
                Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter Name"
                className={inputBaseClass}
              />
            </div>

            <div>
              <label className="block text-[12.5px] font-bold text-slate-800 mb-1.5">
                Code
              </label>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Enter Code"
                className={inputBaseClass}
              />
            </div>
          </div>

          {/* Row 2: Description | Type */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-4 items-start">
            <div>
              <label className="block text-[12.5px] font-bold text-slate-800 mb-1.5">
                Description
              </label>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter Description"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 placeholder:text-slate-400 outline-none focus:border-[#1867FF] focus:ring-2 focus:ring-[#1867FF]/15 transition-all resize-y"
              />
            </div>

            <div>
              <label className="block text-[12.5px] font-bold text-slate-800 mb-1.5">
                Type
              </label>
              <div className="relative">
                <select
                  value={productType}
                  onChange={(e) => setProductType(e.target.value)}
                  className={`${inputBaseClass} appearance-none pr-9 ${
                    productType ? 'text-slate-800' : 'text-slate-400'
                  }`}
                >
                  <option value="">Select Type</option>
                  {PRODUCT_TYPES.map((t) => (
                    <option key={t} value={t} className="text-slate-800">
                      {t}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={15}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />
              </div>
            </div>
          </div>

          {/* Row 3: Category | Sub Category */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-4">
            <div>
              <label className="block text-[12.5px] font-bold text-slate-800 mb-1.5">
                Category
              </label>
              <div className="relative">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className={`${inputBaseClass} appearance-none pr-9 ${
                    category ? 'text-slate-800' : 'text-slate-400'
                  }`}
                >
                  <option value="">Select Category</option>
                  {CATEGORY_OPTIONS.map((c) => (
                    <option key={c} value={c} className="text-slate-800">
                      {c}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={15}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[12.5px] font-bold text-slate-800 mb-1.5">
                Sub Category
              </label>
              <div className="relative">
                <select
                  value={subCategory}
                  onChange={(e) => setSubCategory(e.target.value)}
                  className={`${inputBaseClass} appearance-none pr-9 ${
                    subCategory ? 'text-slate-800' : 'text-slate-400'
                  }`}
                >
                  <option value="">Select Sub Category</option>
                  {SUBCATEGORY_OPTIONS.map((s) => (
                    <option key={s} value={s} className="text-slate-800">
                      {s}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={15}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />
              </div>
            </div>
          </div>

          {/* Row 4: Channel Multi-Select Chips | Status */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-4 items-start">
            <div className="relative">
              <label className="block text-[12.5px] font-bold text-slate-800 mb-1.5">
                Channel
              </label>
              <div
                onClick={() => setIsChannelPickerOpen((v) => !v)}
                className="min-h-10 px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2 cursor-pointer focus-within:border-[#1867FF] focus-within:ring-2 focus-within:ring-[#1867FF]/15"
              >
                <div className="flex flex-wrap items-center gap-1.5 flex-1 min-w-0">
                  {channels.length === 0 ? (
                    <span className="text-[13px] text-slate-400 px-1">Select Channels...</span>
                  ) : (
                    channels.map((ch) => (
                      <span
                        key={ch}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#0D8BFF] text-white text-[12px] font-semibold leading-none"
                      >
                        <span>{ch}</span>
                        <button
                          type="button"
                          aria-label={`Remove ${ch}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setChannels((prev) => prev.filter((item) => item !== ch));
                          }}
                          className="hover:opacity-80 cursor-pointer"
                        >
                          <X size={11} strokeWidth={2.5} />
                        </button>
                      </span>
                    ))
                  )}
                </div>

                <div className="flex items-center gap-1.5 shrink-0 pl-2 border-l border-slate-200">
                  {channels.length > 0 && (
                    <button
                      type="button"
                      aria-label="Clear all channels"
                      onClick={(e) => {
                        e.stopPropagation();
                        setChannels([]);
                      }}
                      className="text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
                    >
                      <X size={13} />
                    </button>
                  )}
                  <ChevronDown size={15} className="text-slate-400" />
                </div>
              </div>

              {isChannelPickerOpen && (
                <>
                  <div
                    className="fixed inset-0 z-20"
                    onClick={() => setIsChannelPickerOpen(false)}
                  />
                  <div className="absolute left-0 top-full mt-1.5 w-64 bg-white border border-slate-200 rounded-xl shadow-lg p-1.5 z-30">
                    {CHANNEL_OPTIONS.map((ch) => {
                      const active = channels.includes(ch);
                      return (
                        <button
                          key={ch}
                          type="button"
                          onClick={() =>
                            setChannels((prev) =>
                              prev.includes(ch)
                                ? prev.filter((item) => item !== ch)
                                : [...prev, ch]
                            )
                          }
                          className={`w-full px-3 py-1.5 rounded-lg text-left text-[12.5px] font-semibold flex items-center justify-between cursor-pointer ${
                            active ? 'bg-blue-50 text-[#1867FF]' : 'text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <span>{ch}</span>
                          {active && <Check size={13} className="text-[#1867FF]" />}
                        </button>
                      );
                    })}
                    {remainingChannels.length === 0 && (
                      <div className="px-3 py-1 text-[11px] text-slate-400 font-medium">
                        All channels selected
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            <div>
              <label className="block text-[12.5px] font-bold text-slate-800 mb-2">
                Status
              </label>
              <StatusToggle
                status={status}
                onToggle={() => setStatus((s) => (s === 'Active' ? 'Inactive' : 'Active'))}
              />
            </div>
          </div>

          {/* Row 5: Accept Enquiry */}
          <div>
            <label className="block text-[12.5px] font-bold text-slate-800 mb-2">
              Accept Enquiry
            </label>
            <div className="flex items-center gap-6">
              {(['Yes', 'No'] as const).map((opt) => (
                <label
                  key={opt}
                  className="inline-flex items-center gap-2 text-[13px] font-medium text-slate-800 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="acceptEnquiry"
                    checked={acceptEnquiry === opt}
                    onChange={() => setAcceptEnquiry(opt)}
                    className="w-4 h-4 accent-[#1867FF] cursor-pointer"
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Custom Fields Section */}
          <div className="pt-4 border-t border-slate-200/80 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-[15px] font-extrabold text-slate-900">Custom Fields</h3>
              <button
                type="button"
                onClick={() =>
                  setCustomFields((prev) => [
                    ...prev,
                    { id: `pcf-${Date.now()}`, fieldName: '', value: '' },
                  ])
                }
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-[#1867FF] hover:bg-[#0E57E8] text-white text-[12.5px] font-extrabold shadow-xs active:scale-95 transition-all cursor-pointer"
              >
                <Plus size={15} strokeWidth={2.4} />
                <span>Add New Field</span>
              </button>
            </div>

            {customFields.length === 0 ? (
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 py-3.5 px-4 text-center text-[13px] font-medium text-slate-400">
                To add a New Field, click &quot;Add New Field&quot;
              </div>
            ) : (
              <div className="space-y-3">
                {customFields.map((cf) => (
                  <div
                    key={cf.id}
                    className="grid grid-cols-1 md:grid-cols-[1fr_2fr_auto] gap-3 items-end"
                  >
                    <div>
                      <label className="block text-[12.5px] font-bold text-slate-800 mb-1.5">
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
                        placeholder="Enter Field Name"
                        className={inputBaseClass}
                      />
                    </div>

                    <div>
                      <label className="block text-[12.5px] font-bold text-slate-800 mb-1.5">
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
                      className="h-10 w-10 rounded-xl hover:bg-slate-100 text-slate-600 flex items-center justify-center cursor-pointer transition-colors"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Form Actions Footer */}
          <div className="pt-4 border-t border-slate-200/80 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setFormMode('list')}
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
    );
  }

  return (
    <div className="max-w-[1320px] mx-auto space-y-5">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-[12.5px] font-medium text-slate-400">
        <span>Dashboard</span>
        <span>&gt;</span>
        <span className="font-bold text-slate-800">Product Master</span>
      </div>

      {/* Header Row: Title + Search + Filter + Export Data + Bulk Upload + Add Product */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[20px] font-black text-slate-900 tracking-tight">
          Product Master
        </h2>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search"
              className="h-10 w-60 pl-9 pr-3.5 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 placeholder:text-slate-400 outline-none focus:border-[#1867FF] focus:ring-2 focus:ring-[#1867FF]/15 transition-all"
            />
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setIsFilterOpen((v) => !v)}
              className={`inline-flex items-center gap-2 h-10 px-4 rounded-xl border text-[12.5px] font-extrabold transition-colors cursor-pointer ${
                statusFilter !== 'All'
                  ? 'border-[#1867FF] bg-blue-50 text-[#1867FF]'
                  : 'border-blue-400 bg-white hover:bg-blue-50 text-[#1867FF]'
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
                <div className="absolute right-0 top-full mt-2 w-44 bg-white border border-slate-200 rounded-xl shadow-lg p-1.5 z-30">
                  <div className="px-2.5 py-1 text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400 border-b border-slate-100 mb-1">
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
                      className={`w-full px-2.5 py-1.5 rounded-lg text-left text-[12.5px] font-semibold flex items-center justify-between cursor-pointer ${
                        statusFilter === opt
                          ? 'bg-blue-50 text-[#1867FF]'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span>{opt}</span>
                      {statusFilter === opt && <Check size={13} className="text-[#1867FF]" />}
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
                `Exported ${filteredProducts.length} Product Master record(s) to CSV`,
                'success'
              )
            }
            className="inline-flex items-center gap-2 h-10 px-4 rounded-xl border border-blue-400 bg-white hover:bg-blue-50 text-[#1867FF] text-[12.5px] font-extrabold shadow-2xs transition-colors cursor-pointer"
          >
            <Download size={15} />
            <span>Export Data</span>
          </button>

          <button
            type="button"
            onClick={() => setShowBulkModal(true)}
            className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl border border-blue-400 bg-white hover:bg-blue-50 text-[#1867FF] text-[12.5px] font-extrabold shadow-2xs transition-colors cursor-pointer"
          >
            <Plus size={15} strokeWidth={2.4} />
            <span>Bulk Upload</span>
          </button>

          <button
            type="button"
            onClick={openAddForm}
            className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-[#1867FF] hover:bg-[#0E57E8] text-white text-[12.5px] font-extrabold shadow-xs active:scale-95 transition-all cursor-pointer"
          >
            <Plus size={15} strokeWidth={2.4} />
            <span>Add Product</span>
          </button>
        </div>
      </div>

      {/* Product Master Table */}
      <div className="bg-white border border-slate-200/85 rounded-2xl shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/90 border-b border-slate-200/80 text-[12.5px] font-bold text-slate-800">
                <th className="py-3.5 px-3 w-10">
                  <input
                    type="checkbox"
                    aria-label="Select all products on page"
                    checked={
                      pagedProducts.length > 0 &&
                      pagedProducts.every((p) => selectedIds.includes(p.id))
                    }
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedIds((prev) => [
                          ...new Set([...prev, ...pagedProducts.map((p) => p.id)]),
                        ]);
                      } else {
                        const pageSet = new Set(pagedProducts.map((p) => p.id));
                        setSelectedIds((prev) => prev.filter((id) => !pageSet.has(id)));
                      }
                    }}
                    className="w-4 h-4 rounded border-slate-300 accent-[#1867FF] cursor-pointer"
                  />
                </th>
                <th className="py-3.5 px-3 w-16">S.No</th>
                <th className="py-3.5 px-3">Name</th>
                <th className="py-3.5 px-3">Code</th>
                <th className="py-3.5 px-3">Description</th>
                <th className="py-3.5 px-3">Type</th>
                <th className="py-3.5 px-3">Category</th>
                <th className="py-3.5 px-4 w-32">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[13px]">
              {pagedProducts.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-14 px-4 text-center text-slate-500 font-medium">
                    No products match your current search or filter.
                  </td>
                </tr>
              ) : (
                pagedProducts.map((product, index) => (
                  <tr key={product.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-3">
                      <input
                        type="checkbox"
                        aria-label={`Select ${product.name}`}
                        checked={selectedIds.includes(product.id)}
                        onChange={() =>
                          setSelectedIds((prev) =>
                            prev.includes(product.id)
                              ? prev.filter((id) => id !== product.id)
                              : [...prev, product.id]
                          )
                        }
                        className="w-4 h-4 rounded border-slate-300 accent-[#1867FF] cursor-pointer"
                      />
                    </td>
                    <td className="py-3 px-3 font-medium text-slate-700">
                      {(page - 1) * pageSize + index + 1}
                    </td>
                    <td className="py-3 px-3">
                      <button
                        type="button"
                        onClick={() => openEditForm(product)}
                        className="font-semibold text-[#1867FF] hover:underline cursor-pointer text-left"
                      >
                        {product.name}
                      </button>
                    </td>
                    <td className="py-3 px-3 text-slate-800 font-medium">{product.code}</td>
                    <td className="py-3 px-3 text-slate-700 max-w-[230px] truncate">
                      {product.description}
                    </td>
                    <td className="py-3 px-3 text-slate-700">{product.type}</td>
                    <td className="py-3 px-3 text-slate-800 font-medium">{product.category}</td>
                    <td className="py-3 px-4">
                      <StatusToggle
                        status={product.status}
                        onToggle={() => {
                          const nextStatus =
                            product.status === 'Active' ? 'Inactive' : 'Active';
                          setProducts((prev) =>
                            prev.map((p) =>
                              p.id === product.id ? { ...p, status: nextStatus } : p
                            )
                          );
                          onShowToast?.(
                            `${product.name} marked ${nextStatus}`,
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
          aria-label="Previous product page"
          className="w-9 h-9 rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 disabled:opacity-45 flex items-center justify-center cursor-pointer"
        >
          <ChevronLeft size={15} />
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPage(p)}
            className={`w-9 h-9 rounded-lg border text-[13px] font-bold flex items-center justify-center transition-colors cursor-pointer ${
              page === p
                ? 'border-[#1867FF] bg-blue-50 text-[#1867FF]'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {p}
          </button>
        ))}

        <button
          type="button"
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
          aria-label="Next product page"
          className="w-9 h-9 rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 disabled:opacity-45 flex items-center justify-center cursor-pointer"
        >
          <ChevronRight size={15} />
        </button>

        <select
          value={pageSize}
          onChange={(e) => {
            setPageSize(Number(e.target.value));
            setPage(1);
          }}
          aria-label="Product rows per page"
          className="h-9 px-3 rounded-lg border border-slate-200 bg-white text-[12.5px] font-semibold text-slate-700 outline-none cursor-pointer"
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
