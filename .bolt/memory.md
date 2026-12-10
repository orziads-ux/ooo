# Project memory

## Product intent & audience

- Bracelet e-commerce store ("Orzy" / أورزي) selling bracelets via an online order form; audience is Arabic-speaking customers (RTL Arabic UI).
- Orders are collected via an Apps Script backend endpoint that receives form fields as sheet columns.

## Brand personality & voice

- Luxury editorial aesthetic; Arabic-language copy, including validation messages and labels.

## Visual design & UX direction

- `/order-bracelets` is a standalone `order-bracelets.html` page (plain HTML + vanilla JS), not the React app; the React `OrderForm` component exists but is not mounted on this page.
- Form uses stacked inputs with labels; error messages appear inline below fields in Arabic. Email field styled to match existing inputs (name, phone).
- Success flow uses a modal after submission.

## Decisions, constraints & rationale

- Form changes are made directly in `order-bracelets.html` (HTML + inline JS), not the React component, since that's what actually serves the page.
- Form payload now includes: `email` (trimmed), `marketing_opt_in` (boolean), `marketing_opt_in_label` ("نعم"/"لا") for readable sheet columns; Apps Script accepts them as extra columns without changes.
- Required email input placed after phone; validation checks empty + format; submission blocked on invalid email.
- Opt-in checkbox default is unchecked; user must explicitly opt in.
- TikTok pixel customer matching receives a hashed email alongside phone; Purchase/PlaceAnOrder events unchanged.
- Shipping/pricing/payment logic and existing fields must remain untouched on this page.
- Vite + React framework; verify with build after edits.

## Open questions & assumptions

- No Meta Pixel confirmed on the page yet — only TikTok pixel found; if Meta Pixel is added later, email should be passed to its identify logic too.
- Backend (Apps Script) tolerates new payload fields as extra columns (assumed, not verified end-to-end).
- Marketing emails/newsletter sending mechanism is out of scope so far.