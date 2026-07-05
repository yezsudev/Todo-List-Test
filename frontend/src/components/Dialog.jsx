import React, { useEffect } from 'react';

function Dialog({
  cancelLabel = 'Cancel',
  confirmLabel = 'Confirm',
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
    <div className="dialog-backdrop" role="presentation" onClick={onCancel}>
      <div
        aria-modal="true"
        className="dialog"
        role="dialog"
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
      >
        <h2 className="dialog-title">{title}</h2>
        <p className="dialog-description">{description}</p>

        <div className="dialog-actions">
          <button className="secondary" onClick={onCancel} type="button">
            {cancelLabel}
          </button>
          <button className={danger ? 'danger' : ''} onClick={onConfirm} type="button">
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dialog;