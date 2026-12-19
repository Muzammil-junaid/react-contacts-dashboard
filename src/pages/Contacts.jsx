import { useEffect, useMemo, useState } from 'react';
import { ChevronRight, Database, X } from 'lucide-react';
import Sidebar from '../components/Sidebar.jsx';
import Header from '../components/Header.jsx';
import ContactList from '../components/ContactList.jsx';
import ContactForm from '../components/ContactForm.jsx';
import ProfileModal from '../components/ProfileModal.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import {
  fetchContacts,
  createContact,
  updateContact,
  deleteContact,
  resetPreviewContacts,
} from '../lib/contactsService.js';
import { filterContacts } from '../lib/contactUtils.js';
import { isSupabaseConfigured } from '../lib/supabase.js';

/**
 * Main single-page Contacts Dashboard combining the sidebar navigation,
 * header search, responsive contact grid, and full CRUD modals.
 */
export default function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [dataMode, setDataMode] = useState(isSupabaseConfigured ? 'supabase' : 'preview');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  const [viewingContact, setViewingContact] = useState(null);
  const [deletingContact, setDeletingContact] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const [showSetupNotice, setShowSetupNotice] = useState(!isSupabaseConfigured);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'info') => {
    setToast({ message, type, id: Date.now() });
  };

  useEffect(() => {
    if (!toast) {
      return;
    }
    const timer = window.setTimeout(() => setToast(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const loadContacts = async () => {
    setIsLoading(true);
    setLoadError('');
    try {
      const result = await fetchContacts();
      setDataMode(result.mode);
      if (result.error) {
        setLoadError(result.error);
        setContacts([]);
      } else {
        setContacts(result.data);
      }
    } catch (err) {
      setLoadError(err?.message || 'An unexpected error occurred while fetching contacts.');
      setContacts([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadContacts();
  }, []);

  const filteredContacts = useMemo(
    () => filterContacts(contacts, searchQuery),
    [contacts, searchQuery],
  );

  const handleOpenAdd = () => {
    setEditingContact(null);
    setFormError('');
    setIsFormOpen(true);
  };

  const handleOpenEdit = (contact) => {
    setViewingContact(null);
    setEditingContact(contact);
    setFormError('');
    setIsFormOpen(true);
  };

  const handleRequestDelete = (contact) => {
    setViewingContact(null);
    setDeletingContact(contact);
  };

  const handleSaveContact = async (formValues) => {
    if (isSubmitting) {
      return;
    }
    setIsSubmitting(true);
    setFormError('');

    try {
      if (editingContact) {
        const result = await updateContact(editingContact.id, formValues);
        if (result.error) {
          setFormError(result.error);
          return;
        }
        setContacts((prev) =>
          prev.map((item) => (item.id === editingContact.id ? result.data : item)),
        );
        setIsFormOpen(false);
        setEditingContact(null);
        showToast(`${result.data.name} updated.`, 'success');
      } else {
        const result = await createContact(formValues);
        if (result.error) {
          setFormError(result.error);
          return;
        }
        setContacts((prev) => [result.data, ...prev]);
        setIsFormOpen(false);
        showToast(`${result.data.name} added to contacts.`, 'success');
      }
    } catch (err) {
      setFormError(err?.message || 'Unable to save contact. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmDelete = async (contact) => {
    if (isDeleting || !contact) {
      return;
    }
    setIsDeleting(true);
    try {
      const result = await deleteContact(contact.id);
      if (result.error) {
        showToast(result.error, 'error');
        return;
      }
      setContacts((prev) => prev.filter((item) => item.id !== contact.id));
      setDeletingContact(null);
      showToast(`${contact.name} removed.`, 'success');
    } catch (err) {
      showToast(err?.message || 'Unable to delete contact. Please try again.', 'error');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleRestoreSamples = () => {
    const restored = resetPreviewContacts();
    setContacts(restored);
    showToast('Sample preview contacts restored.', 'info');
  };

  const handleSidebarSelect = (item) => {
    if (item.id === 'contacts') {
      return;
    }
    showToast(`This single-page dashboard currently focuses on Contacts (${item.label} is a placeholder link).`, 'info');
  };

  return (
    <div className="min-h-screen flex bg-[#F4F6FA]">
      <Sidebar
        activeItem="contacts"
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onSelectItem={handleSidebarSelect}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <Header
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onClearSearch={() => setSearchQuery('')}
          onAddContact={handleOpenAdd}
          onOpenSidebar={() => setIsSidebarOpen(true)}
        />

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <div className="flex items-baseline gap-3">
              <h1 className="text-[20px] font-semibold tracking-tight text-slate-800">
                Contacts
              </h1>
              {!isLoading && !loadError && (
                <span className="text-[13px] text-slate-400 tabular-nums">
                  {searchQuery.trim()
                    ? `${filteredContacts.length} of ${contacts.length}`
                    : `${contacts.length} total`}
                </span>
              )}
            </div>

            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px]">
              <span className="text-slate-500">Apps</span>
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <span className="text-slate-600 font-medium">Contacts</span>
            </nav>
          </div>

          {dataMode === 'preview' && showSetupNotice && (
            <div className="mb-4 flex items-center justify-between gap-3 rounded-md bg-sky-50/75 border border-sky-200/70 px-3.5 py-2 text-[12.5px] text-slate-600">
              <div className="flex items-center gap-2 min-w-0">
                <Database className="h-3.5 w-3.5 text-sky-600 shrink-0" aria-hidden="true" />
                <p className="leading-snug">
                  <span className="font-semibold text-slate-800">Preview mode:</span>{' '}
                  Add{' '}
                  <code className="font-mono text-[11.5px] text-slate-700 bg-white/80 px-1 rounded">
                    VITE_SUPABASE_URL
                  </code>{' '}
                  &amp;{' '}
                  <code className="font-mono text-[11.5px] text-slate-700 bg-white/80 px-1 rounded">
                    VITE_SUPABASE_ANON_KEY
                  </code>{' '}
                  to <code className="font-mono text-[11.5px] text-slate-700 bg-white/80 px-1 rounded">.env</code> to connect live Supabase.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowSetupNotice(false)}
                aria-label="Dismiss preview mode notice"
                className="p-1 rounded text-slate-400 hover:text-slate-700 shrink-0"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          <ContactList
            contacts={filteredContacts}
            totalCount={contacts.length}
            isLoading={isLoading}
            error={loadError}
            searchQuery={searchQuery}
            mode={dataMode}
            onView={setViewingContact}
            onEdit={handleOpenEdit}
            onDelete={handleRequestDelete}
            onRetry={loadContacts}
            onClearSearch={() => setSearchQuery('')}
            onAddContact={handleOpenAdd}
            onRestoreSamples={handleRestoreSamples}
          />
        </main>
      </div>

      <ContactForm
        isOpen={isFormOpen}
        initialContact={editingContact}
        isSubmitting={isSubmitting}
        serverError={formError}
        onClose={() => {
          setIsFormOpen(false);
          setEditingContact(null);
          setFormError('');
        }}
        onSubmit={handleSaveContact}
      />

      <ProfileModal
        contact={viewingContact}
        onClose={() => setViewingContact(null)}
        onEdit={handleOpenEdit}
        onDelete={handleRequestDelete}
      />

      <ConfirmDialog
        contact={deletingContact}
        isDeleting={isDeleting}
        onCancel={() => setDeletingContact(null)}
        onConfirm={handleConfirmDelete}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 right-5 z-50 max-w-sm px-4 py-3 rounded-md shadow-lg border text-[13.5px] font-medium flex items-center gap-3 ${
            toast.type === 'error'
              ? 'bg-rose-600 text-white border-rose-700'
              : toast.type === 'success'
                ? 'bg-slate-900 text-white border-slate-800'
                : 'bg-white text-slate-700 border-slate-200'
          }`}
        >
          <span>{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="opacity-75 hover:opacity-100 shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
