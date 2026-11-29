import React from 'react';
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';

/**
 * Clean, animated in-page notification alert component.
 * Renders inline within page content with smooth entrance animation.
 */
export default function NotificationAlert({
  type = 'info',
  title,
  message,
  children,
  onClose,
  action,
  className = '',
}) {
  const configs = {
    success: {
      container: 'bg-emerald-50/90 border-emerald-200/90 text-emerald-950',
      iconBg: 'bg-emerald-100 text-emerald-800',
      icon: CheckCircle2,
      closeBtn: 'text-emerald-700/70 hover:text-emerald-900 hover:bg-emerald-100/60',
    },
    error: {
      container: 'bg-rose-50/90 border-rose-200/90 text-rose-950',
      iconBg: 'bg-rose-100 text-rose-800',
      icon: AlertCircle,
      closeBtn: 'text-rose-700/70 hover:text-rose-900 hover:bg-rose-100/60',
    },
    warning: {
      container: 'bg-amber-50/90 border-amber-200/90 text-amber-950',
      iconBg: 'bg-amber-100 text-amber-800',
      icon: AlertTriangle,
      closeBtn: 'text-amber-700/70 hover:text-amber-900 hover:bg-amber-100/60',
    },
    info: {
      container: 'bg-sky-50/90 border-sky-200/90 text-sky-950',
      iconBg: 'bg-sky-100 text-sky-800',
      icon: Info,
      closeBtn: 'text-sky-700/70 hover:text-sky-900 hover:bg-sky-100/60',
    },
  };

  const config = configs[type] || configs.info;
  const IconComponent = config.icon;

  return (
    <div
      className={`
        animate-notification-in
        border
        rounded-2xl
        p-4
        shadow-xs
        ${config.container}
        ${className}
      `}
      role="alert"
    >
      <div className="flex items-start gap-3">
        {/* Icon Pill */}
        <div className={`w-8 h-8 rounded-xl ${config.iconBg} flex items-center justify-center shrink-0 shadow-2xs mt-0.5`}>
          <IconComponent className="w-4 h-4" />
        </div>

        {/* Message Content */}
        <div className="flex-1 min-w-0">
          {title && (
            <h4 className="text-xs sm:text-sm font-bold tracking-tight mb-0.5">
              {title}
            </h4>
          )}
          {message && (
            <div className="text-xs sm:text-sm leading-relaxed font-medium">
              {message}
            </div>
          )}
          {children && (
            <div className="text-xs sm:text-sm leading-relaxed font-medium">
              {children}
            </div>
          )}

          {/* Action Link / Button if provided */}
          {action && (
            <div className="mt-3 pt-2.5 border-t border-black/5 flex flex-wrap items-center gap-2">
              {action}
            </div>
          )}
        </div>

        {/* Dismiss Button */}
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className={`p-1 rounded-lg transition-colors shrink-0 ${config.closeBtn}`}
            aria-label="Tutup pesan"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
