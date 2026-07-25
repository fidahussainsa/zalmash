# Zalmash — SEO & Marketing Guide
## www.zalmash.com · WhatsApp: 0311-0991387

---

## ✅ What's Already Built Into the Code

### Security
- **Rate limiting** on all API routes (10 orders/hr, 20 leads/hr per IP)
- **Input sanitization** — all form fields stripped of HTML/XSS
- **Phone validation** — only valid Pakistan numbers accepted
- **Security HTTP headers** — X-Frame-Options, CSP, XSS Protection
- **HTTPS enforced** — HTTP redirects to HTTPS automatically
- **Service role key** — only used server-side, never exposed to browser
- **Bot blocking** — python-requests, curl, scrapy blocked on API

### SEO (Built In)
- `<title>` and `<meta description>` on every page
- **Open Graph** tags → rich previews on WhatsApp, Facebook, LinkedIn
- **Twitter cards** → rich previews on Twitter/X
- **JSON-LD schema** → OnlineStore + Product rich results in Google
- **sitemap.xml** → auto-generated at www.zalmash.com/sitemap.xml
- **robots.txt** → auto-generated, blocks /api/ from crawlers
- **Canonical URLs** → prevents duplicate content penalty
- **Semantic HTML** → h1, h2, h3, article, section, nav, footer
- **Alt text** on all images
- **Cache headers** on product API → faster load = better ranking

---

## 🚀 Step-by-Step: Get Ranked on Google

### Step 1 — Google Search Console (Day 1, free)
1. Go to https://search.google.com/search-console
2. Add property → URL prefix → enter `https://www.zalmash.com`
3. Verify via HTML tag → copy the code
4. Open `app/layout.tsx` → find `ADD_GOOGLE_SEARCH_CONSOLE_CODE_HERE` → paste it
5. Push to GitHub → Vercel deploys → click Verify
6. Go to Sitemaps → submit `https://www.zalmash.com/sitemap.xml`
7. **Done — Google will start crawling your site within 48 hours**

### Step 2 — Google My Business (Day 1, free)
1. Go to https://business.google.com
2. Create listing: **Zalmash** · Category: Online Retailer
3. Phone: **0311-0991387**
4. Website: **www.zalmash.com**
5. Add 10+ product photos
6. This makes you appear in Google Maps and local searches

### Step 3 — Google Analytics 4 (Day 2, free)
1. Go to https://analytics.google.com → Create property: zalmash.com
2. Copy Measurement ID (G-XXXXXXXXXX)
3. Add to `.env.local`:
   ```
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   ```
4. Add this to `app/layout.tsx` inside `<head>`:
   ```html
   <Script src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX" strategy="afterInteractive"/>
   <Script id="ga" strategy="afterInteractive">{`
     window.dataLayer=window.dataLayer||[];
     function gtag(){dataLayer.push(arguments)}
     gtag('js',new Date());gtag('config','G-XXXXXXXXXX');
   `}</Script>
   ```

---

## 📱 WhatsApp Marketing (Highest ROI for Pakistan)

### WhatsApp Broadcast Lists (Free)
1. Save customer numbers from Supabase → orders table
2. In WhatsApp Business → Broadcast Lists → create list of up to 256 contacts
3. Send broadcast when:
   - New product arrives
   - Sale or discount
   - Eid/seasonal offer
   - Back in stock alert

### WhatsApp Business Profile Setup
1. Download **WhatsApp Business** app
2. Business name: **Zalmash**
3. Description: "Premium kitchen gadgets, home decor & gift packs. Free delivery above Rs. 3,000."
4. Business hours: Mon–Sat 10AM–8PM
5. Catalog: add all 5 products with photos and prices
6. **Auto-reply** (when offline): "Hi! Thanks for contacting Zalmash 🛍️ We'll reply shortly. To order, visit www.zalmash.com"
7. **Quick replies**: `/order` → order instructions, `/delivery` → delivery info

### WhatsApp Link in Bio
Use this link everywhere:
```
https://wa.me/923110991387?text=Hi%2C+I+want+to+order+from+Zalmash!
```

---

## 📸 Instagram & TikTok SEO

### Instagram Profile Optimization
- Username: **@zalmash** (or @zalmashpk)
- Name field: **Zalmash | Kitchen & Home Pakistan**
- Bio:
  ```
  🛍️ Premium Kitchen Gadgets & Home Decor
  🚚 Free delivery above Rs. 3,000
  💳 Cash on Delivery | All Pakistan
  📦 Order on WhatsApp 👇
  ```
- Link in bio: `https://wa.me/923110991387`
- Use Linktree or Beacons.ai if you want multiple links

