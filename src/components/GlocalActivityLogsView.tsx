import React, { useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Filter,
  Search,
  X,
} from 'lucide-react';

interface GlocalActivityLogEntry {
  id: string;
  dateTime: string;
  isoDate: string;
  username: string;
  userRole: string;
  client: string;
  activityModule: 'Dealer' | 'Product' | 'Master' | 'User';
  activityType: 'Modified' | 'Created' | 'Deleted';
  ipAddress: string;
}

const INITIAL_ACTIVITY_LOGS: GlocalActivityLogEntry[] = [
  { id: 'al-1', dateTime: '12/15/2026 04:12 PM', isoDate: '2026-12-15', username: 'jaideepeditor', userRole: 'account_managers', client: 'bajaj', activityModule: 'Dealer', activityType: 'Modified', ipAddress: '::ffff:10.0.5.35' },
  { id: 'al-2', dateTime: '12/15/2026 04:10 PM', isoDate: '2026-12-15', username: 'jaideepeditor', userRole: 'account_managers', client: 'bajaj', activityModule: 'Dealer', activityType: 'Modified', ipAddress: '::ffff:10.0.47.253' },
  { id: 'al-3', dateTime: '12/15/2026 03:58 PM', isoDate: '2026-12-15', username: 'jaideepeditor', userRole: 'account_managers', client: 'bajaj', activityModule: 'Dealer', activityType: 'Modified', ipAddress: '::ffff:10.0.5.35' },
  { id: 'al-4', dateTime: '12/15/2026 03:56 PM', isoDate: '2026-12-15', username: 'jaideepeditor', userRole: 'account_managers', client: 'bajaj', activityModule: 'Dealer', activityType: 'Modified', ipAddress: '::ffff:10.0.5.35' },
  { id: 'al-5', dateTime: '12/15/2026 03:53 PM', isoDate: '2026-12-15', username: 'jaideepeditor', userRole: 'account_managers', client: 'bajaj', activityModule: 'Dealer', activityType: 'Modified', ipAddress: '::ffff:10.0.5.35' },
  { id: 'al-6', dateTime: '12/15/2026 03:47 PM', isoDate: '2026-12-15', username: 'jaideepeditor', userRole: 'account_managers', client: 'bajaj', activityModule: 'Dealer', activityType: 'Modified', ipAddress: '::ffff:10.0.5.35' },
  { id: 'al-7', dateTime: '12/15/2026 03:27 PM', isoDate: '2026-12-15', username: 'jaideepeditor', userRole: 'account_managers', client: 'bajaj', activityModule: 'Dealer', activityType: 'Modified', ipAddress: '::ffff:10.0.47.253' },
  { id: 'al-8', dateTime: '12/15/2026 03:25 PM', isoDate: '2026-12-15', username: 'jaideepeditor', userRole: 'account_managers', client: 'bajaj', activityModule: 'Dealer', activityType: 'Modified', ipAddress: '::ffff:10.0.47.253' },
  { id: 'al-9', dateTime: '12/15/2026 03:25 PM', isoDate: '2026-12-15', username: 'jaideepeditor', userRole: 'account_managers', client: 'bajaj', activityModule: 'Dealer', activityType: 'Modified', ipAddress: '::ffff:10.0.47.253' },
  { id: 'al-10', dateTime: '12/15/2026 03:24 PM', isoDate: '2026-12-15', username: 'jaideepeditor', userRole: 'account_managers', client: 'bajaj', activityModule: 'Dealer', activityType: 'Modified', ipAddress: '::ffff:10.0.5.35' },
  { id: 'al-11', dateTime: '12/15/2026 02:45 PM', isoDate: '2026-12-15', username: 'rajesh.yadav', userRole: 'super_admin', client: 'nada', activityModule: 'Product', activityType: 'Created', ipAddress: '::ffff:10.0.12.18' },
  { id: 'al-12', dateTime: '12/14/2026 06:18 PM', isoDate: '2026-12-14', username: 'giriraj.vyas', userRole: 'account_managers', client: 'bajaj', activityModule: 'Master', activityType: 'Modified', ipAddress: '::ffff:10.0.5.35' },
  { id: 'al-13', dateTime: '12/14/2026 04:02 PM', isoDate: '2026-12-14', username: 'komalpreet.kaur', userRole: 'agency_admin', client: 'chetak', activityModule: 'User', activityType: 'Created', ipAddress: '::ffff:10.0.8.91' },
];

