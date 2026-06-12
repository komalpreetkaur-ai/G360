import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

interface ToastProps {
  message: string;
  type: 'success' | 'info' | 'error';
  onClose: () => void;
  duration?: number;
}

export function Toast({ message, type, onClose, duration = 3000 }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration, message]);

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      case 'info':
      default:
        return <Info className="w-4 h-4 text-primary-light" />;
    }
  };

  const getBgColor = () => {
    switch (type) {
      case 'success':
        return 'bg-emerald-50/95 border-emerald-100 shadow-emerald-500/5';
      case 'error':
        return 'bg-red-50/95 border-red-100 shadow-red-500/5';
      case 'info':
      default:
        return 'bg-primary-container/95 border-primary-container shadow-primary/5';
    }
  };

  const getTextColor = () => {
    switch (type) {
      case 'success':
        return 'text-emerald-800';
      case 'error':
        return 'text-red-800';
      case 'info':
      default:
        return 'text-primary-dark';
    }
  };

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-full max-w-sm px-4 pointer-events-none">
      <motion.div
        initial={{ opacity: 0, y: -20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.95 }}
        className={`pointer-events-auto flex items-center justify-between gap-3 px-4 py-3 rounded-full border bg-white/90 backdrop-blur-md shadow-lg ${getBgColor()}`}
      >
        <div className="flex items-center gap-2">
          <div className="shrink-0">{getIcon()}</div>
          <span className={`text-[12px] font-semibold ${getTextColor()}`}>{message}</span>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded-full hover:bg-black/5 text-text-tertiary hover:text-text-secondary transition-colors shrink-0"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </motion.div>
    </div>
  );
}
