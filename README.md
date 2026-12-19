# Contacts Dashboard (React + Supabase)

A responsive, single-page Contacts Management Dashboard built with **React**, **Vite**, **JavaScript (ES6+)**, **Tailwind CSS**, **Lucide React**, and **Supabase**.

## 1. Project Overview

This project recreates a clean admin-panel Contacts directory designed for a university Web Technologies assignment. It includes:

- Responsive left sidebar navigation with a collapsible mobile drawer
- Live search across contact **name**, **email**, **phone number**, and **location**
- Responsive 4-column card grid (adapts to tablet and mobile screens)
- Full **Create, Read, Update, Delete (CRUD)** operations connected to Supabase
- Profile detail modal, Add/Edit modal with client-side validation, and delete confirmation dialog
- Graceful fallback initials avatars when profile image URLs are empty or fail to load
- Explicit **Preview mode** using sample data only when `.env` Supabase credentials are not configured yet

## 2. Technologies Used

- **React 19** (functional components, `useState`, `useEffect`, `useMemo`)
- **Vite** (development server and production bundler)
- **JavaScript (ES6+)**
- **Tailwind CSS v4**
- **Supabase (`@supabase/supabase-js`)**
- **Lucide React** (icons)

## 3. Project Structure

```text
├── supabase/
│   └── setup.sql                 # SQL schema, RLS demo policies, and sample seed rows
├── src/
│   ├── components/
│   │   ├── Avatar.jsx            # Profile photo with initials fallback
│   │   ├── ConfirmDialog.jsx     # Delete confirmation modal
│   │   ├── ContactCard.jsx       # Individual contact card
│   │   ├── ContactForm.jsx       # Reusable Add / Edit contact form modal
│   │   ├── ContactList.jsx       # Responsive grid + loading, error, empty states
│   │   ├── Header.jsx            # Search bar, mobile menu toggle, Add Contact button
│   │   ├── ProfileModal.jsx      # Full contact detail modal
│   │   └── Sidebar.jsx           # Left navigation sidebar
│   ├── lib/
│   │   ├── contactUtils.js       # Pure validation, URL safety, search & avatar helpers
│   │   ├── contactsService.js    # Supabase CRUD queries (plus unconfigured preview fallback)
│   │   └── supabase.js           # Supabase client initialization
│   ├── pages/
│   │   └── Contacts.jsx          # Main dashboard page
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
└── README.md
```

## 4. Installation Instructions

Clone or download the project, then install dependencies:

```bash
npm install
```

## 5. How to Run the Project

Start the Vite development server:

```bash
npm run dev
```

Open your browser to `http://localhost:3000`.

To build a production bundle:

```bash
npm run build
```

## 6. Create a Supabase Project

1. Visit [supabase.com](https://supabase.com) and sign in.
2. Click **New project**.
3. Choose an organization, enter a project name (e.g. `contacts-dashboard`), create a database password, and pick the closest region.
4. Wait 1–2 minutes for the project to finish provisioning.

## 7. Create the `contacts` Table & Run SQL Setup

1. Open your Supabase project dashboard.
2. In the left sidebar, go to **SQL Editor** → **New query**.
3. Open `supabase/setup.sql` from this repository and copy its full contents.
4. Paste the SQL into the editor and click **Run**.

This creates the `public.contacts` table with:

| Column | Type | Notes |
|---|---|---|
| `id` | `UUID` | Primary key, auto-generated with `gen_random_uuid()` |
| `name` | `TEXT` | Required contact full name |
| `email` | `TEXT` | Required email address |
| `phone` | `TEXT` | Required phone number |
| `location` | `TEXT` | Required city/state string |
| `avatar_url` | `TEXT` | Optional image URL (defaults to empty string) |
| `created_at` | `TIMESTAMPTZ` | Automatically set on insert |

It also inserts 8 sample demonstration contacts if the table is empty.

> **Security Note on RLS Policies:**  
> `supabase/setup.sql` enables Row Level Security (RLS) with open `anon` CRUD policies strictly for **university demonstration purposes** so the assignment works without adding a login screen. For any real production application, require **Supabase Authentication** and restrict policies to authenticated users (for example, `auth.uid() = user_id`).

## 8. Configure Environment Variables

1. Copy `.env.example` to a new file named `.env`:

   ```bash
   cp .env.example .env
   ```

2. In your Supabase Dashboard, go to **Project Settings** → **API** and copy:
   - **Project URL** → `VITE_SUPABASE_URL`
   - **anon / public key** → `VITE_SUPABASE_ANON_KEY`

3. Update `.env`:

   ```env
   VITE_SUPABASE_URL=https://your-actual-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-actual-anon-public-key
   ```

> Never commit `.env` to Git and **never** use your Supabase `service_role` key in frontend code.

## 9. Restart the Development Server

After creating or editing `.env`, restart Vite so the new environment variables are loaded:

```bash
npm run dev
```

Once connected, the Preview mode notice disappears automatically and every CRUD action executes directly against your Supabase PostgreSQL database.

## 10. How to Test CRUD Functionality

1. **Read:** Confirm the seeded contacts appear in the 4-column grid. Reload the page to confirm data loads from Supabase.
2. **Search:** Type a name, email domain, phone digits, or city into the search bar and verify filtering updates live. Try a non-matching term to verify the "No matching contacts" state.
3. **Create:** Click **Add Contact**. Submit once with empty fields to verify validation messages. Then enter valid contact details and submit. Refresh the page to verify persistence in Supabase.
4. **View Profile:** Click **View Profile** on any card to open the profile modal with full details, clickable email/phone links, and creation date.
5. **Update:** Click **Edit** on a card, modify the phone number or location, and click **Save Changes**. Refresh to confirm the update saved in Supabase.
6. **Delete:** Click **Delete** on a card, confirm inside the dialog, and refresh to verify the record is deleted from Supabase.

## Unit Tests

Pure validation, URL sanitization, and filtering helpers can be verified with Node's test runner:

```bash
npx --yes tsx --test src/lib/contactUtils.test.js
```
