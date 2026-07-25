-- ============================================================
-- ZALMASH DATABASE SCHEMA
-- Paste this entire file into: Supabase → SQL Editor → Run
-- ============================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ── PRODUCTS ───────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS products (
  id               UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name             TEXT NOT NULL,
  slug             TEXT NOT NULL UNIQUE,
  description      TEXT,
  price            INTEGER NOT NULL,
  compare_at_price INTEGER,
  category         TEXT NOT NULL CHECK (category IN ('kitchen','home_decor','pets','handbags','skincare','gift_packs')),
  image_url        TEXT,
  images           TEXT[] DEFAULT '{}',
  stock            INTEGER NOT NULL DEFAULT 0,
  is_active        BOOLEAN NOT NULL DEFAULT true,
  badge            TEXT,
  rating           NUMERIC(2,1) DEFAULT 5.0,
  review_count     INTEGER DEFAULT 0,
  created_at       TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_products_category  ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_is_active ON products(is_active);

-- ── ORDERS ─────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS orders (
  id               UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_number     TEXT UNIQUE,
  customer_name    TEXT NOT NULL,
  customer_phone   TEXT NOT NULL,
  customer_email   TEXT,
  customer_address TEXT NOT NULL,
  customer_city    TEXT NOT NULL,
  items            JSONB NOT NULL,
  subtotal         INTEGER NOT NULL,
  delivery_fee     INTEGER NOT NULL DEFAULT 0,
  total            INTEGER NOT NULL,
  payment_method   TEXT NOT NULL DEFAULT 'cod'
    CHECK (payment_method IN ('cod','meezan','easypaisa','jazzcash')),
  status           TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending','confirmed','processing','shipped','delivered','cancelled')),
  notes            TEXT,
  created_at       TIMESTAMPTZ DEFAULT NOW(),
  updated_at       TIMESTAMPTZ DEFAULT NOW()
);

CREATE SEQUENCE IF NOT EXISTS order_number_seq START 1;

CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS TRIGGER AS $$
BEGIN
  NEW.order_number := 'ZLM-' || TO_CHAR(NOW(), 'YYYY') || '-'
    || LPAD(NEXTVAL('order_number_seq')::TEXT, 4, '0');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS set_order_number ON orders;
CREATE TRIGGER set_order_number
  BEFORE INSERT ON orders
  FOR EACH ROW EXECUTE FUNCTION generate_order_number();

CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS orders_updated_at ON orders;
CREATE TRIGGER orders_updated_at
  BEFORE UPDATE ON orders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE INDEX IF NOT EXISTS idx_orders_status      ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_phone       ON orders(customer_phone);
CREATE INDEX IF NOT EXISTS idx_orders_created_at  ON orders(created_at DESC);

-- ── LEADS ──────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS leads (
  id               UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name             TEXT NOT NULL,
  phone            TEXT NOT NULL,
  message          TEXT,
  source           TEXT NOT NULL DEFAULT 'whatsapp_btn'
    CHECK (source IN ('whatsapp_btn','contact_form','product_page','cart')),
  product_interest TEXT,
  created_at       TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at DESC);

-- ── ROW LEVEL SECURITY ──────────────────────────────────────
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public read active products" ON products;
CREATE POLICY "Public read active products"
  ON products FOR SELECT USING (is_active = true);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Anyone can place order" ON orders;
CREATE POLICY "Anyone can place order"
  ON orders FOR INSERT WITH CHECK (true);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Anyone can submit lead" ON leads;
CREATE POLICY "Anyone can submit lead"
  ON leads FOR INSERT WITH CHECK (true);

-- ── SEED: 5 LAUNCH PRODUCTS ────────────────────────────────
INSERT INTO products
  (name, slug, description, price, compare_at_price, category, stock, badge, rating, review_count)
VALUES
(
  'Manual Vegetable Chopper',
  'manual-vegetable-chopper',
  'Professional 10-blade multi-function chopper. Saves prep time, easy to clean. Perfect for onions, garlic, herbs and vegetables.',
  1299, 1800, 'kitchen', 50, 'Best Seller', 4.9, 28
),
(
  'Premium Oil Spray Bottle',
  'premium-oil-spray-bottle',
  'Fine mist glass oil sprayer for healthy cooking. Refillable, non-stick coating, perfect for salads and air fryer cooking.',
  699, 1000, 'kitchen', 80, 'Popular', 4.7, 19
),
(
  'Sink Organizer Caddy',
  'sink-organizer-caddy',
  'Rust-proof stainless steel sink caddy with sponge holder and soap dispenser. Keeps your kitchen sink area clean and organized.',
  1799, NULL, 'kitchen', 40, 'New', 4.8, 11
),
(
  'LED Moon Lamp 3D',
  'led-moon-lamp-3d',
  'Realistic 3D moon surface with 16 color modes and remote control. USB rechargeable. Perfect bedroom decor and gifting.',
  1499, 2200, 'home_decor', 30, 'Top Rated', 5.0, 34
),
(
  'Luxury Gift Hamper',
  'luxury-gift-hamper',
  'Curated premium gift set with assorted home and lifestyle items. Beautifully packaged and ready to gift. Perfect for birthdays, Eid and weddings.',
  2199, 3000, 'gift_packs', 20, 'Hot', 5.0, 41
)
ON CONFLICT (slug) DO NOTHING;

-- ── DONE ────────────────────────────────────────────────────
-- You should now see 3 tables + 5 products in Supabase.
-- Orders will auto-number as ZLM-2024-0001, ZLM-2024-0002 ...

-- ============================================================
-- STORAGE BUCKET FOR PRODUCT IMAGES (for Admin uploads)
-- ============================================================
-- Run this AFTER the tables above. Creates a public bucket
-- called "products" for admin-uploaded product photos.

INSERT INTO storage.buckets (id, name, public)
VALUES ('products', 'products', true)
ON CONFLICT (id) DO NOTHING;

-- Allow public read access to product images
DROP POLICY IF EXISTS "Public read product images" ON storage.objects;
CREATE POLICY "Public read product images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'products');

-- Allow uploads only via service role (your admin API does this automatically)
-- No public INSERT policy needed — admin API uses service_role key which bypasses RLS

-- ============================================================
-- DONE — Storage bucket ready for admin image uploads
-- ============================================================
