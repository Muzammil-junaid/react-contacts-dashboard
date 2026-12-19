import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SAMPLE_CONTACTS,
  filterContacts,
  formatCreatedDate,
  getAvatarTone,
  getInitials,
  normalizeContactPayload,
  sanitizeAvatarUrl,
  validateContactForm,
} from './contactUtils.js';

test('sanitizeAvatarUrl allows safe http/https URLs and relative paths', () => {
  assert.equal(sanitizeAvatarUrl('https://example.com/avatar.png'), 'https://example.com/avatar.png');
  assert.equal(sanitizeAvatarUrl('http://example.com/avatar.jpg'), 'http://example.com/avatar.jpg');
  assert.equal(sanitizeAvatarUrl('/assets/local.png'), '/assets/local.png');
  assert.equal(sanitizeAvatarUrl(''), '');
});

test('sanitizeAvatarUrl blocks unsafe URL schemes', () => {
  assert.equal(sanitizeAvatarUrl('javascript:alert(1)'), '');
  assert.equal(sanitizeAvatarUrl('data:text/html,<script>alert(1)</script>'), '');
  assert.equal(sanitizeAvatarUrl('//evil.example/a.png'), '');
  assert.equal(sanitizeAvatarUrl('not-a-valid-url'), '');
});

test('validateContactForm catches missing required fields and invalid formats', () => {
  const emptyErrors = validateContactForm({});
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.location);

  const badFormatErrors = validateContactForm({
    name: 'A',
    email: 'invalid-email',
    phone: 'abc',
    location: 'X',
    avatar_url: 'javascript:alert(1)',
  });
  assert.ok(badFormatErrors.name);
  assert.ok(badFormatErrors.email);
  assert.ok(badFormatErrors.phone);
  assert.ok(badFormatErrors.location);
  assert.ok(badFormatErrors.avatar_url);
});

test('validateContactForm accepts a complete valid contact', () => {
  const errors = validateContactForm({
    name: 'Elena Brooks',
    email: 'elena.brooks@example.com',
    phone: '(+1)-555-019-2834',
    location: 'Seattle/Washington',
    avatar_url: 'https://example.com/elena.jpg',
  });
  assert.deepEqual(errors, {});
});

test('filterContacts searches name, email, phone, and location case-insensitively', () => {
  assert.equal(filterContacts(SAMPLE_CONTACTS, '').length, SAMPLE_CONTACTS.length);
  assert.equal(filterContacts(SAMPLE_CONTACTS, 'anna').length, 1);
  assert.equal(filterContacts(SAMPLE_CONTACTS, 'ATLANTA').length, 1);
  assert.equal(filterContacts(SAMPLE_CONTACTS, 'candice.gilmore@example.com').length, 1);
  assert.equal(filterContacts(SAMPLE_CONTACTS, '855-5446-150').length, 1);
  assert.equal(filterContacts(SAMPLE_CONTACTS, 'nonexistent-query-xyz').length, 0);
});

test('getInitials extracts clean uppercase initials', () => {
  assert.equal(getInitials('Anna M. Hines'), 'AH');
  assert.equal(getInitials('Elena'), 'EL');
  assert.equal(getInitials('  '), 'C');
});

test('getAvatarTone returns deterministic style object', () => {
  assert.deepEqual(getAvatarTone('Anna M. Hines'), getAvatarTone('Anna M. Hines'));
  assert.ok(getAvatarTone('Martin R. Peters').bg.includes('from-'));
});

test('normalizeContactPayload trims fields and lowercases email', () => {
  const normalized = normalizeContactPayload({
    name: '  Elena Brooks  ',
    email: '  ELENA@EXAMPLE.COM ',
    phone: '  (+1)-555-222-3333  ',
    location: '  Austin/Texas  ',
    avatar_url: 'javascript:alert(1)',
  });
  assert.deepEqual(normalized, {
    name: 'Elena Brooks',
    email: 'elena@example.com',
    phone: '(+1)-555-222-3333',
    location: 'Austin/Texas',
    avatar_url: '',
  });
});

test('formatCreatedDate formats valid ISO dates and guards invalid values', () => {
  assert.equal(formatCreatedDate('2026-11-12T09:30:00.000Z'), 'Nov 12, 2026');
  assert.equal(formatCreatedDate(''), 'Unknown');
  assert.equal(formatCreatedDate('invalid-date'), 'Unknown');
});
