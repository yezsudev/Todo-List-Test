import React, { useEffect } from 'react';

function Dialog({
  cancelLabel = 'Hủy',
  confirmLabel = 'Xác nhận',
  danger = false,
  description,
  open,
  title,
  onCancel,
  onConfirm
}) {
  useEffect(() => {
    if (!open) {
      return undefined;
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onCancel();
      }
    }

    window.addEventListener('keydown', handleKeyDown);

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onCancel]);

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm" role="presentation" onClick={onCancel}>
      <div
        aria-modal="true"
        className="w-full max-w-md card p-6 shadow-2xl"
        role="dialog"
        aria-label={title}
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start gap-3">
          <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${danger ? 'bg-rose-100 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300' : 'bg-brand-100 text-brand-700'}`}>
            <span className="material-symbols-outlined text-[22px]">{danger ? 'warning' : 'info'}</span>
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold tracking-tight text-strong">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            className="btn-neutral"
            onClick={onCancel}
            type="button"
          >
            {cancelLabel}
          </button>
          <button
            className={
              danger
                ? 'btn-danger'
                : 'btn-primary'
            }
            onClick={onConfirm}
            type="button"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dialog;