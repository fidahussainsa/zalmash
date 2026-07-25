import { NextRequest, NextResponse } from 'next/server'
import { getAdminSession } from '@/lib/admin-auth'
import { createServiceClient } from '@/lib/supabase'

function sanitize(v: unknown, max = 500): string {
  return String(v ?? '').replace(/<[^>]*>/g, '').trim().slice(0, max)
}

// GET — list all products (admin sees inactive too)
export async function GET(req: NextRequest) {
  if (!(await getAdminSession()))
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const supabase = createServiceClient()
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ products: data })
}

// POST — create product
export async function POST(req: NextRequest) {
  if (!(await getAdminSession()))
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await req.json()
    const supabase = createServiceClient()

    const slug = sanitize(body.slug || body.name)
      .toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')

    const { data, error } = await supabase
      .from('products')
      .insert({
        name:             sanitize(body.name),
        slug,
        description:      sanitize(body.description, 2000),
        price:            Math.max(0, parseInt(body.price) || 0),
        compare_at_price: body.compare_at_price ? Math.max(0, parseInt(body.compare_at_price)) : null,
        category:         ['kitchen','home_decor','pets','handbags','skincare','gift_packs'].includes(body.category) ? body.category : 'kitchen',
        image_url:        body.image_url ? sanitize(body.image_url) : null,
        images:           Array.isArray(body.images) ? body.images.slice(0, 10).map((u: unknown) => sanitize(u)) : [],
        stock:            Math.max(0, parseInt(body.stock) || 0),
        is_active:        body.is_active !== false,
        badge:            body.badge ? sanitize(body.badge, 50) : null,
        rating:           5.0,
        review_count:     0,
      })
      .select()
      .single()

    if (error) throw error
    return NextResponse.json({ product: data })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Failed to create product'
    return NextResponse.json({ error: msg }, { status: 500 })
  }
}
