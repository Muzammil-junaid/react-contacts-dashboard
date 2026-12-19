import { useEffect, useState } from 'react';
import { X, Loader2 } from 'lucide-react';
import Avatar from './Avatar.jsx';
import { validateContactForm } from '../lib/contactUtils.js';

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  location: '',
  avatar_url: '',
};

/**
 * Reusable modal form for both creating a new contact and editing an existing one.
 */
export default function ContactForm({
  isOpen,
  initialContact,
  isSubmitting,
  serverError,
  onClose,
  onSubmit,
}) {
  const isEditMode = Boolean(initialContact);
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    if (initialContact) {
      setValues({
        name: initialContact.name || '',
        email: initialContact.email || '',
        phone: initialContact.phone || '',
        location: initialContact.location || '',
        avatar_url: initialContact.avatar_url || '',
      });
    } else {
      setValues(EMPTY_FORM);
    }
    setErrors({});
  }, [isOpen, initialContact]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !isSubmitting) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isSubmitting, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleChange = (field) => (event) => {
    const nextValue = event.target.value;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmit(values);
  };

  const inputClass = (hasError) =>
    `w-full h-10 px-3 rounded-md border text-sm text-slate-800 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20'
        : 'border-slate-200 bg-white focus:border-sky-500 focus:ring-sky-500/20'
    }`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-[1px]"
      onClick={() => {
        if (!isSubmitting) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-form-title"
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-lg bg-white rounded-lg shadow-xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col"
      >
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2
            id="contact-form-title"
            className="text-lg font-semibold text-slate-800"
          >
            {isEditMode ? 'Edit Contact' : 'Add Contact'}
          </h2>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            aria-label="Close form"
            className="p-1.5 rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="overflow-y-auto px-6 py-5 space-y-4">
          <div className="flex items-center gap-4 pb-2">
            <Avatar name={values.name || 'New Contact'} avatarUrl={values.avatar_url} size="md" />
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-700 truncate">
                {values.name.trim() || 'Avatar preview'}
              </p>
              <p className="text-xs text-slate-400">
                Leave Avatar URL empty to use an initials avatar.
              </p>
            </div>
          </div>

          {serverError && (
            <div
              role="alert"
              className="rounded-md bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-sm text-rose-700"
            >
              {serverError}
            </div>
          )}

          <div>
            <label
              htmlFor="contact-name"
              className="block text-[13px] font-medium text-slate-700 mb-1"
            >
              Full Name <span className="text-rose-500">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              value={values.name}
              onChange={handleChange('name')}
              placeholder="e.g. Anna M. Hines"
              className={inputClass(Boolean(errors.name))}
              autoFocus
            />
            {errors.name && (
              <p role="alert" className="mt-1 text-xs text-rose-600">
                {errors.name}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contact-email"
                className="block text-[13px] font-medium text-slate-700 mb-1"
              >
                Email Address <span className="text-rose-500">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange('email')}
                placeholder="name@example.com"
                className={inputClass(Boolean(errors.email))}
              />
              {errors.email && (
                <p role="alert" className="mt-1 text-xs text-rose-600">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-phone"
                className="block text-[13px] font-medium text-slate-700 mb-1"
              >
                Phone Number <span className="text-rose-500">*</span>
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                value={values.phone}
                onChange={handleChange('phone')}
                placeholder="(+1)-555-123-4567"
                className={inputClass(Boolean(errors.phone))}
              />
              {errors.phone && (
                <p role="alert" className="mt-1 text-xs text-rose-600">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-location"
              className="block text-[13px] font-medium text-slate-700 mb-1"
            >
              Location <span className="text-rose-500">*</span>
            </label>
            <input
              id="contact-location"
              name="location"
              type="text"
              value={values.location}
              onChange={handleChange('location')}
              placeholder="City/State (e.g. Atlanta/Georgia)"
              className={inputClass(Boolean(errors.location))}
            />
            {errors.location && (
              <p role="alert" className="mt-1 text-xs text-rose-600">
                {errors.location}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-avatar-url"
              className="block text-[13px] font-medium text-slate-700 mb-1"
            >
              Avatar URL <span className="text-slate-400 font-normal">(optional)</span>
            </label>
            <input
              id="contact-avatar-url"
              name="avatar_url"
              type="url"
              value={values.avatar_url}
              onChange={handleChange('avatar_url')}
              placeholder="https://example.com/photo.jpg"
              className={inputClass(Boolean(errors.avatar_url))}
            />
            {errors.avatar_url && (
              <p role="alert" className="mt-1 text-xs text-rose-600">
                {errors.avatar_url}
              </p>
            )}
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2.5">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={onClose}
              className="px-4 py-2 rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50 text-sm font-medium transition-colors disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-sky-500 hover:bg-sky-600 text-white text-sm font-medium transition-colors disabled:opacity-60"
            >
              {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              {isEditMode ? 'Save Changes' : 'Add Contact'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
