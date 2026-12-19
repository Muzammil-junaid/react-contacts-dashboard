import { Menu, Search, Plus, X } from 'lucide-react';

/**
 * Sticky top header containing the mobile sidebar toggle, live contact search,
 * and the primary Add Contact action.
 */
export default function Header({
  searchQuery,
  onSearchChange,
  onClearSearch,
  onAddContact,
  onOpenSidebar,
}) {
  return (
    <header className="sticky top-0 z-20 h-16 bg-white border-b border-slate-200/80 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 sm:gap-6">
      <div className="flex items-center gap-3 flex-1 min-w-0 max-w-md">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="Open navigation menu"
          className="p-2 -ml-1.5 rounded-md text-slate-600 hover:bg-slate-100 hover:text-slate-900 lg:hidden shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="relative flex-1 min-w-0">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search contacts..."
            aria-label="Search contacts by name, email, phone, or location"
            className="w-full h-9 pl-9 pr-8 rounded-md bg-slate-50 border border-slate-200 text-[13.5px] text-slate-800 placeholder:text-slate-400 transition-colors focus:bg-white focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={onClearSearch}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded text-slate-400 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center shrink-0">
        <button
          type="button"
          onClick={onAddContact}
          className="inline-flex items-center gap-1.5 h-9 px-3.5 sm:px-4 rounded-md bg-sky-500 hover:bg-sky-600 active:bg-sky-700 text-white text-[13.5px] font-medium shadow-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40 focus-visible:ring-offset-1"
        >
          <Plus className="h-4 w-4" strokeWidth={2.3} aria-hidden="true" />
          <span className="hidden sm:inline">Add Contact</span>
          <span className="sm:hidden">Add</span>
        </button>
      </div>
    </header>
  );
}
