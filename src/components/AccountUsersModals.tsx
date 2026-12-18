import React, { useState, useRef, useMemo } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  MoreVertical,
  RefreshCw,
  Search,
  X,
} from 'lucide-react';
import type { AccountDetailUser } from './AccountDetailView';

/* ─── BULK UPLOAD MODAL ───────────────────────────────────────────────────── */

interface BulkUploadRow {
  id: string;
  user: string;
  dateTime: string;
  status: 'Pending' | 'Finished Successfully';
  file: string;
  results: string;
  hasWarning: boolean;
}

const INITIAL_BULK_ROWS: BulkUploadRow[] = [
  { id: 'bu-1', user: 'Sourabh.chopra', dateTime: '27 Oct 2026, 04:25 pm', status: 'Pending', file: 'DealerCredent......', results: '11 Failed, 603 Success', hasWarning: true },
  { id: 'bu-2', user: 'Sourabh.chopra', dateTime: '22 Oct 2026, 05:08 pm', status: 'Finished Successfully', file: 'sample_users_......', results: '1 Success', hasWarning: false },
  { id: 'bu-3', user: 'Sourabh.chopra', dateTime: '22 Oct 2026, 05:03 pm', status: 'Finished Successfully', file: 'sample_users_......', results: '1 Success', hasWarning: false },
  { id: 'bu-4', user: 'Sourabh.chopra', dateTime: '22 Oct 2026, 01:38 pm', status: 'Finished Successfully', file: 'sample_users_......', results: '1 Success', hasWarning: false },
  { id: 'bu-5', user: 'Sourabh.chopra', dateTime: '22 Oct 2026, 01:37 pm', status: 'Finished Successfully', file: 'sample_users_......', results: '1 Success', hasWarning: false },
  { id: 'bu-6', user: 'Sourabh.chopra', dateTime: '22 Oct 2026, 01:37 pm', status: 'Finished Successfully', file: 'sample_users_......', results: '1 Success', hasWarning: false },
  { id: 'bu-7', user: 'Sourabh.chopra', dateTime: '22 Oct 2026, 01:36 pm', status: 'Pending', file: 'DealerCredent......', results: '10 Failed, 483 Success', hasWarning: true },
  { id: 'bu-8', user: 'Sourabh.chopra', dateTime: '22 Oct 2026, 01:35 pm', status: 'Pending', file: 'DealerCredent......', results: '10 Failed, 483 Success', hasWarning: true },
];

