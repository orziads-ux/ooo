# Order Confirmation Email — Setup Guide

When a customer places an order on `/order-bracelets`, they now receive an Arabic
order-confirmation email at the address they entered in the form. This is sent by
the same Google Apps Script that saves orders to your Google Sheet — no extra
service or API key is needed.

## What the customer receives

An email from "ORZI 1998" containing:

- A thank-you message promising contact within 24 hours
- The items and quantities they ordered
- The payment method and the total price
- Their delivery address

## How to deploy it

1. Open the Google Sheet where your orders are saved.
2. Go to **Extensions > Apps Script**.
3. Delete the existing code and paste in the contents of `apps-script/Code.gs`
   (this repository).
4. Optional: to also get a copy of every order yourself, set `ADMIN_EMAIL` at the
   top of the script to your email address. Leave it as `''` to disable this.
5. Click **Save**.
6. Go to **Deploy > Manage deployments**, click the pencil (edit) icon on your
   current deployment, set **Version** to **New version**, and click **Deploy**.
   (The script now needs permission to send email, so Google will ask you to
   re-authorize it — click **Authorize access** and follow the prompts.)
7. The confirmation emails start immediately — no changes are needed on the
   website itself, since the form already sends the customer's email with every
   order.

## Testing

1. Place a test order on `/order-bracelets` using your own email address.
2. Check your inbox (and spam folder) for the confirmation email.
3. Check the Sheet: the new columns `email` and `marketing_opt_in` are now saved
   with each order.

## Troubleshooting

- **No email arriving?** In the Apps Script editor, open **Executions** (clock
  icon) and look for errors. Most issues are authorization — redo step 6.
- **Google Apps Script mail quota:** free Gmail accounts can send about 100
  emails/day; Google Workspace accounts about 1,500/day. For a new store this is
  rarely a limit, but it exists.
- **Customer email missing:** if an order somehow has no email, the order is
  still saved to the Sheet — only the confirmation is skipped.
