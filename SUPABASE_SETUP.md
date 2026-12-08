# Task500 secure admin setup

The site now includes static admin pages and Supabase-backed order, payment, tracking, delivery, portfolio, and revenue flows. It does **not** contain backend credentials or a running database. Until the steps below are completed, public order/payment submissions and admin data access are intentionally unavailable; no order data is saved in browser storage.

## 1. Create a Supabase project

1. Create a project at [supabase.com](https://supabase.com/) and keep its database password private.
2. In **Project Settings → API**, copy the **Project URL** and the **publishable/anon key**. Never copy a `service_role` or secret key into this website.
3. Edit `supabase-config.js` and set `url` and `anonKey` to those two public values.
4. In **Authentication → Providers / Settings**, disable public sign-ups. Use the dashboard to invite or create administrator accounts instead.

## 2. Create the database and storage

1. Open **SQL Editor** in Supabase.
2. Paste and run the complete `supabase/schema.sql`.
3. This creates the tables, Row Level Security policies, private customer-file bucket, public portfolio bucket, and the original 12 portfolio catalog rows. Existing static portfolio image files remain unchanged.

The `task500-private` bucket is private. Customer uploads and deliveries are not public URLs; tracking returns short-lived download links only after validating the order ID and private tracking code. `task500-portfolio` contains intentionally public portfolio previews.

## 3. Create and authorize the first administrator

1. In **Authentication → Users**, invite/create your own account. Do not add a public registration page.
2. Copy the account email and run the following in SQL Editor, replacing the email:

   ```sql
   update auth.users
   set raw_app_meta_data =
     coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
   where email = 'you@example.com';
   ```

3. Confirm that the exact account has the role:

   ```sql
   select email, raw_app_meta_data ->> 'role' as task500_role
   from auth.users
   where lower(email) = lower('you@example.com');
   ```

   The query should return exactly one row with `task500_role = admin`. If it returns no rows, the email does not match an Auth user in this project. Check the `UPDATE 1` result from the role assignment.

4. Sign out and sign back in to refresh the account claims. Login now clears any local stale session, refreshes the Supabase session, and checks the current user profile returned by Auth. Admin authorization remains enforced independently by the existing database and storage RLS policies.

## 4. Deploy the customer endpoints

Install Node.js if it is not already installed. In PowerShell, authenticate the Supabase CLI, link the project, and set the service-role key **as a server secret only**:

```text
npx supabase login
npx supabase link --project-ref YOUR_PROJECT_REF
npx supabase secrets set SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY
npx supabase functions deploy customer-order
npx supabase functions deploy submit-payment
npx supabase functions deploy track-order
```

Supabase supplies `SUPABASE_URL` to Edge Functions. Do not commit the service-role value, put it in `supabase-config.js`, or expose it to a browser. The functions hash tracking codes, store customer/payment files privately, reject duplicate UTRs, and only issue delivery links after verifying the tracking code.

## 5. Open and use the dashboard

- Login: `/admin/login/`
- Overview: `/admin/`
- Orders: `/admin/orders/`
- Payments: `/admin/payments/`
- Customers: `/admin/customers/`
- Portfolio: `/admin/projects/`
- Revenue: `/admin/revenue/`
- Settings: `/admin/settings/`

Create orders through the existing customer order form. Save the order ID and private tracking code displayed once after submission. Confirm an order in **Orders** before the customer submits payment. Check the actual bank statement before choosing **Verify bank credit**; a screenshot never verifies a payment. Use **Upload delivery** to store completed PNG, JPG, or PDF files privately. Customers can download those files from **Track Order** using their order ID and tracking code.

The portfolio manager preserves the original 12 seeded projects and can publish, edit, or remove catalog entries. New portfolio files are stored in the public portfolio bucket by design. Revenue cards include verified payments only.

## Deployment notes and limitations

- Host this folder on HTTPS. Keep the existing directory structure so `/admin/.../` serves each `index.html`; configure the hosting provider's static-file routing to preserve these paths.
- Replace `YOUR_PROJECT_REF` with the reference from the Supabase project URL.
- The repo contains no Supabase project URL, anon key, service-role secret, admin identity, or existing backend. No live database workflow can be exercised until those are supplied/configured.
- Anonymous customer submission endpoints are public by necessity. Before advertising the form broadly, configure Supabase abuse protections/rate limits (and CAPTCHA if appropriate), test upload limits, and review privacy/retention obligations for customer documents.
- Support/contact submission remains the existing unconfigured form and is outside this admin/order workflow.
