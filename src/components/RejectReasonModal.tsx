import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileX, X } from 'lucide-react';
import { Post } from '../types';

interface RejectReasonModalProps {
  post: Post | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => void;
}

export function RejectReasonModal({ post, isOpen, onClose, onConfirm }: RejectReasonModalProps) {
  const [reason, setReason] = React.useState('');

  React.useEffect(() => {
    if (isOpen) {
      setReason('');
    }
  }, [isOpen]);

  if (!post) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason.trim()) return;
    onConfirm(reason);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="relative bg-white rounded-[20px] shadow-2xl max-w-md w-full overflow-hidden border border-border-default p-6 flex flex-col font-sans"
          >
            {/* Close button in top-right */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 transition-all text-text-secondary cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-red-500 mb-4">
                <FileX className="w-6 h-6" />
              </div>

              <h3 className="text-[16px] font-semibold text-text-primary mb-2">Reject Post</h3>
              <p className="text-[13px] text-text-secondary mb-4 leading-relaxed">
                Please enter a reason for rejecting the post from <span className="font-semibold text-text-secondary">"{post.accountName}"</span>.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
              <div>
                <label htmlFor="rejection-reason" className="block text-[11px] font-bold text-text-secondary uppercase tracking-wider mb-2">
                  Rejection Reason <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="rejection-reason"
                  rows={4}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Explain why this post is rejected..."
                  className="w-full p-3.5 text-[13px] border border-border-default rounded-xl bg-white placeholder-slate-400 text-text-primary focus:border-primary focus:outline-none transition-colors resize-none"
                  required
                />
              </div>

              <div className="flex w-full gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-2.5 rounded-full border border-border-default text-xs font-semibold text-text-secondary hover:bg-bg-surface-secondary transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!reason.trim()}
                  className="flex-1 py-2.5 rounded-full bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-semibold transition-all shadow-sm shadow-red-900/10 cursor-pointer"
                >
                  Reject Post
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
