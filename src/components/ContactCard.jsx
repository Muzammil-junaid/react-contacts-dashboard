import { MapPin, Mail, Phone, Pencil, Trash2 } from 'lucide-react';
import Avatar from './Avatar.jsx';

/**
 * Individual contact card styled after the reference screenshot with
 * View Profile, Edit, and Delete actions.
 */
export default function ContactCard({ contact, onView, onEdit, onDelete }) {
  return (
    <article className="bg-white rounded-md border border-slate-200/70 shadow-[0_1px_4px_rgba(15,23,42,0.03)] hover:shadow-[0_10px_24px_-10px_rgba(15,23,42,0.14)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col items-center text-center overflow-hidden">
      <div className="w-full px-5 pt-6 pb-4 flex flex-col items-center flex-1">
        <Avatar name={contact.name} avatarUrl={contact.avatar_url} size="lg" />

        <h2 className="mt-4 text-[17px] font-semibold text-slate-800 leading-snug max-w-full truncate">
          {contact.name}
        </h2>

        <div className="mt-2 flex items-center justify-center gap-1.5 text-[13px] text-slate-500 max-w-full">
          <MapPin
            className="h-3.5 w-3.5 text-rose-400 shrink-0"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span className="truncate" title={contact.location}>
            {contact.location}
          </span>
        </div>

        <div className="mt-1 flex items-center justify-center gap-1.5 text-[13px] text-slate-500 max-w-full">
          <Phone
            className="h-3.5 w-3.5 text-emerald-500 shrink-0"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span className="tabular-nums truncate" title={contact.phone}>
            {contact.phone}
          </span>
        </div>

        <div className="mt-1 flex items-center justify-center gap-1.5 text-[12.5px] text-slate-400 max-w-full">
          <Mail
            className="h-3.5 w-3.5 text-slate-400 shrink-0"
            strokeWidth={1.85}
            aria-hidden="true"
          />
          <span className="truncate" title={contact.email}>
            {contact.email}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onView(contact)}
          aria-label={`View profile for ${contact.name}`}
          className="mt-4 inline-flex items-center justify-center px-4 py-1.5 rounded-[4px] border border-sky-500 text-sky-600 hover:bg-sky-500 hover:text-white text-[13px] font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40"
        >
          View Profile
        </button>
      </div>

      <div className="w-full border-t border-slate-100 px-3 py-2 flex items-center justify-center gap-2 bg-slate-50/40">
        <button
          type="button"
          onClick={() => onEdit(contact)}
          aria-label={`Edit ${contact.name}`}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded text-[12.5px] font-medium text-slate-500 hover:text-sky-600 hover:bg-sky-50 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40"
        >
          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          Edit
        </button>

        <span className="h-3.5 w-px bg-slate-200" aria-hidden="true" />

        <button
          type="button"
          onClick={() => onDelete(contact)}
          aria-label={`Delete ${contact.name}`}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded text-[12.5px] font-medium text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/40"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          Delete
        </button>
      </div>
    </article>
  );
}
