import { useEffect } from 'react';
import { X, Mail, Phone, MapPin, Calendar, Pencil, Trash2 } from 'lucide-react';
import Avatar from './Avatar.jsx';
import { formatCreatedDate } from '../lib/contactUtils.js';

/**
 * Displays full details for a selected contact inside a modal without leaving
 * the single-page dashboard.
 */
export default function ProfileModal({ contact, onClose, onEdit, onDelete }) {
  useEffect(() => {
    if (!contact) {
      return;
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [contact, onClose]);

  if (!contact) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-md bg-white rounded-lg shadow-xl border border-slate-200 overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 id="profile-modal-title" className="text-base font-semibold text-slate-800">
            Contact Profile
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile"
            className="p-1.5 rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-6 pt-7 pb-6 flex flex-col items-center text-center">
          <Avatar name={contact.name} avatarUrl={contact.avatar_url} size="xl" />
          <h3 className="mt-4 text-xl font-semibold text-slate-800">{contact.name}</h3>
          <p className="mt-1 text-sm text-slate-500 flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-rose-400 shrink-0" aria-hidden="true" />
            {contact.location}
          </p>

          <dl className="mt-6 w-full text-left divide-y divide-slate-100 border-t border-b border-slate-100">
            <div className="py-3 flex items-center gap-3">
              <Mail className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <dt className="text-xs text-slate-400">Email</dt>
                <dd className="text-sm text-slate-800 truncate">
                  <a
                    href={`mailto:${contact.email}`}
                    className="hover:text-sky-600 transition-colors"
                  >
                    {contact.email}
                  </a>
                </dd>
              </div>
            </div>

            <div className="py-3 flex items-center gap-3">
              <Phone className="h-4 w-4 text-emerald-500 shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <dt className="text-xs text-slate-400">Phone</dt>
                <dd className="text-sm text-slate-800 tabular-nums">
                  <a
                    href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}
                    className="hover:text-sky-600 transition-colors"
                  >
                    {contact.phone}
                  </a>
                </dd>
              </div>
            </div>

            <div className="py-3 flex items-center gap-3">
              <Calendar className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <dt className="text-xs text-slate-400">Added</dt>
                <dd className="text-sm text-slate-700 tabular-nums">
                  {formatCreatedDate(contact.created_at)}
                </dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="px-6 py-4 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onEdit(contact)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium transition-colors"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              Edit
            </button>

            <button
              type="button"
              onClick={() => onDelete(contact)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-rose-200 bg-white hover:bg-rose-50 text-rose-600 text-sm font-medium transition-colors"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Delete
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-md bg-sky-500 hover:bg-sky-600 text-white text-sm font-medium transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
