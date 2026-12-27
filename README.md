# DLUX Solar Solution — starter

This is the initial responsive frontend foundation for the DLUX Solar Solution POS and business management platform.

## Included
- Next.js App Router using JavaScript (not TypeScript)
- Official palette from the supplied reference:
  - `#FDFDFD` — white
  - `#A4A9A5` — silver
  - `#6D7E5A` — sage
  - `#38472A` — olive
  - `#111111` — black
- Responsive dashboard shell for mobile, tablet, laptop and desktop
- Initial TV display mode with larger dashboard controls
- Navigation and dashboard preview cards

## Run in Visual Studio Code

Install Node.js LTS first, then open this folder in VS Code and run:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Important
This is a frontend starter, not a finished POS and not yet connected to a database, authentication, payments, or AI. The dashboard figures are placeholders. The next implementation stage is Supabase/PostgreSQL setup, secure authentication, roles and the inventory data model.

## Environment
Copy `.env.example` to `.env.local` when Supabase is configured. Never put service-role keys or other private secrets in browser-side code.

## Recommended next modules
1. Supabase project and migrations
2. Authentication and role-based access
3. Solar/electrical product catalogue
4. Stock ledger and warehouses
5. POS sales and payment records
6. Accounting and documents
7. AI services and integrations
