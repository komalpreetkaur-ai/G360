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
  FileText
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
}

type StatusVal = 'Pending' | 'Approved' | 'Rejected';

function StatusBadge({ status, comments }: { status: StatusVal; comments?: string }) {
  const config: Record<StatusVal, { bg: string; text: string; dot: string; label: string }> = {
    Approved: { bg: 'bg-success-container/85 border-success-dark/15', text: 'text-on-success-container', dot: 'bg-success', label: 'Approved' },
    Pending:   { bg: 'bg-warning-container/85 border-warning/15', text: 'text-on-warning-container', dot: 'bg-warning', label: 'Pending' },
    Rejected:  { bg: 'bg-error-container border-error/15', text: 'text-on-error-container', dot: 'bg-error', label: 'Rejected' },
  };
  const c = config[status];
  return (
    <div className="flex items-center gap-1.5 select-none">
      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-bold border ${c.bg} ${c.text} leading-none whitespace-nowrap`}>
        <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
        {c.label}
      </span>
      {status !== 'Pending' && comments && (
        <div className="relative group cursor-pointer text-text-tertiary hover:text-text-secondary transition-colors">
          <Info size={13.5} />
          
          {/* Comments Tooltip */}
          <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 bg-slate-900 text-white rounded-lg p-2.5 shadow-xl w-48 text-[11px] font-medium leading-relaxed hidden group-hover:block z-10 pointer-events-none text-center border border-white/5">
            {comments}
          </div>
        </div>
      )}
    </div>
  );
}

export function CreativeApprovalView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Pending' | 'Approved' | 'Rejected'>('All');
  const [selectedItem, setSelectedItem] = useState<CreativeApprovalItem | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [isRejectMode, setIsRejectMode] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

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
      status: 'Pending'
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
      comments: 'The image resolution is too low for printing.'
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
      comments: 'Approved for social distribution.'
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
      status: 'Pending'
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
      status: 'Pending'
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
      comments: 'Incorrect aspect ratio. Need 1:1 square image.'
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
      comments: 'Excellent quality.'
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
      status: 'Pending'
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

  // Filter and Search approvals
  const filteredApprovals = approvals.filter(item => {
    const matchesSearch = 
      item.requestName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.requestedBy.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.approvedBy.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-bg-page h-full overflow-hidden font-sans relative p-8 text-left">
      
      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className={`fixed top-6 left-1/2 -translate-x-1/2 z-55 px-5 py-3 rounded-xl shadow-xl flex items-center gap-2.5 text-[13.5px] font-bold text-white border ${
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

      {/* Screen Title */}
      <div className="flex items-center justify-between mb-5 shrink-0 select-none">
        <div>
          <h2 className="text-[17px] font-black text-text-primary tracking-tight uppercase">Creative Approval</h2>
          <p className="text-[11.5px] text-text-tertiary font-semibold mt-0.5">Review, verify, and approve/reject assets submitted by editors.</p>
        </div>

        {/* Quick Filter Tabs */}
        <div className="flex items-center gap-1.5 bg-bg-surface-secondary/70 p-1 rounded-xl border border-border-default">
          {(['All', 'Pending', 'Approved', 'Rejected'] as const).map(tab => {
            const count = tab === 'All' 
              ? approvals.length 
              : approvals.filter(a => a.status === tab).length;
            const isActive = statusFilter === tab;

            return (
              <button
                key={tab}
                onClick={() => setStatusFilter(tab)}
                className={`px-3 py-1.5 text-[11.5px] font-bold rounded-lg cursor-pointer transition-all flex items-center gap-1.5 ${
                  isActive 
                    ? 'bg-white text-primary shadow-sm border border-border-default/55' 
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {tab}
                <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-extrabold ${
                  isActive 
                    ? 'bg-primary-container text-primary' 
                    : 'bg-bg-surface-secondary text-text-secondary'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Search Input bar */}
      <div className="relative mb-6 shrink-0 shadow-sm">
        <input 
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search..."
          className="w-full h-11 pl-11 pr-4 bg-white border border-border-default rounded-xl text-[13px] font-medium text-text-primary focus:border-primary focus:outline-none transition-all placeholder:text-text-tertiary"
        />
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-tertiary" />
      </div>

      {/* Main Approvals Table */}
      <div className="flex-1 bg-white border border-border-default rounded-[20px] shadow-sm overflow-hidden flex flex-col">
        <div className="overflow-auto flex-1">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr className="bg-bg-surface-secondary border-b border-border-default select-none text-[10.5px] font-bold text-text-tertiary uppercase tracking-widest">
                <th className="px-4 py-3 align-middle bg-bg-surface-secondary font-bold">Image</th>
                <th className="px-4 py-3 align-middle bg-bg-surface-secondary font-bold">Request Name</th>
                <th className="px-4 py-3 align-middle bg-bg-surface-secondary font-bold">Requested By</th>
                <th className="px-4 py-3 align-middle bg-bg-surface-secondary font-bold">Assigned Date</th>
                <th className="px-4 py-3 align-middle bg-bg-surface-secondary font-bold">Approved By</th>
                <th className="px-4 py-3 align-middle bg-bg-surface-secondary font-bold">Approved Date</th>
                <th className="px-4 py-3 align-middle bg-bg-surface-secondary font-bold">Status</th>
                <th className="px-4 py-3 align-middle bg-bg-surface-secondary font-bold text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredApprovals.length > 0 ? (
                filteredApprovals.map((item) => (
                  <tr 
                    key={item.id} 
                    className="group border-b border-border-default bg-white transition-colors hover:bg-bg-surface-secondary"
                  >
                    {/* Image Column */}
                    <td className="px-4 py-3 align-middle">
                      {item.isPlaceholder ? (
                        <div className="w-10 h-10 rounded-lg bg-primary-container/20 border border-border-default flex items-center justify-center text-primary shadow-sm shrink-0">
                          <ImageIcon size={16} />
                        </div>
                      ) : (
                        <div className="w-10 h-10 rounded-lg overflow-hidden border border-border-default shadow-sm bg-bg-surface-secondary shrink-0">
                          <img 
                            src={item.image} 
                            alt="Approval Request" 
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" 
                          />
                        </div>
                      )}
                    </td>

                    {/* Request Name */}
                    <td className="px-4 py-3 text-[12.5px] font-bold text-text-primary align-middle">{item.requestName}</td>

                    {/* Requested By */}
                    <td className="px-4 py-3 text-[12.5px] font-medium text-text-secondary align-middle">{item.requestedBy}</td>

                    {/* Assigned Date */}
                    <td className="px-4 py-3 text-[12.5px] font-medium text-text-secondary align-middle whitespace-nowrap">{item.assignedDate}</td>

                    {/* Approved By */}
                    <td className="px-4 py-3 text-[12.5px] font-medium text-text-secondary align-middle">{item.approvedBy}</td>

                    {/* Approved Date */}
                    <td className="px-4 py-3 text-[12.5px] font-medium text-text-secondary align-middle whitespace-nowrap">{item.approvedDate}</td>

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
                        className="w-8 h-8 rounded-lg border border-border-default bg-white hover:bg-bg-surface-secondary text-text-tertiary hover:text-text-primary flex items-center justify-center shadow-sm cursor-pointer transition-colors mx-auto"
                        title="Review Request Details"
                      >
                        <MessageSquare size={14} className="text-primary" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-text-tertiary text-[13px] font-medium">
                    No approval requests found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal Dialog */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white border border-border-default rounded-[24px] shadow-2xl w-full max-w-lg overflow-hidden animate-scaleIn text-left flex flex-col"
            >
              {/* Header */}
              <div className="px-6 py-4 border-b border-border-default flex items-center justify-between shrink-0">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-primary-container text-primary flex items-center justify-center">
                    <FileText size={16} />
                  </div>
                  <h3 className="text-[15.5px] font-bold text-text-primary">Review Approval Request</h3>
                </div>
                <button 
                  onClick={() => setSelectedItem(null)}
                  className="w-8 h-8 flex items-center justify-center rounded-full text-text-tertiary hover:bg-bg-surface-secondary hover:text-text-primary transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Body */}
              <div className="p-6 space-y-5 overflow-y-auto max-h-[75vh]">
                
                {/* Visual Preview */}
                <div className="flex justify-center bg-bg-surface-secondary/35 border border-border-default rounded-xl p-4">
                  {selectedItem.isPlaceholder ? (
                    <div className="w-48 h-48 rounded-xl bg-primary-container/10 border border-border-default flex flex-col items-center justify-center text-primary-light gap-2.5">
                      <ImageIcon size={48} />
                      <span className="text-[12px] font-bold">No Image Asset Attached</span>
                    </div>
                  ) : (
                    <img 
                      src={selectedItem.image} 
                      alt="Full Preview" 
                      className="max-h-56 object-contain rounded-xl border border-border-default shadow-md"
                    />
                  )}
                </div>

                {/* Metadata details grid */}
                <div className="bg-bg-surface-secondary/40 border border-border-default rounded-xl p-4 grid grid-cols-2 gap-x-4 gap-y-3">
                  <div>
                    <span className="text-[10px] font-extrabold text-text-tertiary uppercase tracking-wider block">Request Name</span>
                    <span className="text-[13px] font-semibold text-text-primary mt-0.5 block">{selectedItem.requestName}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold text-text-tertiary uppercase tracking-wider block">Requested By</span>
                    <span className="text-[13px] font-semibold text-text-secondary mt-0.5 block">{selectedItem.requestedBy}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold text-text-tertiary uppercase tracking-wider block">Assigned Date</span>
                    <span className="text-[13px] font-medium text-text-secondary mt-0.5 block">{selectedItem.assignedDate}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold text-text-tertiary uppercase tracking-wider block">Status</span>
                    <div className="mt-1">
                      <StatusBadge status={selectedItem.status} />
                    </div>
                  </div>
                </div>

                {/* Existing comments/reasons if already resolved */}
                {selectedItem.status !== 'Pending' && selectedItem.comments && (
                  <div className="bg-primary-container/20 border border-primary/15 rounded-xl p-4 text-left">
                    <span className="text-[10.5px] font-extrabold text-primary uppercase tracking-wider block mb-1">
                      {selectedItem.status === 'Approved' ? 'Approval Remarks' : 'Rejection Reason'}
                    </span>
                    <p className="text-[12.5px] text-text-secondary font-semibold leading-relaxed">
                      "{selectedItem.comments}"
                    </p>
                    <div className="mt-3 flex items-center gap-1 text-[11px] text-text-tertiary font-medium select-none">
                      <span>Resolved by:</span>
                      <span className="font-bold">{selectedItem.approvedBy}</span>
                      <span>on</span>
                      <span>{selectedItem.approvedDate}</span>
                    </div>
                  </div>
                )}

                {/* Rejection input flow */}
                {isRejectMode && (
                  <div className="space-y-2.5 animate-fadeIn">
                    <label className="text-[10.5px] font-extrabold text-text-tertiary uppercase tracking-wider block">
                      Provide Rejection Reason
                    </label>
                    <textarea
                      required
                      value={rejectionReason}
                      onChange={(e) => setRejectionReason(e.target.value)}
                      placeholder="Explain why this request is being rejected (e.g. dimensions, quality, copy guidelines)..."
                      className="w-full h-24 px-3.5 py-2.5 bg-white border border-error/30 focus:border-error focus:ring-2 focus:ring-error/10 rounded-xl text-[13px] text-text-primary focus:outline-none transition-all placeholder:text-text-tertiary font-semibold resize-none shadow-sm"
                    />
                  </div>
                )}

              </div>

              {/* Actions Footer */}
              <div className="px-6 py-4 bg-bg-surface-secondary/50 border-t border-border-default flex items-center justify-end gap-3 shrink-0">
                {selectedItem.status === 'Pending' ? (
                  <>
                    {isRejectMode ? (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            setIsRejectMode(false);
                            setRejectionReason('');
                          }}
                          className="h-10 px-4.5 border border-border-default bg-white text-text-secondary text-[12.5px] font-semibold rounded-xl hover:bg-bg-surface-secondary shadow-sm transition-colors cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={() => handleReject(selectedItem.id, rejectionReason)}
                          disabled={!rejectionReason.trim()}
                          className="h-10 px-5 bg-error hover:brightness-95 disabled:bg-slate-200 disabled:text-text-tertiary disabled:cursor-not-allowed text-white text-[12.5px] font-bold rounded-xl transition-all shadow-md cursor-pointer"
                        >
                          Confirm Rejection
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => setIsRejectMode(true)}
                          className="h-10 px-4.5 border border-error/30 hover:bg-error-container text-error text-[12.5px] font-bold rounded-xl transition-colors cursor-pointer flex items-center gap-1.5"
                        >
                          <XCircle size={14} />
                          Reject Request
                        </button>
                        <button
                          type="button"
                          onClick={() => handleApprove(selectedItem.id)}
                          className="h-10 px-5 bg-success hover:brightness-95 text-white text-[12.5px] font-bold rounded-xl transition-all shadow-md cursor-pointer flex items-center gap-1.5"
                        >
                          <CheckCircle2 size={14} />
                          Approve Creative
                        </button>
                      </>
                    )}
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    className="h-10 px-5 border border-border-default bg-white text-text-secondary hover:bg-bg-surface-secondary text-[12.5px] font-semibold rounded-xl transition-colors cursor-pointer shadow-sm"
                  >
                    Close
                  </button>
                )}
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
