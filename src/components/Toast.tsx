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
        return <CheckCircle2 className="w-4 h-4 text-success" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-error" />;
      case 'info':
      default:
        return <Info className="w-4 h-4 text-primary-light" />;
    }
  };

  const getBgColor = () => {
    switch (type) {
      case 'success':
        return 'bg-bg-surface/90 border-success-container';
      case 'error':
        return 'bg-bg-surface/90 border-error-container';
      case 'info':
      default:
        return 'bg-bg-surface/90 border-primary-container';
    }
  };

  const getTextColor = () => {
    switch (type) {
      case 'success':
        return 'text-on-success-container';
      case 'error':
        return 'text-on-error-container';
      case 'info':
      default:
        return 'text-primary';
    }
  };

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-full max-w-sm px-4 pointer-events-none">
      <motion.div
        initial={{ opacity: 0, y: -20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.95 }}
        className={`pointer-events-auto flex items-center justify-between gap-3 px-4 py-3 rounded-full border bg-bg-surface/90 backdrop-blur-md shadow-lg ${getBgColor()}`}
      >
        <div className="flex items-center gap-2">
          <div className="shrink-0">{getIcon()}</div>
          <span className={`text-[12px] font-normal ${getTextColor()}`}>{message}</span>
        </div>
        <button
          type="button"
          aria-label="Dismiss notification"
          onClick={onClose}
          className="p-1 rounded-full hover:bg-bg-surface-secondary text-text-tertiary hover:text-text-secondary transition-colors shrink-0 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </motion.div>
    </div>
  );
}
