/**
 * Pure utility functions for contact validation, URL safety, filtering,
 * and avatar fallback styling. Kept framework-free so they can be unit-tested.
 */

export const SAMPLE_CONTACTS = [
  {
    id: 'demo-1',
    name: 'Anna M. Hines',
    email: 'anna.hines@example.com',
    phone: '(+1)-555-1564-261',
    location: 'Burr Ridge/Illinois',
    avatar_url: '',
    created_at: '2026-11-12T09:30:00.000Z',
  },
  {
    id: 'demo-2',
    name: 'Candice F. Gilmore',
    email: 'candice.gilmore@example.com',
    phone: '(+257)-755-5532-588',
    location: 'Roselle/Illinois',
    avatar_url: '',
    created_at: '2026-11-11T14:15:00.000Z',
  },
  {
    id: 'demo-3',
    name: 'Vanessa R. Davis',
    email: 'vanessa.davis@example.com',
    phone: '(+1)-441-5558-183',
    location: 'Wann/Oklahoma',
    avatar_url: '',
    created_at: '2026-11-10T11:45:00.000Z',
  },
  {
    id: 'demo-4',
    name: 'Judith H. Fritsche',
    email: 'judith.fritsche@example.com',
    phone: '(+57)-305-5579-759',
    location: 'Sullivan/Kentucky',
    avatar_url: '',
    created_at: '2026-11-09T16:20:00.000Z',
  },
  {
    id: 'demo-5',
    name: 'Peter T. Smith',
    email: 'peter.smith@example.com',
    phone: '(+33)-655-5187-93',
    location: 'Yreka/California',
    avatar_url: '',
    created_at: '2026-11-08T10:05:00.000Z',
  },
  {
    id: 'demo-6',
    name: 'Emmanuel J. Delcid',
    email: 'emmanuel.delcid@example.com',
    phone: '(+30)-693-5553-637',
    location: 'Atlanta/Georgia',
    avatar_url: '',
    created_at: '2026-11-07T13:50:00.000Z',
  },
  {
    id: 'demo-7',
    name: 'William J. Cook',
    email: 'william.cook@example.com',
    phone: '(+91)-855-5446-150',
    location: 'Rosenberg/Texas',
    avatar_url: '',
    created_at: '2026-11-06T08:40:00.000Z',
  },
  {
    id: 'demo-8',
    name: 'Martin R. Peters',
    email: 'martin.peters@example.com',
    phone: '(+61)-455-5943-13',
    location: 'Youngstown/Ohio',
    avatar_url: '',
    created_at: '2026-11-05T17:10:00.000Z',
  },
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+()0-9\s.-]{7,28}$/;

/**
 * Allows only safe http/https URLs or root-relative local asset paths.
 * Blocks javascript:, data:, and vbscript: schemes to prevent XSS.
 */
export function sanitizeAvatarUrl(rawUrl) {
  if (typeof rawUrl !== 'string') {
    return '';
  }

  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return '';
  }

  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.href;
    }
    return '';
  } catch {
    return '';
  }
}

/**
 * Validates Add/Edit Contact form fields and returns an errors map.
 */
export function validateContactForm(values) {
  const errors = {};
  const name = (values.name || '').trim();
  const email = (values.email || '').trim();
  const phone = (values.phone || '').trim();
  const location = (values.location || '').trim();
  const avatarUrl = (values.avatar_url || '').trim();

  if (!name) {
    errors.name = 'Full name is required.';
  } else if (name.length < 2) {
    errors.name = 'Full name must be at least 2 characters.';
  } else if (name.length > 80) {
    errors.name = 'Full name must be 80 characters or fewer.';
  }

  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!phone) {
    errors.phone = 'Phone number is required.';
  } else if (!PHONE_REGEX.test(phone)) {
    errors.phone = 'Please enter a valid phone number.';
  }

  if (!location) {
    errors.location = 'Location is required.';
  } else if (location.length < 2) {
    errors.location = 'Location must be at least 2 characters.';
  } else if (location.length > 80) {
    errors.location = 'Location must be 80 characters or fewer.';
  }

  if (avatarUrl && !sanitizeAvatarUrl(avatarUrl)) {
    errors.avatar_url = 'Avatar URL must start with https://, http://, or /.';
  }

  return errors;
}

/**
 * Filters contacts dynamically by name, email, phone, or location.
 */
export function filterContacts(contacts, query) {
  if (!Array.isArray(contacts)) {
    return [];
  }

  const normalized = (query || '').trim().toLowerCase();
  if (!normalized) {
    return contacts;
  }

  return contacts.filter((contact) => {
    const haystack = [
      contact.name,
      contact.email,
      contact.phone,
      contact.location,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalized);
  });
}

/**
 * Derives up to two uppercase initials for a contact avatar fallback.
 */
export function getInitials(name) {
  if (typeof name !== 'string' || !name.trim()) {
    return 'C';
  }

  const parts = name
    .trim()
    .split(/\s+/)
    .filter((part) => /^[a-zA-Z0-9]/.test(part));

  if (parts.length === 0) {
    return 'C';
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const AVATAR_TONES = [
  { bg: 'from-slate-700 to-slate-500', text: 'text-white', ring: 'ring-slate-100' },
  { bg: 'from-teal-700 to-emerald-600', text: 'text-white', ring: 'ring-emerald-50' },
  { bg: 'from-stone-600 to-amber-700', text: 'text-white', ring: 'ring-amber-50' },
  { bg: 'from-sky-700 to-cyan-600', text: 'text-white', ring: 'ring-sky-50' },
  { bg: 'from-slate-600 to-sky-700', text: 'text-white', ring: 'ring-sky-50' },
  { bg: 'from-rose-700 to-orange-600', text: 'text-white', ring: 'ring-rose-50' },
  { bg: 'from-cyan-800 to-slate-600', text: 'text-white', ring: 'ring-cyan-50' },
  { bg: 'from-zinc-700 to-stone-500', text: 'text-white', ring: 'ring-stone-100' },
];

/**
 * Picks a deterministic, refined portrait fallback tone based on the contact's name.
 */
export function getAvatarTone(name) {
  const safe = typeof name === 'string' ? name : '';
  let hash = 0;
  for (let i = 0; i < safe.length; i += 1) {
    hash = (hash * 31 + safe.charCodeAt(i)) % 100000;
  }
  return AVATAR_TONES[Math.abs(hash) % AVATAR_TONES.length];
}

/**
 * Formats an ISO timestamp for display inside the Contact Profile modal.
 */
export function formatCreatedDate(isoDate) {
  if (!isoDate) {
    return 'Unknown';
  }
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return 'Unknown';
  }
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Prepares sanitized contact payload for database insert/update.
 */
export function normalizeContactPayload(values) {
  return {
    name: (values.name || '').trim(),
    email: (values.email || '').trim().toLowerCase(),
    phone: (values.phone || '').trim(),
    location: (values.location || '').trim(),
    avatar_url: sanitizeAvatarUrl(values.avatar_url),
  };
}