export function BulkUploadModal({
  accountName,
  onClose,
  onShowToast,
}: {
  accountName: string;
  onClose: () => void;
  onShowToast?: (msg: string, type?: 'success' | 'info' | 'error') => void;
}) {
  const [rows, setRows] = useState<BulkUploadRow[]>(INITIAL_BULK_ROWS);
  const [search, setSearch] = useState('');
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const visibleRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return q
      ? rows.filter(
          (r) =>
            r.user.toLowerCase().includes(q) ||
            r.file.toLowerCase().includes(q) ||
            r.status.toLowerCase().includes(q)
        )
      : rows;
  }, [rows, search]);

  const handleDownloadSample = () => {
    const sampleCsv = [
      'Full Name,Email Address,Username,Contact Number,User Level,Channel,Applications',
      `Rahul Sharma,rahul@${accountName.toLowerCase().replace(/\s+/g, '')}.com,rahul.sharma,9822012345,Dealer User,bajaj mc,GeoBiz;Socionix`,
    ].join('\n');
    const blob = new Blob([sampleCsv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'sample_users_bulk_upload.csv';
    link.click();
    URL.revokeObjectURL(url);
    onShowToast?.('Downloaded sample_users_bulk_upload.csv', 'success');
  };

  const handleUpload = () => {
    const fileLabel = selectedFileName || `sample_users_${accountName.toLowerCase()}.csv`;
    const newRow: BulkUploadRow = {
      id: `bu-${Date.now()}`,
      user: 'Komalpreet.kaur',
      dateTime: '15 Dec 2026, 01:08 pm',
      status: 'Finished Successfully',
      file: fileLabel.length > 18 ? `${fileLabel.slice(0, 14)}...` : fileLabel,
      results: '12 Success',
      hasWarning: false,
    };
    setRows((prev) => [newRow, ...prev]);
    setSelectedFileName(null);
    onShowToast?.(`Uploaded ${fileLabel} successfully`, 'success');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans">
      <div className="fixed inset-0 bg-black/35 backdrop-blur-[2px]" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Bulk Upload"
        className="relative z-10 w-full max-w-[920px] max-h-[88dvh] bg-bg-surface rounded-xl border border-border-default shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="px-6 py-4 bg-bg-surface-secondary/80 border-b border-border-default flex items-center justify-between gap-3 shrink-0">
          <h3 className="text-[16px] font-normal text-text-primary">Bulk Upload</h3>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleDownloadSample}
              className="text-[13px] font-normal text-primary underline hover:text-primary-dark cursor-pointer"
            >
              Download Sample File
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Bulk Upload"
              className="w-8 h-8 rounded-full hover:bg-border-default/70 flex items-center justify-center text-text-secondary cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-5 bg-bg-surface">
          {/* Dashed Dropzone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              const f = e.dataTransfer.files?.[0];
              if (f) setSelectedFileName(f.name);
            }}
            className={`rounded-xl border-2 border-dashed px-6 py-7 text-center transition-colors ${
              isDragging
                ? 'border-primary bg-primary-container/70'
                : 'border-sky-300/80 bg-bg-page/30'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,.xlsx,.xls"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) setSelectedFileName(f.name);
              }}
            />
            <div className="text-[14px] font-normal text-text-secondary">
              Drag &amp; Drop File or{' '}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="text-primary font-normal underline hover:text-primary-dark cursor-pointer"
              >
                Browse
              </button>
            </div>
            <div className="text-[14px] font-normal text-text-primary mt-1.5">
              {selectedFileName ? selectedFileName : 'Upload Bulk File'}
            </div>
            <div className="text-[12px] font-normal text-text-tertiary mt-1">
              .csv or .xlsx Upto 5MB
            </div>
            <button
              type="button"
              onClick={handleUpload}
              className="mt-4 px-5 py-2 rounded-lg bg-primary hover:bg-primary-dark text-white text-[13px] font-normal shadow-xs active:scale-95 transition-all cursor-pointer"
            >
              Upload
            </button>
          </div>

          {/* Refresh & Search Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onShowToast?.('Refreshed bulk upload statuses', 'info')}
              className="inline-flex items-center gap-1.5 text-[13px] font-normal text-primary hover:text-primary-dark cursor-pointer"
            >
              <RefreshCw size={14} />
              <span>Refresh</span>
            </button>

            <div className="relative">
              <Search
                size={14}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search Files or Users"
                className="h-9 w-64 pl-9 pr-3.5 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary placeholder:text-text-tertiary outline-none focus:border-primary"
              />
            </div>
          </div>

          {/* History Table */}
          <div className="border border-border-default/85 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[13px]">
                <thead className="bg-bg-page/80 border-b border-border-default/80 text-[12px] font-normal text-text-secondary">
                  <tr>
                    <th className="px-4 py-3">User Date &amp; Time</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">File</th>
                    <th className="px-4 py-3">Results</th>
                    <th className="px-4 py-3 text-right pr-5">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-default">
                  {visibleRows.map((row) => (
                    <tr key={row.id} className="hover:bg-bg-surface-secondary/60">
                      <td className="px-4 py-3">
                        <div className="font-normal text-text-primary">{row.user}</div>
                        <div className="text-[11px] text-text-secondary mt-0.5">{row.dateTime}</div>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-normal ${
                            row.status === 'Pending'
                              ? 'bg-warning-container text-on-warning-container'
                              : 'bg-success-container text-on-success-container'
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-normal text-text-secondary">{row.file}</td>
                      <td className="px-4 py-3">
                        <div className="inline-flex items-center gap-1.5 text-text-secondary font-normal">
                          {row.hasWarning ? (
                            <AlertTriangle size={14} className="text-warning shrink-0" />
                          ) : (
                            <CheckCircle2 size={14} className="text-success-dark shrink-0" />
                          )}
                          <span>{row.results}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right pr-5">
                        <button
                          type="button"
                          onClick={() => onShowToast?.(`File: ${row.file} (${row.results})`, 'info')}
                          className="w-7 h-7 rounded-lg hover:bg-bg-surface-secondary inline-flex items-center justify-center text-text-secondary cursor-pointer"
                        >
                          <MoreVertical size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── ADD NEW USER MODAL (BASIC INFORMATION + APPLICATIONS) ───────────────── */

const USER_APPLICATIONS = [
  'BAM',
  'TrendVizor',
  'Socionix',
  'ContentX',
  'GeoBiz',
  'Mint360',
  'SalesConnect',
  'Vizorex',
  'Campnex',
] as const;

export function AddNewUserModal({
  accountName,
  onClose,
  onSave,
}: {
  accountName: string;
  onClose: () => void;
  onSave: (user: AccountDetailUser) => void;
}) {
  const [activeTab, setActiveTab] = useState<'basic' | 'applications'>('basic');

  // Basic Information fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [ccEmail, setCcEmail] = useState('');
  const [bccEmail, setBccEmail] = useState('');
  const [designation, setDesignation] = useState('');
  const [employeeId, setEmployeeId] = useState('');
  const [reportingManager, setReportingManager] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('Abc@1234');
  const [country, setCountry] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState('');
  const [userLevel, setUserLevel] = useState('');
  const [productCategory, setProductCategory] = useState('');
  const [productSubCategory, setProductSubCategory] = useState('');
  const [serviceType, setServiceType] = useState('');
  const [channel, setChannel] = useState('');
  const [businessUnit, setBusinessUnit] = useState('');
  const [showManagerFilters, setShowManagerFilters] = useState(false);
  const [stagedManagerLevels, setStagedManagerLevels] = useState<string[]>([]);
  const [appliedManagerLevels, setAppliedManagerLevels] = useState<string[]>([]);
  const [showManagerSuggestions, setShowManagerSuggestions] = useState(false);

  const REPORTING_MANAGER_LEVELS = [
    'Head Office',
    'Zonal',
    'Regional',
    'Franchise',
    'Outlet',
    'ASM',
  ] as const;

  const MANAGERS_DIRECTORY = [
    { name: 'Giriraj Vyas', level: 'Head Office' },
    { name: 'Rajesh Yadav', level: 'Zonal' },
    { name: 'Puja Mishra', level: 'Regional' },
    { name: 'Rohan Mehta', level: 'Franchise' },
    { name: 'Ananya Sharma', level: 'Outlet' },
    { name: 'Vikram Patel', level: 'ASM' },
  ];

  // Applications toggle + role assignment
  const [appAccess, setAppAccess] = useState<Record<string, { enabled: boolean; role: string }>>(
    () => Object.fromEntries(USER_APPLICATIONS.map((app) => [app, { enabled: false, role: '' }]))
  );

  const handleToggleApp = (appName: string) => {
    setAppAccess((prev) => ({
      ...prev,
      [appName]: {
        ...prev[appName],
        enabled: !prev[appName].enabled,
      },
    }));
  };

  const handleRoleChange = (appName: string, role: string) => {
    setAppAccess((prev) => ({
      ...prev,
      [appName]: {
        ...prev[appName],
        role,
      },
    }));
  };

  const handleSave = () => {
    const enabledApps = Object.entries(appAccess)
      .filter(([, cfg]) => (cfg as { enabled: boolean; role: string }).enabled)
      .map(([name, cfg]) =>
        (cfg as { enabled: boolean; role: string }).role
          ? `${name} (${(cfg as { enabled: boolean; role: string }).role})`
          : name
      );

    onSave({
      id: `au-${Date.now()}`,
      name: username.trim() || fullName.trim() || `${accountName.toLowerCase()}.user`,
      email: email.trim() || `user@${accountName.toLowerCase().replace(/\s+/g, '')}.com`,
      applications: enabledApps.length > 0 ? enabledApps.join(', ') : 'None assigned',
      lastActive: '--',
      status: 'Active',
    });
  };

  const inputClass =
    'w-full h-10 px-3.5 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary placeholder:text-text-tertiary outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all';
  const selectClass = (val: string) =>
    `w-full h-10 px-3.5 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all cursor-pointer ${
      val ? 'text-text-primary' : 'text-text-tertiary'
    }`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans">
      <div className="fixed inset-0 bg-black/35 backdrop-blur-[2px]" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Add New User"
        className="relative z-10 w-full max-w-[920px] max-h-[88dvh] bg-bg-surface rounded-xl border border-border-default shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="px-6 py-4 bg-bg-surface-secondary/80 border-b border-border-default flex items-center justify-between shrink-0">
          <h3 className="text-[16px] font-normal text-text-primary">Add New User</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Add New User"
            className="w-8 h-8 rounded-full hover:bg-border-default/70 flex items-center justify-center text-text-secondary cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Folder Tabs */}
        <div className="px-6 pt-4 border-b border-border-default bg-bg-surface flex items-end gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('basic')}
            className={`px-4 py-2.5 text-[13px] font-normal rounded-t-xl border border-b-0 transition-colors cursor-pointer -mb-px ${
              activeTab === 'basic'
                ? 'bg-bg-surface text-primary border-border-default'
                : 'bg-bg-page/70 text-text-secondary border-transparent hover:text-text-primary'
            }`}
          >
            Basic Information
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('applications')}
            className={`px-4 py-2.5 text-[13px] font-normal rounded-t-xl border border-b-0 transition-colors cursor-pointer -mb-px ${
              activeTab === 'applications'
                ? 'bg-bg-surface text-primary border-border-default'
                : 'bg-bg-page/70 text-text-secondary border-transparent hover:text-text-primary'
            }`}
          >
            Applications
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 bg-bg-surface">
          {activeTab === 'basic' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-3.5">
              <div>
                <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter Full Name"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter Email Address"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                  CC Email Address
                </label>
                <input
                  type="email"
                  value={ccEmail}
                  onChange={(e) => setCcEmail(e.target.value)}
                  placeholder="Enter CC Email Address"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                  BCC Email Address
                </label>
                <input
                  type="email"
                  value={bccEmail}
                  onChange={(e) => setBccEmail(e.target.value)}
                  placeholder="Enter BCC Email Address"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                  Designation
                </label>
                <input
                  type="text"
                  value={designation}
                  onChange={(e) => setDesignation(e.target.value)}
                  placeholder="Enter Designation"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                  Employee ID
                </label>
                <input
                  type="text"
                  value={employeeId}
                  onChange={(e) => setEmployeeId(e.target.value)}
                  placeholder="Employee ID"
                  className={inputClass}
                />
              </div>

              <div className="relative">
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-[13px] font-normal text-text-primary">
                    Reporting Manager
                    {appliedManagerLevels.length > 0 && (
                      <span className="ml-2 text-[11px] font-normal text-primary">
                        ({appliedManagerLevels.join(', ')})
                      </span>
                    )}
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setStagedManagerLevels(appliedManagerLevels);
                      setShowManagerFilters((v) => !v);
                      setShowManagerSuggestions(false);
                    }}
                    className="text-[12px] font-normal text-primary underline hover:text-primary-dark cursor-pointer"
                  >
                    Filters
                  </button>
                </div>
                <input
                  type="text"
                  value={reportingManager}
                  onFocus={() => {
                    if (!showManagerFilters) setShowManagerSuggestions(true);
                  }}
                  onChange={(e) => {
                    setReportingManager(e.target.value);
                    setShowManagerSuggestions(true);
                  }}
                  placeholder="Enter Reporting Manager"
                  className={inputClass}
                />

                {showManagerSuggestions && !showManagerFilters && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setShowManagerSuggestions(false)}
                    />
                    <div className="absolute left-0 right-0 top-full mt-1 bg-bg-surface border border-border-default rounded-xl shadow-lg p-1.5 z-20 max-h-48 overflow-y-auto custom-scrollbar">
                      {MANAGERS_DIRECTORY.filter(
                        (m) =>
                          (appliedManagerLevels.length === 0 ||
                            appliedManagerLevels.includes(m.level)) &&
                          m.name.toLowerCase().includes(reportingManager.trim().toLowerCase())
                      ).map((mgr) => (
                        <button
                          key={mgr.name}
                          type="button"
                          onClick={() => {
                            setReportingManager(mgr.name);
                            setShowManagerSuggestions(false);
                          }}
                          className="w-full px-3 py-2 rounded-lg text-left text-[13px] font-normal text-text-secondary hover:bg-primary-container hover:text-primary flex items-center justify-between cursor-pointer"
                        >
                          <span>{mgr.name}</span>
                          <span className="text-[11px] font-normal text-text-tertiary">{mgr.level}</span>
                        </button>
                      ))}
                    </div>
                  </>
                )}

                {showManagerFilters && (
                  <>
                    <div
                      className="fixed inset-0 z-20"
                      onClick={() => setShowManagerFilters(false)}
                    />
                    <div className="absolute right-0 top-full mt-1.5 w-80 bg-bg-surface border border-border-default rounded-xl shadow-lg z-30 overflow-hidden">
                      {/* Header: Filters | Cancel | Apply */}
                      <div className="px-4 py-3 border-b border-border-default/80 flex items-center justify-between gap-3 bg-bg-surface">
                        <span className="text-[14px] font-normal text-text-primary">Filters</span>
                        <div className="flex items-center gap-3.5">
                          <button
                            type="button"
                            onClick={() => {
                              setStagedManagerLevels([]);
                              setShowManagerFilters(false);
                            }}
                            className="text-[13px] font-normal text-text-primary underline hover:text-slate-950 cursor-pointer"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setAppliedManagerLevels(stagedManagerLevels);
                              setShowManagerFilters(false);
                            }}
                            className="px-4 py-1.5 rounded-lg bg-primary hover:bg-primary-dark text-white text-[12px] font-normal cursor-pointer"
                          >
                            Apply
                          </button>
                        </div>
                      </div>

                      {/* Hierarchy Level Checkboxes */}
                      <div className="divide-y divide-border-default">
                        {REPORTING_MANAGER_LEVELS.map((level) => {
                          const checked = stagedManagerLevels.includes(level);
                          return (
                            <label
                              key={level}
                              className="px-4 py-3 flex items-center gap-3 hover:bg-bg-surface-secondary cursor-pointer transition-colors"
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() =>
                                  setStagedManagerLevels((prev) =>
                                    prev.includes(level)
                                      ? prev.filter((item) => item !== level)
                                      : [...prev, level]
                                  )
                                }
                                className="w-4 h-4 rounded border-border-emphasis text-primary focus:ring-primary cursor-pointer"
                              />
                              <span className="text-[13px] font-normal text-text-primary">{level}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}
              </div>
              <div>
                <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                  Username
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter Username"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                  Password
                </label>
                <input
                  type="text"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Abc@1234"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                  Country
                </label>
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className={selectClass(country)}
                >
                  <option value="">Select Country</option>
                  {['India', 'United States', 'United Arab Emirates', 'United Kingdom'].map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                  Contact Number
                </label>
                <div className="flex h-10 rounded-xl border border-border-default overflow-hidden focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15 transition-all">
                  <span className="px-3.5 bg-bg-page border-r border-border-default text-[13px] font-normal text-text-secondary flex items-center shrink-0">
                    +91
                  </span>
                  <input
                    type="tel"
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                    placeholder="Enter Contact Number"
                    className="flex-1 px-3.5 bg-bg-surface text-[13px] font-normal text-text-primary placeholder:text-text-tertiary outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                  Preferred Language
                </label>
                <select
                  value={preferredLanguage}
                  onChange={(e) => setPreferredLanguage(e.target.value)}
                  className={selectClass(preferredLanguage)}
                >
                  <option value="">Select Language</option>
                  {['English', 'Hindi', 'Marathi', 'Bengali', 'Tamil'].map((lang) => (
                    <option key={lang} value={lang}>
                      {lang}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                  User Level
                </label>
                <select
                  value={userLevel}
                  onChange={(e) => setUserLevel(e.target.value)}
                  className={selectClass(userLevel)}
                >
                  <option value="">Select Role....</option>
                  {['Super Admin', 'Admin', 'Regional Manager', 'Dealer Principal', 'Viewer'].map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                  Product Category
                </label>
                <select
                  value={productCategory}
                  onChange={(e) => setProductCategory(e.target.value)}
                  className={selectClass(productCategory)}
                >
                  <option value="">Select Product Category</option>
                  {['Two Wheeler', 'Three Wheeler', 'Electric Vehicle'].map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                  Product Sub Category
                </label>
                <select
                  value={productSubCategory}
                  onChange={(e) => setProductSubCategory(e.target.value)}
                  className={selectClass(productSubCategory)}
                >
                  <option value="">Select Product Sub Category</option>
                  {['Motorcycles', 'Scooters', 'EV Scooters', 'Superbikes'].map((sub) => (
                    <option key={sub} value={sub}>
                      {sub}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                  Service Type
                </label>
                <input
                  type="text"
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  placeholder="Enter Service Type"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                  Channel
                </label>
                <select
                  value={channel}
                  onChange={(e) => setChannel(e.target.value)}
                  className={selectClass(channel)}
                >
                  <option value="">Select Channel</option>
                  {['bajaj mc', 'chetak', 'ktm', 'triumph'].map((ch) => (
                    <option key={ch} value={ch}>
                      {ch}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                  Business Unit
                </label>
                <select
                  value={businessUnit}
                  onChange={(e) => setBusinessUnit(e.target.value)}
                  className={selectClass(businessUnit)}
                >
                  <option value="">Select Business Unit</option>
                  {['Domestic', 'Urban Mobility', 'Probiking', 'International'].map((bu) => (
                    <option key={bu} value={bu}>
                      {bu}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-border-default/80 border-t border-b border-border-default/80">
              {USER_APPLICATIONS.map((app) => {
                const cfg = appAccess[app];
                return (
                  <div
                    key={app}
                    className={`px-4 py-3.5 flex items-center justify-between gap-4 transition-colors ${
                      cfg.enabled ? 'bg-sky-50/80' : 'bg-bg-surface'
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <button
                        type="button"
                        role="switch"
                        aria-checked={cfg.enabled}
                        aria-label={`Enable ${app}`}
                        onClick={() => handleToggleApp(app)}
                        className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center cursor-pointer shrink-0 ${
                          cfg.enabled ? 'bg-primary' : 'bg-border-emphasis'
                        }`}
                      >
                        <span
                          className={`w-5 h-5 rounded-full bg-bg-surface shadow-xs transition-transform ${
                            cfg.enabled ? 'translate-x-5' : 'translate-x-0'
                          }`}
                        />
                      </button>
                      <span className="text-[14px] font-normal text-text-primary">{app}</span>
                    </div>

                    <select
                      value={cfg.role}
                      disabled={!cfg.enabled}
                      onChange={(e) => handleRoleChange(app, e.target.value)}
                      className={`h-9 w-44 px-3 rounded-xl border text-[13px] font-normal outline-none transition-all ${
                        cfg.enabled
                          ? 'border-border-emphasis bg-bg-surface text-text-primary focus:border-primary cursor-pointer'
                          : 'border-border-default bg-bg-page text-text-tertiary cursor-not-allowed'
                      }`}
                    >
                      <option value="">Assign Role....</option>
                      <option value="Admin">Admin</option>
                      <option value="Viewer">Viewer</option>
                    </select>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-border-default bg-bg-surface flex items-center justify-end gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-border-default bg-bg-surface hover:bg-bg-surface-secondary text-[13px] font-normal text-text-secondary transition-colors cursor-pointer"
          >
            Cancel
          </button>
          {activeTab === 'basic' ? (
            <button
              type="button"
              onClick={() => setActiveTab('applications')}
              className="px-5 py-2 rounded-xl bg-primary hover:bg-primary-dark text-white text-[13px] font-normal shadow-xs active:scale-95 transition-all cursor-pointer"
            >
              Next
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSave}
              className="px-5 py-2 rounded-xl bg-primary hover:bg-primary-dark text-white text-[13px] font-normal shadow-xs active:scale-95 transition-all cursor-pointer"
            >
              Save
            </button>
          )}
        </div>
      </div>
    </div>
  );
}


/* ─── ADD AGENCY USER MODAL (BASIC INFORMATION ONLY) ──────────────────────── */

export interface NewAgencyUserPayload {
  name: string;
  email: string;
  accounts: string;
}

export function AddAgencyUserModal({
  onClose,
  onSave,
}: {
  onClose: () => void;
  onSave: (payload: NewAgencyUserPayload) => void;
}) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [designation, setDesignation] = useState('');
  const [employeeId, setEmployeeId] = useState('');
  const [reportingManager, setReportingManager] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('Abc@1234');
  const [country, setCountry] = useState('');
  const [stateName, setStateName] = useState('');
  const [city, setCity] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [userRole, setUserRole] = useState('');
  const [businessUnit, setBusinessUnit] = useState('');

  const inputClass =
    'w-full h-10 px-3.5 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary placeholder:text-text-tertiary outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all';
  const selectClass = (val: string) =>
    `w-full h-10 px-3.5 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all cursor-pointer ${
      val ? 'text-text-primary' : 'text-text-tertiary'
    }`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name: username.trim() || fullName.trim() || 'new.agency.user',
      email: email.trim() || 'user@adglobal360.com',
      accounts: businessUnit ? `bajaj, ${businessUnit.toLowerCase()}` : 'bajaj, nada',
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans">
      <div className="fixed inset-0 bg-black/35 backdrop-blur-[2px]" onClick={onClose} />
      <form
        onSubmit={handleSubmit}
        role="dialog"
        aria-modal="true"
        aria-label="Add New Agency User"
        className="relative z-10 w-full max-w-[920px] max-h-[88dvh] bg-bg-surface rounded-xl border border-border-default shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="px-6 py-4 bg-bg-surface-secondary/80 border-b border-border-default flex items-center justify-between shrink-0">
          <h3 className="text-[16px] font-normal text-text-primary">Add New User</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Add New User"
            className="w-8 h-8 rounded-full hover:bg-border-default/70 flex items-center justify-center text-text-secondary cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Single Active Tab: Basic Information */}
        <div className="px-6 pt-4 border-b border-border-default bg-bg-surface flex items-end shrink-0">
          <span className="px-4 py-2.5 text-[13px] font-normal rounded-t-xl border border-b-0 bg-bg-surface text-primary border-border-default -mb-px">
            Basic Information
          </span>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 bg-bg-surface">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-3.5">
            <div>
              <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter Full Name"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Email Address"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                Designation
              </label>
              <input
                type="text"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                placeholder="Enter Designation"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                Employee ID
              </label>
              <input
                type="text"
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
                placeholder="Employee ID"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                Reporting Manager
              </label>
              <input
                type="text"
                value={reportingManager}
                onChange={(e) => setReportingManager(e.target.value)}
                placeholder="Enter Reporting Manager"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter Username"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                Password
              </label>
              <input
                type="text"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Abc@1234"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                Country
              </label>
              <select
                value={country}
                onChange={(e) => {
                  setCountry(e.target.value);
                  setStateName('');
                  setCity('');
                }}
                className={selectClass(country)}
              >
                <option value="">Select Country</option>
                {['India', 'United States', 'United Arab Emirates', 'United Kingdom'].map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                State
              </label>
              <select
                value={stateName}
                onChange={(e) => {
                  setStateName(e.target.value);
                  setCity('');
                }}
                className={selectClass(stateName)}
              >
                <option value="">Select State</option>
                {['Maharashtra', 'Delhi NCR', 'Karnataka', 'Haryana', 'West Bengal'].map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                City
              </label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className={selectClass(city)}
              >
                <option value="">Select City</option>
                {['Gurugram', 'New Delhi', 'Pune', 'Mumbai', 'Bengaluru', 'Kolkata'].map((ct) => (
                  <option key={ct} value={ct}>
                    {ct}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                Contact Number
              </label>
              <div className="flex h-10 rounded-xl border border-border-default overflow-hidden focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15 transition-all">
                <span className="px-3.5 bg-bg-page border-r border-border-default text-[13px] font-normal text-text-secondary flex items-center shrink-0">
                  +91
                </span>
                <input
                  type="tel"
                  value={contactNumber}
                  onChange={(e) => setContactNumber(e.target.value)}
                  placeholder="Enter Contact Number"
                  className="flex-1 px-3.5 bg-bg-surface text-[13px] font-normal text-text-primary placeholder:text-text-tertiary outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                User Role
              </label>
              <select
                value={userRole}
                onChange={(e) => setUserRole(e.target.value)}
                className={selectClass(userRole)}
              >
                <option value="">Select Role....</option>
                {['Super Admin', 'Agency Admin', 'Account Manager', 'Operations Lead', 'Analyst'].map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[13px] font-normal text-text-primary mb-1.5">
                Business Unit
              </label>
              <select
                value={businessUnit}
                onChange={(e) => setBusinessUnit(e.target.value)}
                className={selectClass(businessUnit)}
              >
                <option value="">Select Business Unit</option>
                {['Domestic', 'Automotive', 'Enterprise', 'Digital', 'Bajaj'].map((bu) => (
                  <option key={bu} value={bu}>
                    {bu}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-border-default bg-bg-surface flex items-center justify-end gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onClose}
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
