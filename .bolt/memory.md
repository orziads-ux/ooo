# Project memory

## Product intent & audience

- Bracelet e-commerce store ("Orzy" / أورزي) selling bracelets via an online order form; audience is Arabic-speaking customers (RTL Arabic UI).
- Orders are collected via an Apps Script backend endpoint that receives form fields as sheet columns.

## Brand personality & voice

- Luxury editorial aesthetic; Arabic-language copy, including validation messages and labels.

## Visual design & UX direction

- `/order-bracelets` is a standalone `order-bracelets.html` page (plain HTML + vanilla JS), not the React app; the React `OrderForm` component exists but is not mounted on this page.
- Form uses stacked inputs with labels; error messages appear inline below fields in Arabic and clear as the user types. Email field styled to match existing inputs (name, phone).
- Success flow uses a modal after submission.
- Address entry is a single multi-line required "العنوان بالتفصيل" textarea (placeholder: "الشارع، رقم المبنى، الدور، معالم قريبة...").

## Decisions, constraints & rationale

- Form changes are made directly in `order-bracelets.html` (HTML + inline JS), not the React component, since that's what actually serves the page.
- Removed fields: "رقم المبنى", "الدور", "معالم قريبة" — inputs, labels, error slots, and validation rules/state all removed; replaced by the single detailed-address field. Backend still receives one complete well-formed address string.
- Notes migration: landmarks previously doubled as order notes; the automatic offer tag (free-shipping/gift note for AURELIA orders) now goes into the `notes` column. Apps Script needs no changes.
- AURELIA gift popups and offer logic remain untouched.
- Form payload includes: `email` (trimmed), `marketing_opt_in` (boolean), `marketing_opt_in_label` ("نعم"/"لا"); Apps Script accepts them as extra columns. Required email after phone; opt-in checkbox default unchecked.
- TikTok pixel customer matching receives hashed email alongside phone; Purchase/PlaceAnOrder events unchanged.
- Shipping/pricing/payment logic and all other fields must remain untouched on the order page.
- **Meta Pixel dedupe (explicitly scoped to pixel events only — order payload, Apps Script request, and validation must not be touched):**
  - `Purchase` fires strictly once per completed order via a sessionStorage dedupe guard (records cart items + total, drops identical repeats within ~10s); each event carries a unique generated order ID as `eventID` for browser/server event matching.
  - `ViewContent` (React bracelets page) fires once per product per visit via sessionStorage guard, covering StrictMode re-mounts; TikTok equivalent shares the guard.
  - `PageView` fires only from each page's head script, once per page load — no React-side calls, no guard needed.
  - `AddToCart` intentionally left unguarded: it tracks genuine repeat clicks, not duplicates.
- Vite + React framework; verify with build after edits.

## Open questions & assumptions

- Meta Pixel now confirmed in use (dedupe work performed on it); email is passed to TikTok matching — whether it's also passed to Meta identify logic is unverified.
- Backend (Apps Script) tolerates new payload fields as extra columns (assumed, not verified end-to-end).
- Marketing emails/newsletter sending mechanism is out of scope so far.
- Purchase `eventID` uses a generated order ID, not the backend order ID — server-side CAPI integration (if any) would need matching IDs; not verified.