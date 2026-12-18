import React, { useState } from 'react';
import { 
  Search, 
  MessageSquare, 
  CheckCircle2, 
  XCircle, 
  Info, 
  X, 
  Image as ImageIcon,
  Check,
  FileText,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Calendar,
  Filter,
  List,
  LayoutGrid,
  Clock,
  BarChart2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CreativeApprovalItem {
  id: string;
  image: string;
  isPlaceholder: boolean;
  requestName: string;
  requestedBy: string;
  assignedDate: string;
  approvedBy: string;
  approvedDate: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  comments?: string;
  platform: 'facebook' | 'instagram';
  type: 'Image' | 'Video';
}

type StatusVal = 'Pending' | 'Approved' | 'Rejected';

// Custom platform icons matching ApprovalsView/Sidebar
function PlatformIcon({ platform, size = 18 }: { platform: string; size?: number }) {
  switch (platform) {
    case 'instagram':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="shrink-0">
          <defs>
            <linearGradient id="ig-grad-approval" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f09433" />
              <stop offset="25%" stopColor="#e6683c" />
              <stop offset="50%" stopColor="#dc2743" />
              <stop offset="75%" stopColor="#cc2366" />
              <stop offset="100%" stopColor="#bc1888" />
            </linearGradient>
          </defs>
          <rect width="24" height="24" rx="6" fill="url(#ig-grad-approval)" />
          <circle cx="12" cy="12" r="4" stroke="white" strokeWidth="1.8" fill="none" />
          <circle cx="17.2" cy="6.8" r="1.1" fill="white" />
        </svg>
      );
    case 'facebook':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="shrink-0">
          <rect width="24" height="24" rx="6" fill="#1877F2" />
          <path d="M13.5 8.5H15V6h-1.5C12.1 6 11 7.1 11 8.5V10H9.5v2.5H11V18h2.5v-5.5H15l.5-2.5h-2V8.5z" fill="white" />
        </svg>
      );
    default:
      return null;
  }
}

