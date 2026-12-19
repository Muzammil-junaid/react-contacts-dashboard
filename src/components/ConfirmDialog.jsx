import { useEffect } from 'react';
import { Trash2, Loader2 } from 'lucide-react';

/**
 * Confirmation dialog displayed before deleting a contact record.
 */
export default function ConfirmDialog({
  contact,
  isDeleting,
  onCancel,
  onConfirm,
}) {
  useEffect(() => {
    if (!contact) {
      return;
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !isDeleting) {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [contact, isDeleting, onCancel]);

  if (!contact) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-[1px]"
      onClick={() => {
        if (!isDeleting) {
          onCancel();
        }
      }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-dialog-title"
        aria-describedby="delete-dialog-description"
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-sm bg-white rounded-lg shadow-xl border border-slate-200 p-6"
      >
        <div className="h-11 w-11 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center">
          <Trash2 className="h-5 w-5" aria-hidden="true" />
        </div>

        <h2
          id="delete-dialog-title"
          className="mt-4 text-base font-semibold text-slate-800"
        >
          Delete Contact
        </h2>
        <p
          id="delete-dialog-description"
          className="mt-2 text-sm text-slate-500 leading-relaxed"
        >
          Are you sure you want to remove{' '}
          <span className="font-semibold text-slate-700">{contact.name}</span>? This action
          cannot be undone.
        </p>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            disabled={isDeleting}
            onClick={onCancel}
            className="px-4 py-2 rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50 text-sm font-medium transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={isDeleting}
            onClick={() => onConfirm(contact)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-rose-600 hover:bg-rose-700 text-white text-sm font-medium transition-colors disabled:opacity-60"
          >
            {isDeleting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
            Delete Contact
          </button>
        </div>
      </div>
    </div>
  );
}