### Instagram Hashtag Strategy (use on every post)
**High volume (1M+ posts):**
`#pakistanishopping #onlineshopping #onlineshoppingpakistan #shoppingpakistan`

**Medium (100k–1M):**
`#kitchengadgets #homedecorpakistan #giftsideas #lahoreshopping`

**Niche (under 100k — easier to rank):**
`#vegetablechopper #moonlamp #gifthamper #kitchenaccessories #homedecorpk #zalmash`

**Always include:**
`#zalmash #zalmashpk #elevateyoureveryday`

### TikTok Content Plan (3 videos/day)
Video types that get views:
1. **Before/after demo** — messy chopping vs chopper in 10 seconds
2. **Unboxing** — "What I ordered from Zalmash" with trending audio
3. **POV order** — "Ordered from WhatsApp, delivered next day"
4. **Gift wrapping** — luxury gift hamper packaging video
5. **Kitchen hack** — "5 ways to use oil spray bottle"

TikTok bio: `🛍️ zalmash.com | WhatsApp: 0311-0991387`

---

## 🔍 Target Keywords (Use in product names, descriptions, captions)

### High-intent buying keywords (people ready to buy):
```
buy vegetable chopper pakistan
oil spray bottle price pakistan
moon lamp buy online pakistan
gift hamper lahore
kitchen gadgets online pakistan
home decor online pakistan
gift ideas pakistan online
```

### Blog/content keywords (bring free traffic):
```
best kitchen gadgets pakistan 2024
home decor ideas pakistan
gift ideas for wife pakistan
how to organize kitchen pakistan
```

---

## 📧 Email Marketing (Resend — free 3,000/month)

### Automated emails already built:
✅ Order confirmation email (sent automatically)
✅ Bank transfer instructions (shown when Meezan selected)

### Manual campaigns to send:
1. **Welcome email** — when customer places first order
2. **Abandoned cart** — if you collect emails before checkout
3. **Restock alert** — "Moon Lamp is back in stock!"
4. **Eid special** — "Eid Mubarak! 20% off gift hampers this week"

---

## 📊 Analytics Dashboard (PostHog — free)

Track these events in PostHog:
- `add_to_cart` — which products get added most
- `checkout_started` — how many reach checkout
- `order_placed` — conversion rate
- `whatsapp_clicked` — how often WhatsApp button is tapped

Conversion rate formula:
```
(orders ÷ sessions) × 100 = conversion %
Pakistan average: 1–2%
Good target: 3–5%
```

---

## 🗓️ 30-Day Marketing Calendar

| Day | Action |
|-----|--------|
| 1 | Submit sitemap to Google Search Console |
| 1 | Set up Google My Business listing |
| 1 | Create Instagram, TikTok, Facebook pages |
| 2 | Post first product demo video on TikTok + Reels |
| 3 | Post unboxing video |
| 4 | Facebook Marketplace listing for each product |
| 5 | WhatsApp broadcast to first contacts |
| 7 | Check PostHog — which products viewed most |
| 10 | Run first Instagram Story poll: "Which should we add next?" |
| 14 | Review: 10+ orders → expand products |
| 20 | First customer review — screenshot + post |
| 30 | Review analytics → double down on what's working |

---

## 💰 Paid Marketing (Start after 30 sales)

### Facebook/Instagram Ads
- Budget: Rs. 500–1,000/day to start
- Target: Pakistan, age 20–45, interest in cooking/home decor
- Ad type: Video ad showing product in use
- CTA: "Order on WhatsApp"

### Google Shopping Ads
- Budget: Rs. 300–500/day
- Targets people actively searching to buy
- Highest intent traffic available

---

## 🔒 Security Checklist

| Item | Status |
|------|--------|
| HTTPS enforced | ✅ Built in (Cloudflare + Vercel) |
| Security headers | ✅ Built in (next.config.js) |
| API rate limiting | ✅ Built in (middleware.ts) |
| Input sanitization | ✅ Built in (orders API) |
| Phone validation | ✅ Built in (orders API) |
| Service key server-only | ✅ Built in (createServiceClient) |
| .env.local in .gitignore | ✅ Built in |
| Bot blocking on API | ✅ Built in (middleware.ts) |
| Supabase RLS enabled | ✅ Built in (schema.sql) |
| XSS prevention | ✅ Built in (CSP headers) |

---

## 📞 Quick Reference

| Item | Value |
|------|-------|
| WhatsApp | 0311-0991387 |
| WhatsApp link | https://wa.me/923110991387 |
| Bank | Meezan Bank |
| Account name | Fida Hussain Awan |
| Account number | 00300108286856 |
| IBAN | PK00MEZN0000300108286856 |
| Website | www.zalmash.com |
| Free delivery above | Rs. 3,000 |
| Delivery fee | Rs. 250 |
