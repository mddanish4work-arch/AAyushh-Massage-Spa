import React, { useEffect } from 'react';
import { CheckCircle2, Sparkles, X } from 'lucide-react';

interface ToastProps {
  message: string;
  type?: 'success' | 'gold' | 'info';
  onClose: () => void;
  duration?: number;
}

export const Toast: React.FC<ToastProps> = ({
  message,
  type = 'gold',
  onClose,
  duration = 3500,
}) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div className="fixed top-20 right-5 z-50 animate-bounce-in max-w-sm">
      <div className="glass-card-gold rounded-2xl p-4 flex items-center gap-3 shadow-2xl border border-[#C8A27A]/50">
        <div className="w-8 h-8 rounded-full bg-gold-gradient flex items-center justify-center text-black shrink-0 font-bold">
          <Sparkles className="w-4 h-4" />
        </div>
        <p className="text-xs font-medium text-white flex-1 leading-snug">
          {message}
        </p>
        <button
          onClick={onClose}
          className="text-[#9A99A8] hover:text-white p-1 rounded-lg"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
