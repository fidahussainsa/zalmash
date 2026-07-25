// ── ZALMASH BRAND CONSTANTS ────────────────────────────────
// Edit here → updates everywhere automatically

export const BRAND = {
  name: 'Zalmash',
  tagline: 'Elevate Your Everyday',
  url: 'https://www.zalmash.com',
  email: 'support@zalmash.com',
  phone: '+92 311-0991387',
}

export const WHATSAPP = {
  number: '923110991387',       // with country code, no +
  display: '0311-0991387',
  orderMessage: "Hi! I want to place an order from Zalmash.",
  get link() {
    return `https://wa.me/${this.number}?text=${encodeURIComponent(this.orderMessage)}`
  },
}

export const BANK = {
  name: 'Meezan Bank',
  accountName: 'Fida Hussain Awan',
  accountNumber: '00300108286856',
  iban: 'PK00MEZN0000300108286856',
}

export const DELIVERY = {
  freeAbove: 3000,         // Rs. — free delivery threshold
  fee: 250,                // Rs. — standard delivery fee
  days: '2–4 business days',
}

export const SEO = {
  title: 'Zalmash — Premium Kitchen Gadgets, Home Decor & Gift Packs Pakistan',
  description:
    "Pakistan's trusted online store for premium kitchen gadgets, home decor & gift packs. Free delivery above Rs. 3,000. Cash on delivery. WhatsApp 0311-0991387.",
  keywords: [
    'kitchen gadgets pakistan', 'home decor pakistan', 'gift packs lahore',
    'online shopping pakistan', 'vegetable chopper pakistan', 'moon lamp pakistan',
    'gift hamper pakistan', 'zalmash', 'online store lahore',
    'buy kitchen gadgets online', 'home accessories pakistan',
    'oil spray bottle pakistan', 'aroma diffuser pakistan',
    'cash on delivery pakistan', 'free delivery pakistan',
  ],
}
