import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const idCounter = useRef(0);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(({ type = 'success', title, message, duration = 2400 }) => {
    const id = ++idCounter.current;
    
    // Default titles based on type if not explicitly provided
    let defaultTitle = 'Pemberitahuan';
    if (type === 'success') defaultTitle = 'Berhasil';
    else if (type === 'error') defaultTitle = 'Terjadi Kesalahan';
    else if (type === 'warning') defaultTitle = 'Perhatian';
    else if (type === 'info') defaultTitle = 'Informasi';

    const newToast = {
      id,
      type,
      title: title || defaultTitle,
      message,
      duration,
      createdAt: Date.now(),
    };

    setToasts((prev) => [...prev, newToast]);
    return id;
  }, []);

  const success = useCallback((message, titleOrOpts) => {
    const opts = typeof titleOrOpts === 'string' ? { title: titleOrOpts } : titleOrOpts || {};
    return showToast({ type: 'success', message, ...opts });
  }, [showToast]);

  const error = useCallback((message, titleOrOpts) => {
    const opts = typeof titleOrOpts === 'string' ? { title: titleOrOpts } : titleOrOpts || {};
    return showToast({ type: 'error', message, ...opts });
  }, [showToast]);

  const warning = useCallback((message, titleOrOpts) => {
    const opts = typeof titleOrOpts === 'string' ? { title: titleOrOpts } : titleOrOpts || {};
    return showToast({ type: 'warning', message, ...opts });
  }, [showToast]);

  const info = useCallback((message, titleOrOpts) => {
    const opts = typeof titleOrOpts === 'string' ? { title: titleOrOpts } : titleOrOpts || {};
    return showToast({ type: 'info', message, ...opts });
  }, [showToast]);

  const value = {
    showToast,
    dismissToast,
    success,
    error,
    warning,
    info,
    toast: {
      success,
      error,
      warning,
      info,
      show: showToast,
      dismiss: dismissToast,
    },
  };

  return (
    <ToastContext.Provider value={value}>
      {children}

      {/* Floating Toast Notification Container 
          Positioned top-20 sm:top-24 so it ALWAYS appears below the sticky Navbar (h-16 to h-20) 
          and never overlays or pushes the navbar */}
      <div 
        className="fixed top-20 sm:top-24 right-4 sm:right-6 z-50 flex flex-col gap-2.5 max-w-sm sm:max-w-md w-[calc(100%-2rem)] sm:w-auto pointer-events-none"
        aria-live="polite"
      >
        {toasts.map((t) => (
          <ToastCard 
            key={t.id} 
            toast={t} 
            onDismiss={() => dismissToast(t.id)} 
          />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function ToastCard({ toast, onDismiss }) {
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);
  const remainingTimeRef = useRef(toast.duration);
  const startTimeRef = useRef(Date.now());

  React.useEffect(() => {
    if (toast.duration <= 0) return;

    const startTimer = () => {
      startTimeRef.current = Date.now();
      timerRef.current = setTimeout(() => {
        onDismiss();
      }, remainingTimeRef.current);
    };

    if (!isPaused) {
      startTimer();
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [toast.duration, isPaused, onDismiss]);

  const handleMouseEnter = () => {
    if (toast.duration <= 0) return;
    setIsPaused(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    const elapsed = Date.now() - startTimeRef.current;
    remainingTimeRef.current = Math.max(0, remainingTimeRef.current - elapsed);
  };

  const handleMouseLeave = () => {
    if (toast.duration <= 0) return;
    setIsPaused(false);
  };

  // Color scheme configs based on notification type
  const configs = {
    success: {
      border: 'border-emerald-500/30',
      badgeBg: 'bg-emerald-100 text-emerald-800',
      accentColor: 'text-emerald-700',
      progressBg: 'bg-emerald-600',
      icon: CheckCircle2,
    },
    error: {
      border: 'border-rose-500/30',
      badgeBg: 'bg-rose-100 text-rose-800',
      accentColor: 'text-rose-700',
      progressBg: 'bg-rose-600',
      icon: AlertCircle,
    },
    warning: {
      border: 'border-amber-500/30',
      badgeBg: 'bg-amber-100 text-amber-800',
      accentColor: 'text-amber-700',
      progressBg: 'bg-amber-600',
      icon: AlertTriangle,
    },
    info: {
      border: 'border-sky-500/30',
      badgeBg: 'bg-sky-100 text-sky-800',
      accentColor: 'text-sky-700',
      progressBg: 'bg-sky-600',
      icon: Info,
    },
  };

  const config = configs[toast.type] || configs.info;
  const IconComponent = config.icon;

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`
        pointer-events-auto
        animate-notification-in
        bg-white/95 backdrop-blur-md
        border ${config.border}
        shadow-xl shadow-stone-900/10
        rounded-2xl
        p-4
        relative
        overflow-hidden
        transition-all
        hover:shadow-2xl hover:scale-[1.01]
      `}
      role="alert"
    >
      <div className="flex items-start gap-3">
        {/* Left Icon Badge */}
        <div className={`w-8 h-8 rounded-xl ${config.badgeBg} flex items-center justify-center shrink-0 shadow-2xs mt-0.5`}>
          <IconComponent className="w-4 h-4" />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0 pr-2">
          {toast.title && (
            <p className="text-xs font-bold text-stone-900 tracking-tight leading-tight">
              {toast.title}
            </p>
          )}
          <p className="text-xs text-stone-600 mt-0.5 leading-relaxed break-words font-medium">
            {toast.message}
          </p>
        </div>

        {/* Dismiss Button */}
        <button
          type="button"
          onClick={onDismiss}
          className="text-stone-400 hover:text-stone-700 p-1 rounded-lg hover:bg-stone-100 transition-colors shrink-0"
          aria-label="Tutup notifikasi"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Auto-Dismiss Countdown Progress Bar */}
      {toast.duration > 0 && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-stone-100 overflow-hidden">
          <div
            className={`h-full ${config.progressBg} ${isPaused ? '' : 'animate-toast-progress'}`}
            style={{
              animationDuration: `${toast.duration}ms`,
              animationPlayState: isPaused ? 'paused' : 'running',
            }}
          />
        </div>
      )}
    </div>
  );
}
