import { AlertCircle, SearchX, Users, RotateCcw, Plus } from 'lucide-react';
import ContactCard from './ContactCard.jsx';

function ContactCardSkeleton() {
  return (
    <div
      className="bg-white rounded-md border border-slate-200/70 px-5 pt-7 pb-5 flex flex-col items-center animate-pulse"
      aria-hidden="true"
    >
      <div className="h-24 w-24 rounded-full bg-slate-200/80" />
      <div className="mt-5 h-5 w-32 rounded bg-slate-200/80" />
      <div className="mt-3 h-3.5 w-28 rounded bg-slate-100" />
      <div className="mt-2 h-3.5 w-36 rounded bg-slate-100" />
      <div className="mt-2 h-3 w-40 rounded bg-slate-100" />
      <div className="mt-5 h-8 w-24 rounded bg-slate-200/70" />
      <div className="mt-6 pt-3 w-full border-t border-slate-100 flex justify-center gap-6">
        <div className="h-3.5 w-10 rounded bg-slate-100" />
        <div className="h-3.5 w-12 rounded bg-slate-100" />
      </div>
    </div>
  );
}

/**
 * Responsive contact card grid with dedicated loading, error, empty database,
 * and no-search-results states.
 */
export default function ContactList({
  contacts,
  totalCount,
  isLoading,
  error,
  searchQuery,
  mode,
  onView,
  onEdit,
  onDelete,
  onRetry,
  onClearSearch,
  onAddContact,
  onRestoreSamples,
}) {
  if (isLoading) {
    return (
      <div
        role="status"
        aria-label="Loading contacts"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {Array.from({ length: 8 }).map((_, index) => (
          <ContactCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div
        role="alert"
        className="bg-white rounded-md border border-rose-200/80 px-6 py-12 text-center max-w-lg mx-auto"
      >
        <div className="mx-auto h-12 w-12 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center">
          <AlertCircle className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-base font-semibold text-slate-800">
          Could not load contacts
        </h2>
        <p className="mt-2 text-sm text-slate-500 leading-relaxed">{error}</p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-md bg-sky-500 hover:bg-sky-600 text-white text-sm font-medium transition-colors"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Retry
        </button>
      </div>
    );
  }

  if (totalCount === 0) {
    return (
      <div className="bg-white rounded-md border border-slate-200/80 px-6 py-14 text-center max-w-lg mx-auto">
        <div className="mx-auto h-12 w-12 rounded-full bg-sky-50 text-sky-500 flex items-center justify-center">
          <Users className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-base font-semibold text-slate-800">
          No contacts yet
        </h2>
        <p className="mt-2 text-sm text-slate-500 leading-relaxed">
          Your directory is empty. Add your first contact to get started.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onAddContact}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-sky-500 hover:bg-sky-600 text-white text-sm font-medium transition-colors"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add First Contact
          </button>

          {mode === 'preview' && (
            <button
              type="button"
              onClick={onRestoreSamples}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50 text-sm font-medium transition-colors"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Restore Sample Contacts
            </button>
          )}
        </div>
      </div>
    );
  }

  if (contacts.length === 0) {
    return (
      <div className="bg-white rounded-md border border-slate-200/80 px-6 py-14 text-center max-w-lg mx-auto">
        <div className="mx-auto h-12 w-12 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center">
          <SearchX className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-base font-semibold text-slate-800">
          No matching contacts
        </h2>
        <p className="mt-2 text-sm text-slate-500 leading-relaxed">
          No contacts matched{' '}
          <span className="font-medium text-slate-700">&ldquo;{searchQuery}&rdquo;</span>. Try
          searching by name, email, phone number, or location.
        </p>
        <button
          type="button"
          onClick={onClearSearch}
          className="mt-5 inline-flex items-center justify-center px-4 py-2 rounded-md border border-sky-500 text-sky-600 hover:bg-sky-500 hover:text-white text-sm font-medium transition-colors"
        >
          Clear search
        </button>
      </div>
    );
  }

  return (
    <div
      data-testid="contacts-grid"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
    >
      {contacts.map((contact) => (
        <ContactCard
          key={contact.id}
          contact={contact}
          onView={onView}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
