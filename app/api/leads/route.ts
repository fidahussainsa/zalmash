import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, phone, message, source, product_interest } = body
    if (!name || !phone) return NextResponse.json({ error: 'Name and phone required' }, { status: 400 })
    const supabase = createServiceClient()
    await supabase.from('leads').insert({
      name: String(name).slice(0,200),
      phone: String(phone).slice(0,20),
      message: message ? String(message).slice(0,1000) : null,
      source: source || 'whatsapp_btn',
      product_interest: product_interest ? String(product_interest).slice(0,200) : null,
    })
    return NextResponse.json({ success: true })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Failed' }, { status: 500 })
  }
}
