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
- Address entry is now a single multi-line required "العنوان بالتفصيل" textarea (placeholder: "الشارع، رقم المبنى، الدور، معالم قريبة...") guiding users to give full delivery details in one input.

## Decisions, constraints & rationale

- Form changes are made directly in `order-bracelets.html` (HTML + inline JS), not the React component, since that's what actually serves the page.
- Removed fields: "رقم المبنى" (building number), "الدور" (floor), "معالم قريبة" (nearby landmarks) — inputs, labels, error slots, and their validation rules/state all removed.
- Address migration: old "street + building + floor" concatenation replaced by the single detailed-address field; backend still receives one complete well-formed address string (no undefined/null fragments).
- Notes migration: landmarks previously doubled as order notes; the automatic offer tag (free-shipping/gift note for AURELIA orders) now goes into the `notes` column. Apps Script needs no changes for this.
- AURELIA gift popups and offer logic remain untouched.
- Form payload includes: `email` (trimmed), `marketing_opt_in` (boolean), `marketing_opt_in_label` ("نعم"/"لا"); Apps Script accepts them as extra columns.
- Required email input after phone; validation checks empty + format; submission blocked on invalid email. Opt-in checkbox default unchecked.
- TikTok pixel customer matching receives hashed email alongside phone; Purchase/PlaceAnOrder events unchanged.
- Shipping/pricing/payment logic and all other fields (name, phones, governorate, area, product quantities, payment options) must remain untouched on this page.
- Vite + React framework; verify with build after edits.

## Open questions & assumptions

- No Meta Pixel confirmed on the page yet — only TikTok pixel found; if Meta Pixel is added later, email should be passed to its identify logic too.
- Backend (Apps Script) tolerates new payload fields as extra columns (assumed, not verified end-to-end).
- Marketing emails/newsletter sending mechanism is out of scope so far.
- User may have pasted an earlier suggested `Code.gs`; current `notes` column now holds only the offer tag — assumed compatible as-is.