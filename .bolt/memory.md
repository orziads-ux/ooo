# Project memory

## Product intent & audience

- ORZI 1998 (Orzy / أورزي) — bracelet e-commerce store; Arabic-speaking customers, RTL Arabic UI.
- Orders collected via an Apps Script backend endpoint; form fields map to sheet columns.
- Pages: React homepage, React bracelets collection page, and standalone `/order-bracelets` page.

## Brand personality & voice

- Luxury editorial aesthetic; Arabic copy throughout, including validation and policy text.
- Egyptian colloquial tone appears in policy copy (e.g. "دي", "بنعملها").

## Visual design & UX direction

- Typography: Amiri (Arabic serif) / Cinzel (Latin serif). Palette: #243247 deep navy, #e7ddcc warm beige, subtle gold accents. Clean minimalist layout, RTL.
- Social links use a consistent circular beige-icon style with hover lift; minimalist glyphs (TikTok, Instagram, Facebook, Pinterest "P", WhatsApp).
- `/order-bracelets`: stacked labeled inputs; inline Arabic error messages below fields that clear on typing; success flow via modal; single required multi-line address textarea ("العنوان بالتفصيل").
- Policy presentation pattern: collapsible accordion/card, closed by default, placed between checkout summary and final reassurance note; numbered cases as bold headings, notes in soft gold-accented callout, closing line centered.

## Decisions, constraints & rationale

- Form changes are made directly in `order-bracelets.html` (HTML + inline JS), not the React `OrderForm` component, since that's what actually serves the page.
- Address is a single detailed field (removed: "رقم المبنى", "الدور", "معالم قريبة"); auto offer tag (free-shipping/gift for AURELIA orders) goes into `notes` column. AURELIA popups/offer logic untouched.
- Payload includes `email` (trimmed), `marketing_opt_in` (bool), `marketing_opt_in_label` ("نعم"/"لا"); Apps Script accepts them as extra columns. Email required after phone; opt-in default unchecked.
- TikTok pixel matching receives hashed email alongside phone; Purchase/PlaceAnOrder events unchanged.
- Exchange & return policy card added on order page with exact user-supplied Arabic text; styling reuses existing palette.
- Pinterest link (`https://www.pinterest.com/orzi1998`) added to all social rows: homepage footer, bracelets page footer, and order page closing section (which had no social row before — full row added there).
- Analytics/tracking, shipping/pricing/payment logic, and order submission must stay untouched when making UI changes.
- **Meta Pixel dedupe (pixel events only — payload, Apps Script request, validation untouched):**
  - `Purchase` fires once per order via sessionStorage dedupe guard (~10s identical-repeat drop), with generated `eventID` for browser/server matching.
  - `ViewContent` (React bracelets page) once per product per visit via sessionStorage guard (covers StrictMode re-mounts); TikTok shares the guard.
  - `PageView` only from per-page head scripts; no React calls or guard.
  - `AddToCart` intentionally unguarded (tracks genuine repeat clicks).
- Vite + React framework; verify with build after edits.
- Past incident to avoid: an inline-footer edit once replaced the WhatsApp icon path instead of inserting a new anchor — read surrounding markup carefully before editing icon rows.

## Open questions & assumptions

- Policy accordion verified via build output only; expand/collapse not visually tested in a browser.
- Whether hashed email is also passed to Meta identify logic (beyond TikTok) is unverified.
- Backend tolerance of extra payload fields assumed, not verified end-to-end.
- Marketing email/newsletter sending mechanism out of scope so far.
- Purchase `eventID` uses a generated ID, not the backend order ID; server-side CAPI matching (if any) unverified.
- Order-page social row was newly added — confirm placement matches brand expectations.