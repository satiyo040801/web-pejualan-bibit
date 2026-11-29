import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { AlertTriangle, Trash2, RotateCcw, Info, X } from 'lucide-react';

const ConfirmContext = createContext(null);

export function useConfirm() {
  const context = useContext(ConfirmContext);
  if (!context) {
    throw new Error('useConfirm must be used within a ConfirmProvider');
  }
  return context;
}

export function ConfirmProvider({ children }) {
  const [dialog, setDialog] = useState(null);

  const confirm = useCallback(({
    title = 'Konfirmasi Tindakan',
    message = 'Apakah Anda yakin ingin melanjutkan tindakan ini?',
    confirmText = 'Ya, Lanjutkan',
    cancelText = 'Batal',
    type = 'warning', // 'danger' | 'warning' | 'info'
  }) => {
    return new Promise((resolve) => {
      setDialog({
        title,
        message,
        confirmText,
        cancelText,
        type,
        resolve,
      });
    });
  }, []);

  const handleConfirm = () => {
    if (dialog?.resolve) {
      dialog.resolve(true);
    }
    setDialog(null);
  };

  const handleCancel = () => {
    if (dialog?.resolve) {
      dialog.resolve(false);
    }
    setDialog(null);
  };

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && dialog) {
        handleCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dialog]);

  return (
    <ConfirmContext.Provider value={{ confirm }}>
      {children}

      {/* Modern Confirmation Modal Backdrop & Dialog */}
      {dialog && (
        <div 
          className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          onClick={handleCancel}
        >
          <div 
            className="bg-white rounded-3xl border border-stone-200/90 shadow-2xl max-w-md w-full p-6 sm:p-7 space-y-5 animate-in zoom-in-95 duration-200 relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Close Icon */}
            <button
              type="button"
              onClick={handleCancel}
              className="absolute top-5 right-5 text-stone-400 hover:text-stone-700 p-1.5 rounded-xl hover:bg-stone-100 transition-colors"
              aria-label="Tutup dialog"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header with Type Icon */}
            <div className="flex items-start gap-4">
              <div 
                className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 shadow-2xs ${
                  dialog.type === 'danger'
                    ? 'bg-rose-100 text-rose-700'
                    : dialog.type === 'warning'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-emerald-100 text-[#1B4D3E]'
                }`}
              >
                {dialog.type === 'danger' ? (
                  <Trash2 className="w-5 h-5" />
                ) : dialog.type === 'warning' ? (
                  <AlertTriangle className="w-5 h-5" />
                ) : (
                  <Info className="w-5 h-5" />
                )}
              </div>

              <div className="flex-1 pr-6">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-stone-900 leading-snug">
                  {dialog.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 mt-1 leading-relaxed">
                  {dialog.message}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-stone-100">
              <button
                type="button"
                onClick={handleCancel}
                className="px-4 py-2.5 rounded-xl border border-stone-200 text-stone-700 hover:bg-stone-100 font-semibold text-xs sm:text-sm transition-all cursor-pointer"
              >
                {dialog.cancelText}
              </button>
              
              <button
                type="button"
                onClick={handleConfirm}
                autoFocus
                className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white shadow-xs transition-all cursor-pointer active:scale-95 ${
                  dialog.type === 'danger'
                    ? 'bg-[#B93826] hover:bg-[#9E2D1D]'
                    : dialog.type === 'warning'
                    ? 'bg-amber-600 hover:bg-amber-700'
                    : 'bg-[#1B4D3E] hover:bg-[#143B2F]'
                }`}
              >
                {dialog.confirmText}
              </button>
            </div>
          </div>
        </div>
      )}
    </ConfirmContext.Provider>
  );
}
