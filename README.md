# Zalmash Store
## www.zalmash.com — Full-Stack E-Commerce · Zero Monthly Cost

> WhatsApp: **0311-0991387** · Bank: **Meezan Bank · Fida Hussain Awan · 00300108286856**

---

## Stack (all free)

| Layer | Tool | Cost |
|-------|------|------|
| Frontend + API | Vercel | Free |
| Database + Auth | Supabase | Free |
| Email | Resend | Free (3k/mo) |
| Analytics | PostHog | Free (1M events) |
| DNS | Cloudflare | Free |
| Domain | Namecheap | ✅ Already bought |

**Total monthly cost: Rs. 0**

---

## Deploy in 4 Steps

### Step 1 — Supabase (10 min)
1. https://supabase.com → New project → name: `zalmash`
2. SQL Editor → paste `supabase-schema.sql` → Run
3. Settings → API → copy URL, anon key, service role key

### Step 2 — Resend email (5 min)
1. https://resend.com → Create account
2. Domains → Add `zalmash.com` → add DNS records in Cloudflare
3. API Keys → create key → copy it

### Step 3 — PostHog analytics (3 min)
1. https://posthog.com → Create project
2. Copy Project API Key (starts with `phc_`)

### Step 4 — Deploy to Vercel
```bash
# Clone / download this project
cd zalmash-store

# Copy env file
cp .env.local.example .env.local
# Edit .env.local with your Supabase + Resend + PostHog keys

# Push to GitHub
git init
git add .
git commit -m "Zalmash store v1"
git remote add origin https://github.com/YOURUSERNAME/zalmash-store.git
git push -u origin main

# Deploy (auto-detects Next.js)
# Go to vercel.com → Import → select zalmash-store
# Add all .env.local values as Environment Variables in Vercel
# Click Deploy
```

### Connect www.zalmash.com
1. Vercel → Project → Settings → Domains → Add `www.zalmash.com`
2. Vercel gives you a CNAME record
3. Cloudflare → DNS → Add that CNAME record
4. SSL is automatic → live in ~5 minutes ✅

---

## Project Structure

```
zalmash-store/
├── app/
│   ├── layout.tsx          ← SEO metadata, schema.org, floating WhatsApp
│   ├── page.tsx            ← Homepage (server, fetches products)
│   ├── globals.css         ← Brand CSS variables
│   ├── sitemap.ts          ← Auto sitemap.xml for Google
│   ├── robots.ts           ← robots.txt
│   ├── checkout/page.tsx   ← Checkout + WhatsApp + Meezan Bank
│   └── api/
│       ├── orders/route.ts ← Save order → Supabase → send email
│       ├── products/route.ts
│       └── leads/route.ts
├── components/
│   ├── CartProvider.tsx    ← Cart state (context + reducer)
│   ├── CartDrawer.tsx      ← Slide-in cart with WhatsApp checkout
│   ├── Header.tsx
│   ├── Navbar.tsx
│   ├── HeroCarousel.tsx    ← Auto-rotating 3-slide hero
│   ├── CategoryGrid.tsx
│   ├── ProductGrid.tsx     ← Add to cart + % discount badges
│   ├── TrustBar.tsx
│   ├── WhatsAppCTA.tsx     ← Uses real number 0311-0991387
│   ├── Footer.tsx          ← Meezan Bank in payment methods
│   ├── Topbar.tsx
│   └── PostHogProvider.tsx
├── lib/
│   ├── constants.ts        ← WhatsApp + Bank + SEO (edit here)
│   ├── supabase.ts
│   └── database.types.ts
├── middleware.ts           ← Rate limiting + security + HTTPS
├── supabase-schema.sql     ← Run in Supabase SQL Editor
├── SEO-MARKETING-GUIDE.md  ← Full marketing playbook
└── .env.local.example      ← Copy to .env.local
```

---

## Adding Products

**In Supabase dashboard:**
Table Editor → products → Insert row

**Via SQL:**
```sql
INSERT INTO products (name, slug, price, compare_at_price, category, stock, badge, description)
VALUES ('New Product', 'new-product', 1500, 2000, 'kitchen', 25, 'New', 'Product description here.');
```

---

## Viewing Orders

Supabase → Table Editor → orders

Orders auto-number as `ZLM-2024-0001`, `ZLM-2024-0002` etc.

Each order also fires a WhatsApp message from customer confirming the order.

---

## Update WhatsApp / Bank Details

Everything is in one file: **`lib/constants.ts`**

```ts
export const WHATSAPP = {
  number: '923110991387',   ← change here
  display: '0311-0991387',
  ...
}
export const BANK = {
  name: 'Meezan Bank',
  accountName: 'Fida Hussain Awan',
  accountNumber: '00300108286856',
  iban: 'PK00MEZN0000300108286856',
}
```

Changes apply everywhere: checkout, cart drawer, WhatsApp CTA, footer, emails.

---

## 🔐 Admin Panel — Manage Products & Orders

### Access
Go to **www.zalmash.com/admin** → redirects to login.

### Step 1 — Set your admin password
In `.env.local`, set:
```
ADMIN_PASSWORD=your_strong_password_here
JWT_SECRET=run: openssl rand -hex 32
```
Add both to Vercel → Settings → Environment Variables too.

### Step 2 — Set up image storage (one-time)
The `supabase-schema.sql` file already includes the storage bucket setup at the bottom. If you ran it before this update, just run this part again in Supabase SQL Editor:
```sql
INSERT INTO storage.buckets (id, name, public)
VALUES ('products', 'products', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public read product images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'products');
```

### Step 3 — Log in
1. Go to `www.zalmash.com/admin`
2. Enter your `ADMIN_PASSWORD`
3. You're in the dashboard

### What you can do

**Dashboard** (`/admin/dashboard`)
- Total revenue, orders, pending orders, active products, WhatsApp leads
- Recent 5 orders at a glance
- Quick action buttons

**Products** (`/admin/products`)
- See all products (active + inactive)
- **Toggle Active/Inactive** with one click — instantly hides/shows on the live store
- Edit any product (price, stock, image, description, badge)
- Delete products permanently
- **Add New Product** with image upload (drag-drop or paste URL)
- Filter by All / Active / Inactive

**Orders** (`/admin/orders`)
- See every order with customer details
- Click a row to expand — see items, address, payment method
- Change order status: Pending → Confirmed → Processing → Shipped → Delivered
- One-click "Message Customer" button → opens WhatsApp directly to their number
- Filter by status

### Security
- Password is never stored in plain text in the browser — only an HMAC-signed session cookie (httpOnly, can't be read by JavaScript)
- Login attempts are rate-limited: 5 attempts per 15 minutes per IP
- All `/admin/*` pages are blocked by middleware unless you have a valid session
- Admin pages have `robots: noindex` — Google will never index your admin panel
- All admin API routes double-check the session server-side before running any database operation

### Changing your admin password
1. Update `ADMIN_PASSWORD` in Vercel environment variables
2. Redeploy (Vercel → Deployments → Redeploy)
3. Your old session stays valid until it expires (8 hours) — for instant logout, also rotate `JWT_SECRET`
