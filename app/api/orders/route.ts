import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'
import { Resend } from 'resend'
import { BANK, WHATSAPP, BRAND, DELIVERY } from '@/lib/constants'
import type { OrderItem } from '@/lib/database.types'

const resend = new Resend(process.env.RESEND_API_KEY)

// Input sanitizer — strip HTML tags to prevent XSS stored in DB
function sanitize(str: string): string {
  return String(str).replace(/<[^>]*>/g, '').trim().slice(0, 500)
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    // Validate & sanitize all inputs
    const customer_name    = sanitize(body.customer_name || '')
    const customer_phone   = sanitize(body.customer_phone || '')
    const customer_email   = body.customer_email ? sanitize(body.customer_email) : null
    const customer_address = sanitize(body.customer_address || '')
    const customer_city    = sanitize(body.customer_city || '')
    const payment_method   = ['cod','meezan','easypaisa','jazzcash'].includes(body.payment_method) ? body.payment_method : 'cod'
    const notes            = body.notes ? sanitize(body.notes) : null
    const items: OrderItem[] = Array.isArray(body.items) ? body.items.slice(0, 20) : []

    if (!customer_name || !customer_phone || !customer_address || !customer_city || !items.length) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Phone validation — basic Pakistan format
    const phoneClean = customer_phone.replace(/[\s\-]/g, '')
    if (!/^(\+?92|0)[0-9]{10}$/.test(phoneClean)) {
      return NextResponse.json({ error: 'Invalid phone number. Use format: 0311-1234567' }, { status: 400 })
    }

    const subtotal     = items.reduce((s, i) => s + i.price * i.quantity, 0)
    const delivery_fee = subtotal >= DELIVERY.freeAbove ? 0 : DELIVERY.fee
    const total        = subtotal + delivery_fee

    const supabase = createServiceClient()

    const { data: order, error } = await supabase
      .from('orders')
      .insert({ customer_name, customer_phone, customer_email, customer_address, customer_city, items, subtotal, delivery_fee, total, payment_method, status: 'pending', notes })
      .select()
      .single()

    if (error) throw error

    // Send email confirmation if email provided
    if (customer_email && process.env.RESEND_API_KEY) {
      await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL || `orders@zalmash.com`,
        to: customer_email,
        subject: `Order Confirmed — ${order.order_number} | Zalmash`,
        html: buildEmailHtml(order),
      }).catch(err => console.error('Email send failed:', err)) // non-blocking
    }

    return NextResponse.json({ success: true, order_number: order.order_number, order_id: order.id })
  } catch (err) {
    console.error('Order error:', err)
    return NextResponse.json({ error: 'Failed to place order. Please WhatsApp us.' }, { status: 500 })
  }
}

