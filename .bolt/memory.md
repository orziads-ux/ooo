# Project memory

## Product intent & audience

- Bracelet e-commerce store ("Orzy" / أورزي) selling bracelets via an online order form; audience is Arabic-speaking customers (RTL Arabic UI).
- Orders are collected via an Apps Script backend endpoint that receives form fields as sheet columns.

## Brand personality & voice

- Luxury editorial aesthetic; Arabic-language copy, including validation messages, labels, and customer-facing emails.

## Visual design & UX direction

- `/order-bracelets` is a standalone `order-bracelets.html` page (plain HTML + vanilla JS), not the React app; the React `OrderForm` component exists but is not mounted on this page.
- Form uses stacked inputs with labels; error messages appear inline below fields in Arabic. Email field styled to match existing inputs (name, phone).
- Success flow uses a modal after submission.

## Decisions, constraints & rationale

- Form changes are made directly in `order-bracelets.html` (HTML + inline JS), not the React component, since that's what actually serves the page.
- Form payload includes: `email` (trimmed), `marketing_opt_in` (boolean), `marketing_opt_in_label` ("نعم"/"لا"); Apps Script accepts them as extra columns.
- Required email input placed after phone; validation checks empty + format; submission blocked on invalid email.
- Opt-in checkbox default is unchecked.
- TikTok pixel customer matching receives a hashed email alongside phone; Purchase/PlaceAnOrder events unchanged.
- Order confirmation emails are sent by the Apps Script itself (via built-in mail service) immediately after saving the order — no frontend changes needed since payload already carries name, email, items, totals, payment method. Confirmation email content is Arabic, branded: thank-you, items/quantities, payment method, total, delivery address, 24h contact promise. Script supports optional admin copy via `ADMIN_EMAIL` constant.
- New files: `apps-script/Code.gs` (full backend script incl. email sending) and `ORDER_EMAIL_SETUP.md` (deployment/authorization steps). User must manually redeploy the Apps Script and re-authorize (email sending is a new permission).
- Shipping/pricing/payment logic and existing fields must remain untouched on this page.
- Vite + React framework; verify with build after edits.

## Open questions & assumptions

- Email delivery is not yet live-tested — depends on the user redeploying and authorizing the Apps Script; a test order with the user's own email is needed to confirm.
- Backend (Apps Script) tolerates new payload fields as extra columns (assumed, not verified end-to-end).
- No Meta Pixel confirmed on the page yet — only TikTok pixel found; if Meta Pixel is added later, email should be passed to its identify logic too.
- Newsletter/marketing email sending mechanism remains out of scope (opt-in is collected but unused so far).