function StatusBadge({ status, comments }: { status: StatusVal; comments?: string }) {
  const config: Record<StatusVal, { bg: string; text: string; dot: string; label: string }> = {
    Approved: { bg: 'bg-success-container/85 border-success-dark/15', text: 'text-on-success-container', dot: 'bg-success', label: 'Approved' },
    Pending:   { bg: 'bg-warning-container/85 border-warning/15', text: 'text-on-warning-container', dot: 'bg-warning', label: 'Pending' },
    Rejected:  { bg: 'bg-error-container border-error/15', text: 'text-on-error-container', dot: 'bg-error', label: 'Rejected' },
  };
  const c = config[status];
  return (
    <div className="flex items-center gap-1.5 select-none">
      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-normal border ${c.bg} ${c.text} leading-none whitespace-nowrap`}>
        <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
        {c.label}
      </span>
      {status !== 'Pending' && comments && (
        <div className="relative group cursor-pointer text-text-tertiary hover:text-text-secondary transition-colors">
          <Info size={13.5} />
          
          {/* Comments Tooltip */}
          <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 bg-slate-900 text-white rounded-lg p-2.5 shadow-xl w-48 text-[11px] font-normal leading-relaxed hidden group-hover:block z-10 pointer-events-none text-center border border-white/5">
            {comments}
          </div>
        </div>
      )}
    </div>
  );
}

export function CreativeApprovalView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('');
  const [selectedPostType, setSelectedPostType] = useState<string>('');
  const [selectedStatus, setSelectedStatus] = useState<string>('');
  const [dateRange, setDateRange] = useState<string>('All Time');
  const [viewMode, setViewMode] = useState<'table' | 'card'>('table');
  const [activeDropdown, setActiveDropdown] = useState<'platform' | 'type' | 'status' | 'date' | 'page' | null>(null);

  // Pagination states
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);

  const [selectedItem, setSelectedItem] = useState<CreativeApprovalItem | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [isRejectMode, setIsRejectMode] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const [commentsList, setCommentsList] = useState<Record<string, string[]>>({});
  const [messageText, setMessageText] = useState('');

  const handleSendMessage = () => {
    if (!messageText.trim() || !selectedItem) return;
    setCommentsList(prev => ({
      ...prev,
      [selectedItem.id]: [...(prev[selectedItem.id] || []), messageText.trim()]
    }));
    setMessageText('');
  };

  const formatDisplayDate = (dateStr: string): string => {
    if (!dateStr || dateStr === '-') return '';
    const parts = dateStr.split(' ');
    if (parts.length < 4) return dateStr;
    const day = parts[0];
    const month = parts[1];
    const time = parts[3];
    const ampm = parts[4] ? parts[4].toLowerCase() : '';
    return `${month} ${day}, ${time} ${ampm}`;
  };

  const [approvals, setApprovals] = useState<CreativeApprovalItem[]>([
    {
      id: 'app-1',
      image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=300',
      isPlaceholder: false,
      requestName: '28may4 req',
      requestedBy: 'Ravindar Chilwal',
      assignedDate: '28 May 2026 2:35 PM',
      approvedBy: '-',
      approvedDate: '-',
      status: 'Pending',
      platform: 'facebook',
      type: 'Image'
    },
    {
      id: 'app-2',
      image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=300',
      isPlaceholder: false,
      requestName: '28may4 req',
      requestedBy: 'Ravindar Chilwal',
      assignedDate: '28 May 2026 2:33 PM',
      approvedBy: 'EmmaWilson',
      approvedDate: '11 Jun 2026',
      status: 'Rejected',
      comments: 'The image resolution is too low for printing.',
      platform: 'facebook',
      type: 'Image'
    },
    {
      id: 'app-3',
      image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=300',
      isPlaceholder: false,
      requestName: '28may3',
      requestedBy: 'SophiaTurner',
      assignedDate: '28 May 2026 2:16 PM',
      approvedBy: 'Olivia Parker',
      approvedDate: '28 May 2026',
      status: 'Approved',
      comments: 'Approved for social distribution.',
      platform: 'instagram',
      type: 'Video'
    },
    {
      id: 'app-4',
      image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=300',
      isPlaceholder: false,
      requestName: '28may1',
      requestedBy: 'SophiaTurner',
      assignedDate: '28 May 2026 11:54 AM',
      approvedBy: '-',
      approvedDate: '-',
      status: 'Pending',
      platform: 'instagram',
      type: 'Image'
    },
    {
      id: 'app-5',
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=300',
      isPlaceholder: false,
      requestName: 'Sophia',
      requestedBy: 'SophiaTurner',
      assignedDate: '28 May 2026 11:00 AM',
      approvedBy: '-',
      approvedDate: '-',
      status: 'Pending',
      platform: 'facebook',
      type: 'Image'
    },
    {
      id: 'app-6',
      image: '',
      isPlaceholder: true,
      requestName: 'Olivia',
      requestedBy: 'SophiaTurner',
      assignedDate: '28 May 2026 10:58 AM',
      approvedBy: 'Olivia Parker',
      approvedDate: '28 May 2026',
      status: 'Rejected',
      comments: 'Incorrect aspect ratio. Need 1:1 square image.',
      platform: 'instagram',
      type: 'Image'
    },
    {
      id: 'app-7',
      image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=300',
      isPlaceholder: false,
      requestName: 'Test creative req 27 may one',
      requestedBy: 'SophiaTurner',
      assignedDate: '27 May 2026 5:49 PM',
      approvedBy: 'EmmaWilson',
      approvedDate: '11 Jun 2026',
      status: 'Approved',
      comments: 'Excellent quality.',
      platform: 'facebook',
      type: 'Video'
    },
    {
      id: 'app-8',
      image: '',
      isPlaceholder: true,
      requestName: 'Nissan trio',
      requestedBy: 'SophiaTurner',
      assignedDate: '27 May 2026 5:25 PM',
      approvedBy: 'EmmaWilson',
      approvedDate: '11 Jun 2026',
      status: 'Pending',
      platform: 'instagram',
      type: 'Video'
    }
  ]);

  // Handle Approve Action
  const handleApprove = (id: string, commentText?: string) => {
    const todayStr = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    setApprovals(prev => prev.map(item => {
      if (item.id === id) {
        return {
          ...item,
          status: 'Approved',
          approvedBy: 'Komalpreet',
          approvedDate: todayStr,
          comments: commentText || 'Approved by administrator.'
        };
      }
      return item;
    }));
    showToastNotification('Creative approved successfully!', 'success');
    setSelectedItem(null);
  };

  // Handle Reject Action
  const handleReject = (id: string, reason: string) => {
    if (!reason.trim()) return;
    const todayStr = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    setApprovals(prev => prev.map(item => {
      if (item.id === id) {
        return {
          ...item,
          status: 'Rejected',
          approvedBy: 'Komalpreet',
          approvedDate: todayStr,
          comments: reason
        };
      }
      return item;
    }));
    showToastNotification('Creative rejected.', 'error');
    setIsRejectMode(false);
    setRejectionReason('');
    setSelectedItem(null);
  };

  const showToastNotification = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Parse approval assignedDate string for date range filtering
  const parseApprovalDate = (dateStr: string): Date | null => {
    if (!dateStr || dateStr === '-') return null;
    const parts = dateStr.split(' ');
    if (parts.length < 3) return null;
    const day = parseInt(parts[0], 10);
    const monthStr = parts[1].toLowerCase();
    const year = parseInt(parts[2], 10);
    const months: Record<string, number> = {
      jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11
    };
    const month = months[monthStr.slice(0, 3)] ?? 0;
    return new Date(year, month, day);
  };

  // Date range filter helper
  const filterByDateRange = (assignedDate: string): boolean => {
    if (dateRange === 'All Time') return true;
    const itemDate = parseApprovalDate(assignedDate);
    if (!itemDate) return false;
    
    // Treat June 18, 2026 as current system date
    const now = new Date(2026, 5, 18);
    const diffTime = now.getTime() - itemDate.getTime();
    const diffDays = diffTime / (1000 * 3600 * 24);

    if (dateRange === 'Today') {
      return diffDays <= 1;
    } else if (dateRange === 'Last 7 Days') {
      return diffDays <= 7;
    } else if (dateRange === 'Last 30 Days') {
      return diffDays <= 30;
    }
    return true;
  };

  // Text search, Dropdown filter and Date filter logic
  const filteredApprovals = approvals.filter(item => {
    const matchesSearch = 
      item.requestName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.requestedBy.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.approvedBy.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesPlatform = !selectedPlatform || item.platform === selectedPlatform;
    const matchesType = !selectedPostType || item.type === selectedPostType;
    const matchesStatus = !selectedStatus || item.status === selectedStatus;
    const matchesDate = filterByDateRange(item.assignedDate);

    return matchesSearch && matchesPlatform && matchesType && matchesStatus && matchesDate;
  });

  // Pagination page slicing
  const visibleApprovals = filteredApprovals.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const totalPages = Math.ceil(filteredApprovals.length / pageSize);

  // Dynamic Metrics counts
  const totalApproved = approvals.filter(a => a.status === 'Approved').length;
  const totalPending = approvals.filter(a => a.status === 'Pending').length;
  const totalRejected = approvals.filter(a => a.status === 'Rejected').length;
  const totalCount = approvals.length;

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-bg-page h-full overflow-hidden font-sans relative p-8 text-left">
      
      {/* Click Away Blocker for Dropdowns */}
      {activeDropdown && (
        <div className="fixed inset-0 z-30 bg-transparent" onClick={() => setActiveDropdown(null)} />
      )}

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className={`fixed top-6 left-1/2 -translate-x-1/2 z-55 px-5 py-3 rounded-xl shadow-xl flex items-center gap-2.5 text-[14px] font-normal text-white border ${
              toast.type === 'success' 
                ? 'bg-success border-success-dark/10' 
                : 'bg-error border-error-container/10'
            }`}
          >
            <CheckCircle2 size={16} />
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── 1. Stats Metric Cards Grid ───────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6 select-none shrink-0">
        
        {/* Approved Card */}
        <div className="bg-bg-surface border border-border-default rounded-[20px] p-4.5 flex items-center justify-between shadow-sm relative overflow-hidden">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-container text-primary flex items-center justify-center shadow-inner shrink-0">
              <BarChart2 size={18} />
            </div>
            <div>
              <span className="text-[10px] font-normal text-text-tertiary uppercase tracking-wider block">APPROVED</span>
              <span className="text-[20px] font-normal text-text-primary mt-0.5 block">{totalApproved}</span>
            </div>
          </div>
          <div className="w-6 h-6 rounded-full bg-success-container/70 flex items-center justify-center text-success border border-success/15 shadow-sm">
            <Check size={12} strokeWidth={3} />
          </div>
        </div>

        {/* Pending Card */}
        <div className="bg-bg-surface border border-border-default rounded-[20px] p-4.5 flex items-center justify-between shadow-sm relative overflow-hidden">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-container text-primary flex items-center justify-center shadow-inner shrink-0">
              <BarChart2 size={18} />
            </div>
            <div>
              <span className="text-[10px] font-normal text-text-tertiary uppercase tracking-wider block">PENDING APPROVAL</span>
              <span className="text-[20px] font-normal text-text-primary mt-0.5 block">{totalPending}</span>
            </div>
          </div>
          <div className="w-6 h-6 rounded-full bg-warning-container/70 flex items-center justify-center text-warning border border-warning/15 shadow-sm">
            <Clock size={12} strokeWidth={3} />
          </div>
        </div>

        {/* Rejected Card */}
        <div className="bg-bg-surface border border-border-default rounded-[20px] p-4.5 flex items-center justify-between shadow-sm relative overflow-hidden">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-container text-primary flex items-center justify-center shadow-inner shrink-0">
              <BarChart2 size={18} />
            </div>
            <div>
              <span className="text-[10px] font-normal text-text-tertiary uppercase tracking-wider block">REJECTED REQUESTS</span>
              <span className="text-[20px] font-normal text-text-primary mt-0.5 block">{totalRejected}</span>
            </div>
          </div>
          <div className="w-6 h-6 rounded-full bg-error-container/70 flex items-center justify-center text-error border border-error/15 shadow-sm">
            <X size={12} strokeWidth={3} />
          </div>
        </div>

        {/* Total Card */}
        <div className="bg-bg-surface border border-border-default rounded-[20px] p-4.5 flex items-center justify-between shadow-sm relative overflow-hidden">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-container text-primary flex items-center justify-center shadow-inner shrink-0">
              <BarChart2 size={18} />
            </div>
            <div>
              <span className="text-[10px] font-normal text-text-tertiary uppercase tracking-wider block">TOTAL REQUESTS</span>
              <span className="text-[20px] font-normal text-text-primary mt-0.5 block">{totalCount}</span>
            </div>
          </div>
          <div className="w-6 h-6 rounded-full bg-primary-container/70 flex items-center justify-center text-primary border border-primary/15 shadow-sm">
            <FileText size={12} strokeWidth={2.5} />
          </div>
        </div>
      </div>

      {/* ─── 2. Filter Toolbar Row ───────────────────────────────────────────── */}
      <div className="flex items-center justify-between mb-6 shrink-0 gap-4 select-none">
        
        {/* Search & Dropdown Filters Group */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Search bar */}
          <div className="relative shadow-sm">
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
              placeholder="Search approvals..."
              className="w-[240px] h-10 pl-11 pr-4 bg-bg-surface border border-border-default rounded-xl text-[13px] font-normal text-text-primary focus:border-primary focus:outline-none transition-all placeholder:text-text-tertiary"
            />
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-tertiary" />
          </div>

          {/* Platform Dropdown */}
          <div className="relative">
            <button 
              type="button" 
              onClick={() => setActiveDropdown(activeDropdown === 'platform' ? null : 'platform')}
              className={`flex h-10 items-center gap-1.5 border border-border-default bg-bg-surface px-4 rounded-xl text-[13px] font-normal text-text-secondary hover:bg-bg-surface-secondary shadow-sm cursor-pointer transition-colors ${activeDropdown === 'platform' ? 'border-primary text-primary' : ''}`}
            >
              <span>Platform: {selectedPlatform ? selectedPlatform.charAt(0).toUpperCase() + selectedPlatform.slice(1) : 'All'}</span>
              <ChevronDown size={14} className="text-text-tertiary transition-transform duration-200" style={{ transform: activeDropdown === 'platform' ? 'rotate(180deg)' : '' }} />
            </button>
            {activeDropdown === 'platform' && (
              <div className="absolute top-full left-0 mt-1.5 w-40 bg-bg-surface border border-border-default shadow-lg rounded-xl py-1 z-40 flex flex-col">
                {['All', 'Facebook', 'Instagram'].map(p => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => { setSelectedPlatform(p === 'All' ? '' : p.toLowerCase()); setCurrentPage(1); setActiveDropdown(null); }}
                    className={`px-3.5 py-2.5 text-left text-[13px] font-normal hover:bg-bg-surface-secondary transition-colors cursor-pointer ${
                      (p === 'All' && !selectedPlatform) || (selectedPlatform === p.toLowerCase())
                        ? 'text-primary bg-primary-container/20 font-normal' 
                        : 'text-text-secondary'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Post Type Dropdown */}
          <div className="relative">
            <button 
              type="button" 
              onClick={() => setActiveDropdown(activeDropdown === 'type' ? null : 'type')}
              className={`flex h-10 items-center gap-1.5 border border-border-default bg-bg-surface px-4 rounded-xl text-[13px] font-normal text-text-secondary hover:bg-bg-surface-secondary shadow-sm cursor-pointer transition-colors ${activeDropdown === 'type' ? 'border-primary text-primary' : ''}`}
            >
              <span>Post Type: {selectedPostType || 'All'}</span>
              <ChevronDown size={14} className="text-text-tertiary transition-transform duration-200" style={{ transform: activeDropdown === 'type' ? 'rotate(180deg)' : '' }} />
            </button>
            {activeDropdown === 'type' && (
              <div className="absolute top-full left-0 mt-1.5 w-40 bg-bg-surface border border-border-default shadow-lg rounded-xl py-1 z-40 flex flex-col">
                {['All', 'Image', 'Video'].map(t => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => { setSelectedPostType(t === 'All' ? '' : t); setCurrentPage(1); setActiveDropdown(null); }}
                    className={`px-3.5 py-2.5 text-left text-[13px] font-normal hover:bg-bg-surface-secondary transition-colors cursor-pointer ${
                      (t === 'All' && !selectedPostType) || (selectedPostType === t)
                        ? 'text-primary bg-primary-container/20 font-normal' 
                        : 'text-text-secondary'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Status Dropdown */}
          <div className="relative">
            <button 
              type="button" 
              onClick={() => setActiveDropdown(activeDropdown === 'status' ? null : 'status')}
              className={`flex h-10 items-center gap-1.5 border border-border-default bg-bg-surface px-4 rounded-xl text-[13px] font-normal text-text-secondary hover:bg-bg-surface-secondary shadow-sm cursor-pointer transition-colors ${activeDropdown === 'status' ? 'border-primary text-primary' : ''}`}
            >
              <span>Status: {selectedStatus || 'All'}</span>
              <ChevronDown size={14} className="text-text-tertiary transition-transform duration-200" style={{ transform: activeDropdown === 'status' ? 'rotate(180deg)' : '' }} />
            </button>
            {activeDropdown === 'status' && (
              <div className="absolute top-full left-0 mt-1.5 w-40 bg-bg-surface border border-border-default shadow-lg rounded-xl py-1 z-40 flex flex-col">
                {['All', 'Pending', 'Approved', 'Rejected'].map(s => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => { setSelectedStatus(s === 'All' ? '' : s); setCurrentPage(1); setActiveDropdown(null); }}
                    className={`px-3.5 py-2.5 text-left text-[13px] font-normal hover:bg-bg-surface-secondary transition-colors cursor-pointer ${
                      (s === 'All' && !selectedStatus) || (selectedStatus === s)
                        ? 'text-primary bg-primary-container/20 font-normal' 
                        : 'text-text-secondary'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* View Mode Toggle & Date Filters Group */}
        <div className="flex items-center gap-3">
          
          {/* Layout Mode Switcher */}
          <div className="flex items-center bg-bg-surface-secondary border border-border-default rounded-xl p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setViewMode('table')}
              title="Table View"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-normal transition-all cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-bg-surface text-primary shadow-sm border border-border-default/50'
                  : 'text-text-tertiary hover:text-text-secondary'
              }`}
            >
              <List size={13} />
              <span>Table</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('card')}
              title="Card View"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-normal transition-all cursor-pointer ${
                viewMode === 'card'
                  ? 'bg-bg-surface text-primary shadow-sm border border-border-default/50'
                  : 'text-text-tertiary hover:text-text-secondary'
              }`}
            >
              <LayoutGrid size={13} />
              <span>Card</span>
            </button>
          </div>

          {/* Date Picker Filter */}
          <div className="relative">
            <button 
              type="button" 
              onClick={() => setActiveDropdown(activeDropdown === 'date' ? null : 'date')}
              className={`flex h-10 items-center gap-1.5 border border-border-default bg-bg-surface px-4 rounded-xl text-[13px] font-normal text-text-secondary hover:bg-bg-surface-secondary shadow-sm cursor-pointer transition-colors ${activeDropdown === 'date' ? 'border-primary text-primary' : ''}`}
            >
              <Calendar size={14} className="text-text-tertiary" />
              <span>{dateRange}</span>
              <ChevronDown size={14} className="text-text-tertiary transition-transform duration-200" style={{ transform: activeDropdown === 'date' ? 'rotate(180deg)' : '' }} />
            </button>
            {activeDropdown === 'date' && (
              <div className="absolute top-full right-0 mt-1.5 w-44 bg-bg-surface border border-border-default shadow-lg rounded-xl py-1 z-40 flex flex-col">
                {['All Time', 'Today', 'Last 7 Days', 'Last 30 Days'].map(d => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => { setDateRange(d); setCurrentPage(1); setActiveDropdown(null); }}
                    className={`px-3.5 py-2.5 text-left text-[13px] font-normal hover:bg-bg-surface-secondary transition-colors cursor-pointer ${
                      dateRange === d
                        ? 'text-primary bg-primary-container/20 font-normal' 
                        : 'text-text-secondary'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Detail Refine Toggle Button */}
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center border border-border-default bg-bg-surface rounded-xl text-text-secondary hover:bg-bg-surface-secondary shadow-sm transition-all active:scale-95"
            title="Refine filters"
          >
            <Filter size={15} />
          </button>
        </div>

      </div>

      {/* ─── 3. Main Approvals List Section (Table or Card View) ────────────────── */}
      <div className="flex-1 min-h-[350px] flex flex-col overflow-hidden">
        
        {viewMode === 'table' ? (
          /* TABLE VIEW MODE */
          <div className="flex-1 bg-bg-surface border border-border-default rounded-[20px] shadow-sm overflow-hidden flex flex-col">
            <div className="overflow-auto flex-1">
              <table className="w-full text-left border-collapse min-w-[1000px]">
                <thead>
                  <tr className="bg-bg-surface-secondary border-b border-border-default select-none text-[11px] font-normal text-text-tertiary uppercase tracking-widest">
                    <th className="px-4 py-3 w-16 text-center bg-bg-surface-secondary font-normal">S.No</th>
                    <th className="px-4 py-3 w-[220px] bg-bg-surface-secondary font-normal">Date & Time</th>
                    <th className="px-4 py-3 w-18 bg-bg-surface-secondary font-normal">Preview</th>
                    <th className="px-4 py-3 bg-bg-surface-secondary font-normal">Type</th>
                    <th className="px-4 py-3 bg-bg-surface-secondary font-normal">Platform</th>
                    <th className="px-4 py-3 bg-bg-surface-secondary font-normal">Request Name</th>
                    <th className="px-4 py-3 bg-bg-surface-secondary font-normal">Requested By</th>
                    <th className="px-4 py-3 bg-bg-surface-secondary font-normal">Status</th>
                    <th className="px-4 py-3 bg-bg-surface-secondary font-normal text-center w-16">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleApprovals.length > 0 ? (
                    visibleApprovals.map((item, idx) => (
                      <tr 
                        key={item.id} 
                        className="group border-b border-border-default bg-bg-surface transition-colors hover:bg-bg-surface-secondary"
                      >
                        {/* S.No */}
                        <td className="px-4 py-3 text-center font-normal text-text-tertiary text-[13px] align-middle select-none">
                          {idx + 1 + (currentPage - 1) * pageSize}
                        </td>

                        {/* Date & Time */}
                        <td className="px-4 py-3 align-middle">
                          <div className="flex flex-col gap-0.5 text-text-secondary text-[12px] font-normal">
                            <div>Requested: {item.assignedDate}</div>
                            {item.status !== 'Pending' && (
                              <div className="text-text-tertiary text-[11px] font-normal">
                                Resolved: {item.approvedDate}
                              </div>
                            )}
                          </div>
                        </td>

                        {/* Image Column */}
                        <td className="px-4 py-3 align-middle w-18">
                          {item.isPlaceholder ? (
                            <div className="w-10 h-10 rounded-lg bg-primary-container/20 border border-border-default flex items-center justify-center text-primary shadow-sm shrink-0">
                              <ImageIcon size={16} />
                            </div>
                          ) : (
                            <div className="w-10 h-10 rounded-lg overflow-hidden border border-border-default shadow-sm bg-bg-surface-secondary shrink-0 select-none">
                              <img 
                                src={item.image} 
                                alt="Approval Request" 
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" 
                              />
                            </div>
                          )}
                        </td>

                        {/* Post Type */}
                        <td className="px-4 py-3 text-[13px] font-normal text-text-secondary align-middle select-none">{item.type}</td>

                        {/* Platform */}
                        <td className="px-4 py-3 text-[13px] font-normal text-text-secondary align-middle">
                          <div className="flex items-center gap-2 select-none">
                            <PlatformIcon platform={item.platform} size={16} />
                            <span className="capitalize">{item.platform}</span>
                          </div>
                        </td>

                        {/* Request Name */}
                        <td className="px-4 py-3 text-[13px] font-normal text-text-primary align-middle truncate max-w-[180px]">{item.requestName}</td>

                        {/* Requested By */}
                        <td className="px-4 py-3 text-[13px] font-normal text-text-secondary align-middle whitespace-nowrap">{item.requestedBy}</td>

                        {/* Status badge */}
                        <td className="px-4 py-3 align-middle">
                          <StatusBadge status={item.status} comments={item.comments} />
                        </td>

                        {/* Action Column */}
                        <td className="px-4 py-3 text-center align-middle">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedItem(item);
                              setIsRejectMode(false);
                              setRejectionReason('');
                            }}
                            className="w-8 h-8 rounded-lg border border-border-default bg-bg-surface hover:bg-bg-surface-secondary text-text-tertiary hover:text-text-primary flex items-center justify-center shadow-sm cursor-pointer transition-colors mx-auto"
                            title="Review Request Details"
                          >
                            <MessageSquare size={14} className="text-primary" />
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={9} className="px-4 py-24 text-center text-text-tertiary text-[13px] font-normal">
                        No approval requests match your filter options.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer */}
            <div className="h-16 px-6 border-t border-border-default flex items-center justify-between select-none shrink-0 bg-bg-surface text-[13px] font-normal text-text-secondary">
              
              {/* Counter */}
              <span className="text-[11px] font-normal text-text-tertiary uppercase tracking-wider">
                Showing {filteredApprovals.length > 0 ? (currentPage - 1) * pageSize + 1 : 0} – {Math.min(currentPage * pageSize, filteredApprovals.length)} of {filteredApprovals.length} approvals
              </span>

              {/* Controls */}
              <div className="flex items-center gap-4 relative">
                
                {/* Prev page button */}
                <button 
                  type="button" 
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="w-8 h-8 flex items-center justify-center border border-border-default rounded-lg text-text-tertiary hover:bg-bg-surface-secondary disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition-colors bg-bg-surface shadow-sm bg-bg-surface"
                  title="Previous Page"
                >
                  <ChevronLeft size={16} />
                </button>

                {/* Page index box */}
                <span className="w-8 h-8 flex items-center justify-center border border-primary rounded-lg text-primary text-[13px] font-normal bg-primary/5 shadow-sm">
                  {currentPage}
                </span>

                {/* Next page button */}
                <button 
                  type="button" 
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages || totalPages === 0}
                  className="w-8 h-8 flex items-center justify-center border border-border-default rounded-lg text-text-tertiary hover:bg-bg-surface-secondary disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition-colors bg-bg-surface shadow-sm bg-bg-surface"
                  title="Next Page"
                >
                  <ChevronRight size={16} />
                </button>

                {/* Items per page size selector */}
                <div className="relative">
                  <button 
                    type="button"
                    onClick={() => setActiveDropdown(activeDropdown === 'page' ? null : 'page')}
                    className="flex items-center gap-1.5 px-3 py-1.5 border border-border-default rounded-lg text-[12px] font-normal text-text-secondary bg-bg-surface hover:bg-bg-surface-secondary cursor-pointer transition-colors shadow-sm"
                  >
                    <span>{pageSize} / page</span>
                    <ChevronDown size={14} className="text-text-tertiary" />
                  </button>

                  {activeDropdown === 'page' && (
                    <div className="absolute bottom-full right-0 mb-1.5 w-28 bg-bg-surface border border-border-default shadow-lg rounded-xl py-1 z-40 flex flex-col">
                      {[10, 25, 50].map(size => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => { setPageSize(size); setCurrentPage(1); setActiveDropdown(null); }}
                          className={`px-3 py-1.5 text-left text-[12px] font-normal hover:bg-bg-surface-secondary transition-colors cursor-pointer ${pageSize === size ? 'text-primary bg-primary-container/20 font-normal' : 'text-text-secondary'}`}
                        >
                          {size} / page
                        </button>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            </div>
          </div>
        ) : (
          /* CARD GRID VIEW MODE */
          <div className="flex-1 overflow-y-auto flex flex-col justify-between">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 items-stretch select-none">
              {visibleApprovals.length > 0 ? (
                visibleApprovals.map((item) => (
                  <div 
                    key={item.id}
                    className="group bg-bg-surface border border-border-default rounded-xl overflow-hidden shadow-sm hover:-translate-y-1 hover:shadow-md transition-all h-full flex flex-col"
                  >
                    {/* Visual Area */}
                    <div className="relative aspect-video bg-bg-surface-secondary overflow-hidden flex items-center justify-center border-b border-border-default">
                      {item.isPlaceholder ? (
                        <div className="w-full h-full flex flex-col items-center justify-center text-text-tertiary gap-1 bg-primary-container/10">
                          <ImageIcon size={32} />
                          <span className="text-[11px] font-normal">No Image Attached</span>
                        </div>
                      ) : (
                        <img 
                          src={item.image} 
                          alt={item.requestName} 
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200" 
                        />
                      )}
                      {/* Status Badge in Card */}
                      <div className="absolute top-3 right-3">
                        <StatusBadge status={item.status} comments={item.comments} />
                      </div>
                      {/* Platform Indicator */}
                      <div className="absolute bottom-3 left-3 bg-bg-surface/95 backdrop-blur-[2px] p-1.5 rounded-lg border border-border-default/45 shadow-sm">
                        <PlatformIcon platform={item.platform} size={15} />
                      </div>
                    </div>

                    {/* Details Area */}
                    <div className="p-4 flex flex-col gap-2 flex-1 min-w-0">
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="text-[14px] font-normal text-text-primary truncate">{item.requestName}</h3>
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-normal bg-bg-surface-secondary text-text-secondary border border-border-default/60">
                          {item.type}
                        </span>
                      </div>
                      
                      <div className="flex flex-col gap-0.5 text-[12px] text-text-secondary">
                        <div>
                          <span className="text-text-tertiary font-normal">Requested By:</span> {item.requestedBy}
                        </div>
                        <div>
                          <span className="text-text-tertiary font-normal">Assigned On:</span> {item.assignedDate}
                        </div>
                        {item.status !== 'Pending' && (
                          <div className="truncate">
                            <span className="text-text-tertiary font-normal">Resolved By:</span> {item.approvedBy} ({item.approvedDate})
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Footer Action Area */}
                    <div className="border-t border-border-default px-4 py-3 bg-bg-surface-secondary/20 flex justify-between items-center shrink-0">
                      <span className="text-[11px] text-text-tertiary font-normal truncate max-w-[150px]">
                        {item.status !== 'Pending' && item.comments ? `"${item.comments}"` : 'No reviews yet'}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedItem(item);
                          setIsRejectMode(false);
                          setRejectionReason('');
                        }}
                        className="h-8 px-3 rounded-lg border border-border-default bg-bg-surface hover:bg-bg-surface-secondary text-[11px] font-normal text-primary flex items-center gap-1.5 shadow-sm transition-all cursor-pointer select-none active:scale-[0.97]"
                      >
                        <MessageSquare size={12} />
                        <span>Review</span>
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full py-24 text-center text-text-tertiary text-[13px] font-normal">
                  No approval requests match your filter options.
                </div>
              )}
            </div>

            {/* Pagination Footer (under Card list) */}
            <div className="h-16 mt-6 px-6 border border-border-default rounded-[20px] flex items-center justify-between select-none bg-bg-surface text-[13px] font-normal text-text-secondary shrink-0">
              <span className="text-[11px] font-normal text-text-tertiary uppercase tracking-wider">
                Showing {filteredApprovals.length > 0 ? (currentPage - 1) * pageSize + 1 : 0} – {Math.min(currentPage * pageSize, filteredApprovals.length)} of {filteredApprovals.length} approvals
              </span>

              <div className="flex items-center gap-4 relative">
                <button 
                  type="button" 
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="w-8 h-8 flex items-center justify-center border border-border-default rounded-lg text-text-tertiary hover:bg-bg-surface-secondary disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer bg-bg-surface shadow-sm bg-bg-surface"
                >
                  <ChevronLeft size={16} />
                </button>
                <span className="w-8 h-8 flex items-center justify-center border border-primary rounded-lg text-primary text-[13px] font-normal bg-primary/5 shadow-sm animate-scaleIn">
                  {currentPage}
                </span>
                <button 
                  type="button" 
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages || totalPages === 0}
                  className="w-8 h-8 flex items-center justify-center border border-border-default rounded-lg text-text-tertiary hover:bg-bg-surface-secondary disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer bg-bg-surface shadow-sm bg-bg-surface"
                >
                  <ChevronRight size={16} />
                </button>

                <div className="relative">
                  <button 
                    type="button"
                    onClick={() => setActiveDropdown(activeDropdown === 'page' ? null : 'page')}
                    className="flex items-center gap-1.5 px-3 py-1.5 border border-border-default rounded-lg text-[12px] font-normal text-text-secondary bg-bg-surface hover:bg-bg-surface-secondary cursor-pointer shadow-sm"
                  >
                    <span>{pageSize} / page</span>
                    <ChevronDown size={14} className="text-text-tertiary" />
                  </button>

                  {activeDropdown === 'page' && (
                    <div className="absolute bottom-full right-0 mb-1.5 w-28 bg-bg-surface border border-border-default shadow-lg rounded-xl py-1 z-45 flex flex-col">
                      {[10, 25, 50].map(size => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => { setPageSize(size); setCurrentPage(1); setActiveDropdown(null); }}
                          className={`px-3 py-1.5 text-left text-[12px] font-normal hover:bg-bg-surface-secondary transition-colors cursor-pointer ${pageSize === size ? 'text-primary bg-primary-container/20 font-normal' : 'text-text-secondary'}`}
                        >
                          {size} / page
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* ─── 4. Detail Drawer Panel (Socionix Style) ────────────────────────── */}
      <AnimatePresence>
        {selectedItem && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="fixed inset-0 bg-black/15 backdrop-blur-[1px] z-45"
            />

            {/* Slide-over Panel */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', ease: [0.34, 1.56, 0.64, 1], duration: 0.32 }}
              className="fixed top-0 right-0 h-full w-full max-w-[500px] bg-bg-surface border-l border-border-default shadow-xl z-50 flex flex-col text-left font-sans"
            >
              {/* Header */}
              <div className="h-[64px] border-b border-border-default px-6 flex items-center gap-4 shrink-0 bg-bg-surface select-none">
                <button 
                  onClick={() => setSelectedItem(null)}
                  className="text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
                >
                  <X size={20} />
                </button>
                <h3 className="text-[16px] font-normal text-text-primary">{selectedItem.requestName}</h3>
              </div>

              {/* Scrollable Body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-bg-surface">
                
                {/* Content Row: Avatar + Image Card */}
                <div className="flex gap-3">
                  {/* Avatar Icon */}
                  <div className="w-9 h-9 rounded-full bg-bg-surface-secondary border border-border-default flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 24 24" className="w-5 h-5 text-text-secondary" fill="currentColor">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </svg>
                  </div>

                  {/* Image & Info Card Block */}
                  <div className="flex-1 min-w-0 space-y-2">
                    {/* Visual Preview */}
                    <div className="bg-bg-surface-secondary/20 border border-border-default rounded-xl p-3 flex justify-center">
                      {selectedItem.isPlaceholder ? (
                        <div className="w-full aspect-video rounded-xl bg-primary-container/10 border border-border-default flex flex-col items-center justify-center text-primary-light gap-2">
                          <ImageIcon size={36} />
                          <span className="text-[11px] font-normal">No Image Attached</span>
                        </div>
                      ) : (
                        <img 
                          src={selectedItem.image} 
                          alt="Full Preview" 
                          className="max-h-[300px] object-contain rounded-xl border border-border-default/60 shadow-sm"
                        />
                      )}
                    </div>

                    {/* Metadata stack */}
                    <div className="flex justify-between items-center text-[11px] text-text-tertiary font-normal px-1 select-none">
                      <span>{selectedItem.requestedBy}</span>
                      <span>{formatDisplayDate(selectedItem.assignedDate)}</span>
                    </div>
                  </div>
                </div>

                {/* Resolved Banner States */}
                {selectedItem.status === 'Approved' && (
                  <div className="bg-[#F0FDF4] border border-[#DCFCE7] rounded-xl p-4 flex gap-3 text-left animate-fadeIn">
                    <div className="w-5 h-5 rounded-full bg-success flex items-center justify-center text-white shrink-0 mt-0.5">
                      <Check size={12} strokeWidth={3.5} />
                    </div>
                    <div>
                      <div className="text-success text-[13px] font-normal uppercase tracking-wider">Approved Request</div>
                      <p className="text-text-secondary text-[13px] font-normal mt-1">
                        This creative request is approved by - {selectedItem.approvedBy} ({selectedItem.approvedBy.toLowerCase().replace(' ', '')}@gmail.com)
                      </p>
                    </div>
                  </div>
                )}

                {selectedItem.status === 'Rejected' && (
                  <div className="bg-[#FFF5F5] border border-[#FFE2E2] rounded-xl p-4 flex gap-3 text-left animate-fadeIn">
                    <div className="w-5 h-5 rounded-full bg-error flex items-center justify-center text-white shrink-0 mt-0.5">
                      <X size={12} strokeWidth={3.5} />
                    </div>
                    <div>
                      <div className="text-error text-[13px] font-normal uppercase tracking-wider">Rejected Request</div>
                      <p className="text-text-secondary text-[13px] font-normal mt-1">
                        This creative request is rejected by - {selectedItem.approvedBy} ({selectedItem.approvedBy.toLowerCase().replace(' ', '')}@gmail.com)
                      </p>
                      {selectedItem.comments && (
                        <div className="mt-2 text-text-tertiary text-[12px] font-normal leading-relaxed italic">
                          Reason: "{selectedItem.comments}"
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Chat thread list for Pending */}
                {selectedItem.status === 'Pending' && (
                  <div className="space-y-4">
                    {/* Render message thread list */}
                    {(commentsList[selectedItem.id] || []).map((msg, idx) => (
                      <div key={idx} className="flex gap-3 animate-fadeIn">
                        <div className="w-8 h-8 rounded-full bg-primary-container text-primary flex items-center justify-center shrink-0">
                          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                          </svg>
                        </div>
                        <div className="bg-bg-surface-secondary/70 border border-border-default/80 rounded-xl px-4 py-2 text-[13px] text-text-primary font-normal max-w-[80%] leading-relaxed">
                          {msg}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

              </div>

              {/* Footer review controls */}
              <div className="p-6 border-t border-border-default shrink-0 bg-bg-surface space-y-4">
                {selectedItem.status === 'Pending' ? (
                  <>
                    {/* Chat Type Box */}
                    <div className="border border-border-default bg-bg-page rounded-xl px-4 py-2.5 flex items-center gap-3 shadow-inner">
                      <input 
                        type="text"
                        value={messageText}
                        onChange={(e) => setMessageText(e.target.value)}
                        placeholder="Type a message"
                        className="flex-1 bg-transparent border-none outline-none text-[13px] text-text-primary placeholder:text-text-tertiary font-normal"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            handleSendMessage();
                          }
                        }}
                      />
                      <button
                        onClick={handleSendMessage}
                        disabled={!messageText.trim()}
                        className="w-8 h-8 rounded-full bg-primary hover:bg-primary-dark disabled:bg-border-default disabled:text-text-tertiary disabled:cursor-not-allowed flex items-center justify-center text-white cursor-pointer transition-colors shadow-sm"
                      >
                        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current rotate-45 -translate-x-[1px] translate-y-[1px]" fill="currentColor">
                          <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                        </svg>
                      </button>
                    </div>

                    {/* Review Actions Row */}
                    <div className="flex items-center justify-between gap-3 pt-2">
                      <button
                        type="button"
                        className="h-10 px-4.5 border border-border-default bg-bg-surface text-text-secondary text-[13px] font-normal rounded-xl hover:bg-bg-surface-secondary transition-all shadow-sm cursor-pointer select-none active:scale-[0.98]"
                      >
                        Re-upload Revised
                      </button>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setIsRejectMode(true);
                            setRejectionReason('');
                          }}
                          className="h-10 px-4.5 border border-error/30 hover:bg-error-container text-error text-[13px] font-normal rounded-xl transition-colors cursor-pointer flex items-center gap-1.5"
                        >
                          <XCircle size={14} />
                          Reject
                        </button>
                        <button
                          type="button"
                          onClick={() => handleApprove(selectedItem.id)}
                          className="h-10 px-5 bg-success hover:brightness-95 text-white text-[13px] font-normal rounded-xl transition-all shadow-md cursor-pointer flex items-center gap-1.5"
                        >
                          <CheckCircle2 size={14} />
                          Approve
                        </button>
                      </div>
                    </div>

                    {/* Rejection input flow */}
                    {isRejectMode && (
                      <div className="space-y-2.5 pt-3 border-t border-border-default animate-fadeIn text-left">
                        <label className="text-[11px] font-normal text-text-tertiary uppercase tracking-wider block">
                          Provide Rejection Reason
                        </label>
                        <div className="flex gap-2">
                          <textarea
                            required
                            value={rejectionReason}
                            onChange={(e) => setRejectionReason(e.target.value)}
                            placeholder="Explain why this request is being rejected..."
                            className="flex-1 h-16 px-3.5 py-2.5 bg-bg-surface border border-error/30 focus:border-error focus:ring-2 focus:ring-error/10 rounded-xl text-[13px] text-text-primary focus:outline-none transition-all placeholder:text-text-tertiary font-normal resize-none shadow-sm"
                          />
                          <button
                            type="button"
                            onClick={() => handleReject(selectedItem.id, rejectionReason)}
                            disabled={!rejectionReason.trim()}
                            className="bg-error hover:brightness-95 disabled:bg-border-default disabled:text-text-tertiary text-white px-4 rounded-xl text-[13px] font-normal transition-all shadow-md cursor-pointer h-16 shrink-0 flex items-center justify-center"
                          >
                            Submit
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    className="w-full h-11 border border-border-default bg-bg-surface text-text-secondary hover:bg-bg-surface-secondary text-[13px] font-normal rounded-xl transition-colors cursor-pointer shadow-sm text-center"
                  >
                    Close Review Panel
                  </button>
                )}
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
