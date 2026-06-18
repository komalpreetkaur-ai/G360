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
    <div className="flex-1 flex flex-col min-w-0 bg-[#F3F4F6] h-full overflow-hidden font-sans relative p-8 text-left">
      
      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className={`fixed top-6 left-1/2 -translate-x-1/2 z-55 px-5 py-3 rounded-xl shadow-xl flex items-center gap-2.5 text-[13.5px] font-bold text-white border ${
              toast.type === 'success' 
                ? 'bg-emerald-550 border-emerald-600/10' 
                : 'bg-red-500 border-red-600/10'
            }`}
          >
            <CheckCircle2 size={16} />
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Screen Title */}
      <div className="flex items-center justify-between mb-5 shrink-0">
        <div>
          <h2 className="text-[17px] font-black text-gray-850 tracking-tight uppercase">Creative Approval</h2>
          <p className="text-[11.5px] text-gray-400 font-semibold mt-0.5">Review, verify, and approve/reject assets submitted by editors.</p>
        </div>

        {/* Quick Filter Tabs */}
        <div className="flex items-center gap-1.5 bg-gray-200/60 p-1 rounded-xl border border-gray-300/30">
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
                    ? 'bg-white text-primary shadow-xs border border-gray-200/50' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab}
                <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-extrabold ${
                  isActive 
                    ? 'bg-primary-container text-primary' 
                    : 'bg-gray-300 text-gray-600'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Search Input bar */}
      <div className="relative mb-6 shrink-0 shadow-xs">
        <input 
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search..."
          className="w-full h-11 pl-11 pr-4 bg-white border border-[#E2E8F0] focus:border-primary focus:ring-2 focus:ring-primary/10 rounded-xl text-[14px] font-medium text-gray-800 focus:outline-none transition-all placeholder:text-gray-400"
        />
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
      </div>

      {/* Main Approvals Table */}
      <div className="flex-1 bg-white border border-gray-200 rounded-[20px] shadow-sm overflow-hidden flex flex-col">
        <div className="overflow-auto flex-1">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-gray-150 select-none">
                <th className="px-6 py-4.5 text-[11px] font-black text-primary tracking-wider uppercase">Image</th>
                <th className="px-6 py-4.5 text-[11px] font-black text-primary tracking-wider uppercase">Request Name</th>
                <th className="px-6 py-4.5 text-[11px] font-black text-primary tracking-wider uppercase">Requested By</th>
                <th className="px-6 py-4.5 text-[11px] font-black text-primary tracking-wider uppercase">Assigned Date</th>
                <th className="px-6 py-4.5 text-[11px] font-black text-primary tracking-wider uppercase">Approved By</th>
                <th className="px-6 py-4.5 text-[11px] font-black text-primary tracking-wider uppercase">Approved Date</th>
                <th className="px-6 py-4.5 text-[11px] font-black text-primary tracking-wider uppercase">Status</th>
                <th className="px-6 py-4.5 text-[11px] font-black text-primary tracking-wider uppercase text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredApprovals.length > 0 ? (
                filteredApprovals.map((item, idx) => (
                  <tr 
                    key={item.id} 
                    className={`border-b border-gray-100 hover:bg-gray-50/50 transition-colors ${
                      idx % 2 === 1 ? 'bg-gray-50/10' : ''
                    }`}
                  >
                    {/* Image Column */}
                    <td className="px-6 py-3.5">
                      {item.isPlaceholder ? (
                        <div className="w-11 h-11 rounded-lg bg-blue-50 border border-blue-100/50 flex items-center justify-center text-primary-light shadow-xs shrink-0">
                          <ImageIcon size={18} />
                        </div>
                      ) : (
                        <img 
                          src={item.image} 
                          alt="Approval Request" 
                          className="w-11 h-11 object-cover rounded-lg border border-gray-200 shadow-xs shrink-0" 
                        />
                      )}
                    </td>

                    {/* Request Name */}
                    <td className="px-6 py-3.5 text-[13px] font-bold text-gray-800">{item.requestName}</td>

                    {/* Requested By */}
                    <td className="px-6 py-3.5 text-[13px] font-semibold text-gray-500">{item.requestedBy}</td>

                    {/* Assigned Date */}
                    <td className="px-6 py-3.5 text-[13px] font-medium text-gray-500">{item.assignedDate}</td>

                    {/* Approved By */}
                    <td className="px-6 py-3.5 text-[13px] font-semibold text-gray-500">{item.approvedBy}</td>

                    {/* Approved Date */}
                    <td className="px-6 py-3.5 text-[13px] font-medium text-gray-500">{item.approvedDate}</td>

                    {/* Status badge */}
                    <td className="px-6 py-3.5">
                      <div className="flex items-center gap-1.5">
                        <span className={`text-[12.5px] font-black select-none ${
                          item.status === 'Approved' 
                            ? 'text-emerald-550' 
                            : item.status === 'Rejected' 
                              ? 'text-red-500' 
                              : 'text-gray-400'
                        }`}>
                          {item.status}
                        </span>
                        {item.status !== 'Pending' && item.comments && (
                          <div className="relative group cursor-pointer text-gray-400 hover:text-gray-650 transition-colors">
                            <Info size={13.5} />
                            
                            {/* Comments Tooltip */}
                            <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 bg-slate-900 text-white rounded-lg p-2.5 shadow-xl w-48 text-[11px] font-medium leading-relaxed hidden group-hover:block z-10 pointer-events-none text-center border border-white/5">
                              {item.comments}
                            </div>
                          </div>
                        )}
                      </div>
                    </td>

                    {/* Action Column */}
                    <td className="px-6 py-3.5 text-center">
                      <button
                        onClick={() => {
                          setSelectedItem(item);
                          setIsRejectMode(false);
                          setRejectionReason('');
                        }}
                        className="text-primary hover:text-primary-dark hover:bg-primary-container/40 p-2 rounded-xl transition-all cursor-pointer shadow-xs active:scale-95"
                        title="Review Request Details"
                      >
                        <MessageSquare size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center text-gray-400 text-[13px] font-medium">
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
              className="bg-white border border-gray-150 rounded-[24px] shadow-2xl w-full max-w-lg overflow-hidden animate-scaleIn text-left flex flex-col"
            >
              {/* Header */}
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-primary-container text-primary flex items-center justify-center">
                    <FileText size={16} />
                  </div>
                  <h3 className="text-[15.5px] font-extrabold text-gray-800">Review Approval Request</h3>
                </div>
                <button 
                  onClick={() => setSelectedItem(null)}
                  className="text-gray-450 hover:text-gray-600 transition-colors p-1"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Body */}
              <div className="p-6 space-y-5 overflow-y-auto max-h-[75vh]">
                
                {/* Visual Preview */}
                <div className="flex justify-center bg-gray-50 border border-gray-100 rounded-xl p-4">
                  {selectedItem.isPlaceholder ? (
                    <div className="w-48 h-48 rounded-xl bg-blue-50 border border-blue-100 flex flex-col items-center justify-center text-primary-light gap-2.5">
                      <ImageIcon size={48} />
                      <span className="text-[12px] font-bold">No Image Asset Attached</span>
                    </div>
                  ) : (
                    <img 
                      src={selectedItem.image} 
                      alt="Full Preview" 
                      className="max-h-56 object-contain rounded-xl border border-gray-200 shadow-md"
                    />
                  )}
                </div>

                {/* Metadata details grid */}
                <div className="bg-gray-50/60 border border-gray-150/50 rounded-xl p-4 grid grid-cols-2 gap-x-4 gap-y-3">
                  <div>
                    <span className="text-[10.5px] font-extrabold text-gray-400 uppercase tracking-wide block">Request Name</span>
                    <span className="text-[13px] font-bold text-gray-800">{selectedItem.requestName}</span>
                  </div>
                  <div>
                    <span className="text-[10.5px] font-extrabold text-gray-400 uppercase tracking-wide block">Requested By</span>
                    <span className="text-[13px] font-bold text-gray-700">{selectedItem.requestedBy}</span>
                  </div>
                  <div>
                    <span className="text-[10.5px] font-extrabold text-gray-400 uppercase tracking-wide block">Assigned Date</span>
                    <span className="text-[13.5px] font-medium text-gray-500">{selectedItem.assignedDate}</span>
                  </div>
                  <div>
                    <span className="text-[10.5px] font-extrabold text-gray-400 uppercase tracking-wide block">Status</span>
                    <span className={`text-[13px] font-extrabold block ${
                      selectedItem.status === 'Approved' 
                        ? 'text-emerald-550' 
                        : selectedItem.status === 'Rejected' 
                          ? 'text-red-500' 
                          : 'text-gray-400'
                    }`}>
                      {selectedItem.status}
                    </span>
                  </div>
                </div>

                {/* Existing comments/reasons if already resolved */}
                {selectedItem.status !== 'Pending' && selectedItem.comments && (
                  <div className="bg-primary-container/20 border border-primary/10 rounded-xl p-4 text-left">
                    <span className="text-[11px] font-black text-primary uppercase tracking-wider block mb-1">
                      {selectedItem.status === 'Approved' ? 'Approval Remarks' : 'Rejection Reason'}
                    </span>
                    <p className="text-[12.5px] text-gray-700 font-semibold leading-relaxed">
                      "{selectedItem.comments}"
                    </p>
                    <div className="mt-3 flex items-center gap-1 text-[11px] text-gray-400 font-medium select-none">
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
                    <label className="text-[11.5px] font-extrabold text-gray-500 uppercase tracking-wider block">
                      Provide Rejection Reason
                    </label>
                    <textarea
                      required
                      value={rejectionReason}
                      onChange={(e) => setRejectionReason(e.target.value)}
                      placeholder="Explain why this request is being rejected (e.g. dimensions, quality, copy guidelines)..."
                      className="w-full h-24 px-3.5 py-2.5 bg-white border border-red-200 focus:border-red-500 focus:ring-2 focus:ring-red-500/10 rounded-xl text-[13px] text-gray-800 focus:outline-none transition-all placeholder:text-gray-400 font-semibold resize-none"
                    />
                  </div>
                )}

              </div>

              {/* Actions Footer */}
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-150 flex items-center justify-end gap-3 shrink-0">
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
                          className="h-10 px-4.5 border border-gray-300 text-gray-700 text-[13px] font-bold rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={() => handleReject(selectedItem.id, rejectionReason)}
                          disabled={!rejectionReason.trim()}
                          className="h-10 px-5 bg-red-500 hover:bg-red-650 disabled:bg-red-350 disabled:cursor-not-allowed text-white text-[13px] font-bold rounded-lg transition-colors shadow-md cursor-pointer"
                        >
                          Confirm Rejection
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => setIsRejectMode(true)}
                          className="h-10 px-4.5 border border-red-200 hover:bg-red-50 text-red-500 text-[13px] font-bold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5"
                        >
                          <XCircle size={14} />
                          Reject Request
                        </button>
                        <button
                          type="button"
                          onClick={() => handleApprove(selectedItem.id)}
                          className="h-10 px-5 bg-emerald-550 hover:bg-emerald-600 text-white text-[13px] font-bold rounded-lg transition-colors shadow-md cursor-pointer flex items-center gap-1.5"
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
                    className="h-10 px-5 border border-gray-300 text-gray-750 hover:bg-gray-100 text-[13px] font-bold rounded-lg transition-colors cursor-pointer"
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
