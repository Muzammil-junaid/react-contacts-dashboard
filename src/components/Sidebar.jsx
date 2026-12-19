import {
  ShoppingBag,
  MessageSquare,
  Mail,
  Calendar,
  CheckSquare,
  Smile,
  ContactRound,
  FileText,
  Layers,
  Lock,
  Gift,
  ChevronDown,
  X,
} from 'lucide-react';

const NAV_GROUPS = [
  {
    heading: 'Apps',
    items: [
      { id: 'ecommerce', label: 'Ecommerce', icon: ShoppingBag, hasChevron: true },
      { id: 'chat', label: 'Chat', icon: MessageSquare },
      { id: 'email', label: 'Email', icon: Mail },
      { id: 'calendar', label: 'Calendar', icon: Calendar, hasChevron: true },
      { id: 'todo', label: 'Todo', icon: CheckSquare },
      { id: 'social', label: 'Social', icon: Smile },
      { id: 'contacts', label: 'Contacts', icon: ContactRound },
      { id: 'invoices', label: 'Invoices', icon: FileText, hasChevron: true },
    ],
  },
  {
    heading: 'Custom',
    items: [
      { id: 'pages', label: 'Pages', icon: Layers, hasChevron: true },
      { id: 'authentication', label: 'Authentication', icon: Lock, hasChevron: true },
      { id: 'widgets', label: 'Widgets', icon: Gift },
    ],
  },
];

/**
 * Left navigation sidebar matching the reference dashboard layout.
 * Collapses into a slide-over drawer on mobile and tablet screens.
 */
export default function Sidebar({
  activeItem = 'contacts',
  isOpen,
  onClose,
  onSelectItem,
}) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/35 backdrop-blur-[1px] lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Primary sidebar"
        className={`fixed inset-y-0 left-0 z-40 w-60 bg-white border-r border-slate-200/80 flex flex-col transition-transform duration-200 ease-out lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          isOpen ? 'translate-x-0 shadow-xl' : '-translate-x-full'
        }`}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-slate-100 lg:border-b-0">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-sky-500 text-white flex items-center justify-center shadow-xs">
              <ContactRound className="h-4 w-4" strokeWidth={2.2} />
            </div>
            <span className="font-semibold text-[15px] tracking-tight text-slate-800 whitespace-nowrap">
              ContactHub
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-700 lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav
          aria-label="Dashboard navigation"
          className="flex-1 overflow-y-auto px-3 py-4 space-y-6"
        >
          {NAV_GROUPS.map((group) => (
            <div key={group.heading}>
              <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400">
                {group.heading}
              </p>

              <ul className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = item.id === activeItem;

                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => {
                          onSelectItem(item);
                          onClose();
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2.5 text-[14px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40 ${
                          isActive
                            ? 'sidebar-active-gradient text-slate-900 font-semibold -mx-3 px-6 w-[calc(100%+1.5rem)] rounded-none'
                            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800 font-medium rounded-md'
                        }`}
                      >
                        <span className="flex items-center gap-3 min-w-0">
                          <Icon
                            className={`h-[18px] w-[18px] shrink-0 ${
                              isActive ? 'text-sky-500' : 'text-slate-400'
                            }`}
                            strokeWidth={isActive ? 2.1 : 1.75}
                          />
                          <span className="truncate">{item.label}</span>
                        </span>

                        {item.hasChevron && (
                          <ChevronDown
                            className="h-4 w-4 text-slate-400 shrink-0"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

          <div className="pt-1">
            <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400">
              Components
            </p>
          </div>
        </nav>
      </aside>
    </>
  );
}