export function GlocalActivityLogsView({
  onShowToast,
}: {
  onShowToast?: (message: string, type?: 'success' | 'info' | 'error') => void;
}) {
  const [search, setSearch] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [moduleFilter, setModuleFilter] = useState<'All' | 'Dealer' | 'Product' | 'Master' | 'User'>('All');
  const [typeFilter, setTypeFilter] = useState<'All' | 'Modified' | 'Created' | 'Deleted'>('All');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const filteredLogs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return INITIAL_ACTIVITY_LOGS.filter((log) => {
      const matchesQuery =
        !q ||
        log.username.toLowerCase().includes(q) ||
        log.userRole.toLowerCase().includes(q) ||
        log.client.toLowerCase().includes(q) ||
        log.activityModule.toLowerCase().includes(q) ||
        log.activityType.toLowerCase().includes(q) ||
        log.ipAddress.toLowerCase().includes(q);
      const matchesDate = !dateFilter || log.isoDate === dateFilter;
      const matchesModule = moduleFilter === 'All' || log.activityModule === moduleFilter;
      const matchesType = typeFilter === 'All' || log.activityType === typeFilter;
      return matchesQuery && matchesDate && matchesModule && matchesType;
    });
  }, [search, dateFilter, moduleFilter, typeFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredLogs.length / pageSize));
  const pagedLogs = filteredLogs.slice((page - 1) * pageSize, page * pageSize);

  const hasActiveFilter = moduleFilter !== 'All' || typeFilter !== 'All';

  return (
    <div className="max-w-[1320px] mx-auto space-y-5">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-[13px] font-normal text-text-tertiary">
        <span>Dashboard</span>
        <span>&gt;</span>
        <span className="font-normal text-text-primary">Activity Logs</span>
      </div>

      {/* Header Row: Title + Search + Date Picker + Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[20px] font-normal text-text-primary tracking-tight">
          Activity Logs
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
              placeholder="Search logs..."
              className="h-10 w-64 pl-9 pr-3.5 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary placeholder:text-text-tertiary outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all"
            />
          </div>

          <div className="relative flex items-center">
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => {
                setDateFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Filter logs by date"
              className="h-10 px-3 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-secondary outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all cursor-pointer"
            />
            {dateFilter && (
              <button
                type="button"
                aria-label="Clear date filter"
                onClick={() => {
                  setDateFilter('');
                  setPage(1);
                }}
                className="ml-1.5 w-8 h-8 rounded-lg hover:bg-bg-surface-secondary text-text-secondary flex items-center justify-center cursor-pointer"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setIsFilterOpen((v) => !v)}
              className={`inline-flex items-center gap-2 h-10 px-4 rounded-xl border text-[13px] font-normal transition-colors cursor-pointer ${
                hasActiveFilter
                  ? 'border-primary bg-primary-container text-primary'
                  : 'border-border-default bg-bg-surface hover:bg-bg-surface-secondary text-text-secondary'
              }`}
            >
              <Filter size={14} className={hasActiveFilter ? 'text-primary' : 'text-text-secondary'} />
              <span>Filter</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-150 ${
                  isFilterOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {isFilterOpen && (
              <>
                <div
                  className="fixed inset-0 z-20"
                  onClick={() => setIsFilterOpen(false)}
                />
                <div className="absolute right-0 top-full mt-2 w-60 bg-bg-surface border border-border-default rounded-xl shadow-xl p-3 z-30 space-y-3">
                  <div>
                    <div className="text-[11px] font-normal uppercase tracking-wider text-text-tertiary mb-1.5">
                      Activity Module
                    </div>
                    <div className="space-y-0.5">
                      {(['All', 'Dealer', 'Product', 'Master', 'User'] as const).map((mod) => (
                        <button
                          key={mod}
                          type="button"
                          onClick={() => {
                            setModuleFilter(mod);
                            setPage(1);
                          }}
                          className={`w-full px-2.5 py-1.5 rounded-lg text-left text-[13px] font-normal flex items-center justify-between cursor-pointer ${
                            moduleFilter === mod
                              ? 'bg-primary-container text-primary'
                              : 'text-text-secondary hover:bg-bg-surface-secondary'
                          }`}
                        >
                          <span>{mod}</span>
                          {moduleFilter === mod && <Check size={13} className="text-primary" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-border-default pt-2.5">
                    <div className="text-[11px] font-normal uppercase tracking-wider text-text-tertiary mb-1.5">
                      Activity Type
                    </div>
                    <div className="space-y-0.5">
                      {(['All', 'Modified', 'Created', 'Deleted'] as const).map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => {
                            setTypeFilter(t);
                            setPage(1);
                          }}
                          className={`w-full px-2.5 py-1.5 rounded-lg text-left text-[13px] font-normal flex items-center justify-between cursor-pointer ${
                            typeFilter === t
                              ? 'bg-primary-container text-primary'
                              : 'text-text-secondary hover:bg-bg-surface-secondary'
                          }`}
                        >
                          <span>{t}</span>
                          {typeFilter === t && <Check size={13} className="text-primary" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  {hasActiveFilter && (
                    <button
                      type="button"
                      onClick={() => {
                        setModuleFilter('All');
                        setTypeFilter('All');
                        setPage(1);
                        setIsFilterOpen(false);
                      }}
                      className="w-full py-1.5 rounded-lg text-[12px] font-normal text-primary hover:bg-primary-container transition-colors cursor-pointer"
                    >
                      Reset Filters
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Activity Logs Table */}
      <div className="bg-bg-surface border border-border-default/85 rounded-xl shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-bg-page/90 border-b border-border-default/80 text-[13px] font-normal text-text-primary">
                <th className="py-3.5 px-4">Date and Time</th>
                <th className="py-3.5 px-4">Username</th>
                <th className="py-3.5 px-4">User Role</th>
                <th className="py-3.5 px-4">Client</th>
                <th className="py-3.5 px-4">Activity Module</th>
                <th className="py-3.5 px-4">Activity Type</th>
                <th className="py-3.5 px-4">IP Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-default text-[13px]">
              {pagedLogs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-14 px-4 text-center text-text-secondary font-normal">
                    No activity logs match your current search or filters.
                  </td>
                </tr>
              ) : (
                pagedLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-bg-surface-secondary/80 transition-colors">
                    <td className="py-3.5 px-4 text-text-primary font-normal whitespace-nowrap">
                      {log.dateTime}
                    </td>
                    <td className="py-3.5 px-4">
                      <button
                        type="button"
                        onClick={() => {
                          setSearch(log.username);
                          setPage(1);
                          onShowToast?.(`Filtered logs by "${log.username}"`, 'info');
                        }}
                        className="font-normal text-primary hover:underline cursor-pointer text-left"
                      >
                        {log.username}
                      </button>
                    </td>
                    <td className="py-3.5 px-4 text-text-primary font-normal">{log.userRole}</td>
                    <td className="py-3.5 px-4 text-text-primary font-normal">{log.client}</td>
                    <td className="py-3.5 px-4 text-text-primary font-normal">
                      {log.activityModule}
                    </td>
                    <td className="py-3.5 px-4 text-text-primary font-normal">
                      {log.activityType}
                    </td>
                    <td className="py-3.5 px-4 text-text-primary font-normal">{log.ipAddress}</td>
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
          aria-label="Previous activity log page"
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
          aria-label="Next activity log page"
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
          aria-label="Activity log rows per page"
          className="h-9 px-3 rounded-lg border border-border-default bg-bg-surface text-[13px] font-normal text-text-secondary outline-none cursor-pointer"
        >
          {[10, 20, 50].map((size) => (
            <option key={size} value={size}>
              {size} / Page
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
