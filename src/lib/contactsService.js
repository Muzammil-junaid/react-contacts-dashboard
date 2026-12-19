import { isSupabaseConfigured, supabase } from './supabase.js';
import { SAMPLE_CONTACTS, normalizeContactPayload } from './contactUtils.js';

const TABLE_NAME = 'contacts';
const SELECT_COLUMNS = 'id, name, email, phone, location, avatar_url, created_at';

/**
 * In-memory list used ONLY when VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
 * are not yet configured in `.env`. Once real Supabase credentials are added,
 * every operation executes strictly against Supabase PostgreSQL.
 */
let previewRecords = [...SAMPLE_CONTACTS];

function generatePreviewId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `preview-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
}

function formatSupabaseError(error, fallbackMessage) {
  if (!error) {
    return fallbackMessage;
  }
  const message = error.message || fallbackMessage;
  if (message.includes('relation') && message.includes('does not exist')) {
    return 'The "contacts" table does not exist in Supabase yet. Run supabase/setup.sql in the Supabase SQL Editor.';
  }
  if (message.toLowerCase().includes('row-level security')) {
    return 'Supabase blocked this action due to Row Level Security. Verify the policies from supabase/setup.sql.';
  }
  return message;
}

/**
 * Fetch all contacts ordered newest first.
 */
export async function fetchContacts() {
  if (!isSupabaseConfigured || !supabase) {
    return {
      data: [...previewRecords],
      error: null,
      mode: 'preview',
    };
  }

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .select(SELECT_COLUMNS)
    .order('created_at', { ascending: false });

  if (error) {
    return {
      data: [],
      error: formatSupabaseError(error, 'Failed to load contacts from Supabase.'),
      mode: 'supabase',
    };
  }

  return {
    data: Array.isArray(data) ? data : [],
    error: null,
    mode: 'supabase',
  };
}

/**
 * Insert a new contact record.
 */
export async function createContact(formValues) {
  const payload = normalizeContactPayload(formValues);

  if (!isSupabaseConfigured || !supabase) {
    const newRecord = {
      id: generatePreviewId(),
      ...payload,
      created_at: new Date().toISOString(),
    };
    previewRecords = [newRecord, ...previewRecords];
    return {
      data: newRecord,
      error: null,
      mode: 'preview',
    };
  }

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .insert([payload])
    .select(SELECT_COLUMNS)
    .single();

  if (error) {
    return {
      data: null,
      error: formatSupabaseError(error, 'Failed to add contact to Supabase.'),
      mode: 'supabase',
    };
  }

  return {
    data,
    error: null,
    mode: 'supabase',
  };
}

/**
 * Update an existing contact record by UUID.
 */
export async function updateContact(id, formValues) {
  const payload = normalizeContactPayload(formValues);

  if (!isSupabaseConfigured || !supabase) {
    let updatedRecord = null;
    previewRecords = previewRecords.map((item) => {
      if (item.id === id) {
        updatedRecord = { ...item, ...payload };
        return updatedRecord;
      }
      return item;
    });

    if (!updatedRecord) {
      return {
        data: null,
        error: 'Contact could not be found.',
        mode: 'preview',
      };
    }

    return {
      data: updatedRecord,
      error: null,
      mode: 'preview',
    };
  }

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .update(payload)
    .eq('id', id)
    .select(SELECT_COLUMNS)
    .single();

  if (error) {
    return {
      data: null,
      error: formatSupabaseError(error, 'Failed to update contact in Supabase.'),
      mode: 'supabase',
    };
  }

  return {
    data,
    error: null,
    mode: 'supabase',
  };
}

/**
 * Delete a contact record by UUID.
 */
export async function deleteContact(id) {
  if (!isSupabaseConfigured || !supabase) {
    previewRecords = previewRecords.filter((item) => item.id !== id);
    return {
      error: null,
      mode: 'preview',
    };
  }

  const { error } = await supabase.from(TABLE_NAME).delete().eq('id', id);

  if (error) {
    return {
      error: formatSupabaseError(error, 'Failed to delete contact from Supabase.'),
      mode: 'supabase',
    };
  }

  return {
    error: null,
    mode: 'supabase',
  };
}

/**
 * Restores the sample contacts list (only available when running without Supabase env vars).
 */
export function resetPreviewContacts() {
  previewRecords = [...SAMPLE_CONTACTS];
  return [...previewRecords];
}