function buildEmailHtml(order: {
  order_number: string; customer_name: string; items: OrderItem[]
  subtotal: number; delivery_fee: number; total: number; payment_method: string
}) {
  const rows = order.items.map(i =>
    `<tr><td style="padding:8px 0;border-bottom:1px solid #f0ece4;font-size:13px">${i.name}</td>
     <td style="padding:8px 0;border-bottom:1px solid #f0ece4;text-align:center;font-size:13px">${i.quantity}</td>
     <td style="padding:8px 0;border-bottom:1px solid #f0ece4;text-align:right;font-size:13px;font-weight:600">Rs. ${(i.price*i.quantity).toLocaleString()}</td></tr>`
  ).join('')

  const bankSection = order.payment_method === 'meezan' ? `
    <div style="background:#fffdf5;border:1px solid #c9a84c;padding:16px;border-radius:4px;margin-top:16px">
      <p style="font-size:13px;font-weight:600;color:#1a1a2e;margin-bottom:12px">🏦 Bank Transfer Details</p>
      <p style="font-size:12px;color:#4a4a6a;line-height:1.8">
        Bank: <strong>${BANK.name}</strong><br>
        Account Name: <strong>${BANK.accountName}</strong><br>
        Account Number: <strong>${BANK.accountNumber}</strong><br>
        IBAN: <strong>${BANK.iban}</strong><br>
        Amount: <strong>Rs. ${order.total.toLocaleString()}</strong>
      </p>
      <p style="font-size:11px;color:#7a6028;margin-top:10px">After transfer, send screenshot on WhatsApp: <strong>${WHATSAPP.display}</strong> with order number <strong>${order.order_number}</strong></p>
    </div>` : ''

  return `
<div style="font-family:Inter,sans-serif;max-width:560px;margin:0 auto;background:#f8f6f2;padding:32px">
  <div style="background:#0d1b2e;padding:24px;text-align:center;margin-bottom:24px;border-bottom:3px solid #c9a84c">
    <h1 style="font-family:Georgia,serif;font-size:24px;color:#c9a84c;letter-spacing:3px;margin:0">ZALMASH</h1>
    <p style="color:rgba(255,255,255,0.5);font-size:11px;margin:6px 0 0;letter-spacing:2px;text-transform:uppercase">Order Confirmation</p>
  </div>
  <div style="background:#fff;padding:24px;border:1px solid #e4ddd0;border-radius:4px">
    <h2 style="font-size:18px;color:#1a1a2e;margin:0 0 6px">Thank you, ${order.customer_name}! 🎉</h2>
    <p style="color:rgba(26,26,46,0.6);font-size:13px;margin:0 0 20px">Your order <strong style="color:#c9a84c">${order.order_number}</strong> has been received and is being processed.</p>
    <table style="width:100%;border-collapse:collapse">
      <thead><tr style="border-bottom:2px solid #c9a84c">
        <th style="text-align:left;padding-bottom:8px;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#1a1a2e">Product</th>
        <th style="text-align:center;padding-bottom:8px;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#1a1a2e">Qty</th>
        <th style="text-align:right;padding-bottom:8px;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#1a1a2e">Price</th>
      </tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <div style="margin-top:16px;padding-top:16px;border-top:1px solid #e4ddd0">
      <div style="display:flex;justify-content:space-between;font-size:13px;color:rgba(26,26,46,0.6);margin-bottom:4px"><span>Subtotal</span><span>Rs. ${order.subtotal.toLocaleString()}</span></div>
      <div style="display:flex;justify-content:space-between;font-size:13px;color:rgba(26,26,46,0.6);margin-bottom:12px"><span>Delivery</span><span style="color:${order.delivery_fee===0?'#16a34a':'inherit'}">${order.delivery_fee===0?'Free':'Rs. '+order.delivery_fee.toLocaleString()}</span></div>
      <div style="display:flex;justify-content:space-between;font-size:16px;font-weight:700;color:#1a1a2e"><span>Total</span><span>Rs. ${order.total.toLocaleString()}</span></div>
      <p style="font-size:12px;color:rgba(26,26,46,0.5);margin-top:8px">Payment: <strong>${order.payment_method==='cod'?'Cash on Delivery':order.payment_method==='meezan'?'Meezan Bank Transfer':order.payment_method}</strong></p>
    </div>
    ${bankSection}
  </div>
  <div style="text-align:center;margin-top:24px;padding:20px;background:#0d1b2e;border-radius:4px">
    <p style="font-size:13px;color:rgba(255,255,255,0.7);margin:0 0 12px">Questions? We're here to help!</p>
    <a href="${WHATSAPP.link}" style="display:inline-flex;align-items:center;gap:8px;background:#25D366;color:#fff;padding:10px 20px;font-size:12px;font-weight:600;border-radius:2px;text-decoration:none">
      WhatsApp ${WHATSAPP.display}
    </a>
  </div>
  <p style="text-align:center;font-size:11px;color:rgba(26,26,46,0.3);margin-top:16px">© 2024 ${BRAND.name} · ${BRAND.url}</p>
</div>`
}
