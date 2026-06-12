import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Copy } from 'lucide-react';
import { Post } from '../types';

interface DuplicateConfirmModalProps {
  post: Post | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function DuplicateConfirmModal({ post, isOpen, onClose, onConfirm }: DuplicateConfirmModalProps) {
  if (!post) return null;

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
            className="relative bg-white rounded-[20px] shadow-2xl max-w-md w-full overflow-hidden border border-border-default p-6 flex flex-col items-center text-center"
          >
            <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-primary mb-4">
              <Copy className="w-5 h-5" />
            </div>

            <h3 className="text-[16px] font-semibold text-text-primary mb-2">Duplicate Post?</h3>
            <p className="text-[13px] text-text-secondary mb-6 leading-relaxed">
              Are you sure you want to duplicate the post from <span className="font-semibold text-text-secondary">"{post.accountName}"</span>? 
              A new draft copy will be created.
            </p>

            <div className="flex w-full gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2.5 rounded-full border border-border-default text-xs font-semibold text-text-secondary hover:bg-bg-surface-secondary transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onConfirm();
                  onClose();
                }}
                className="flex-1 py-2.5 rounded-full bg-primary hover:bg-primary/90 text-white text-xs font-semibold transition-all shadow-sm shadow-[#1976D2]/10"
              >
                Duplicate
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
