import { NextRequest, NextResponse } from 'next/server'
import { getAdminSession } from '@/lib/admin-auth'
import { createServiceClient } from '@/lib/supabase'

function sanitize(v: unknown, max = 500): string {
  return String(v ?? '').replace(/<[^>]*>/g, '').trim().slice(0, max)
}

// PATCH — update product fields
export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  if (!(await getAdminSession()))
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await req.json()
    const supabase = createServiceClient()

    // Build update object — only include fields that were sent
    const update: Record<string, unknown> = {}
    if (body.name !== undefined)             update.name             = sanitize(body.name)
    if (body.description !== undefined)      update.description      = sanitize(body.description, 2000)
    if (body.price !== undefined)            update.price            = Math.max(0, parseInt(body.price) || 0)
    if (body.compare_at_price !== undefined) update.compare_at_price = body.compare_at_price ? Math.max(0, parseInt(body.compare_at_price)) : null
    if (body.category !== undefined)         update.category         = body.category
    if (body.image_url !== undefined)        update.image_url        = body.image_url ? sanitize(body.image_url) : null
    if (body.stock !== undefined)            update.stock            = Math.max(0, parseInt(body.stock) || 0)
    if (body.is_active !== undefined)        update.is_active        = Boolean(body.is_active)
    if (body.badge !== undefined)            update.badge            = body.badge ? sanitize(body.badge, 50) : null
    if (body.images !== undefined)           update.images           = Array.isArray(body.images) ? body.images.slice(0, 10) : []

    const { data, error } = await supabase
      .from('products')
      .update(update)
      .eq('id', params.id)
      .select()
      .single()

    if (error) throw error
    return NextResponse.json({ product: data })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Update failed'
    return NextResponse.json({ error: msg }, { status: 500 })
  }
}

// DELETE — permanently delete product
export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  if (!(await getAdminSession()))
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const supabase = createServiceClient()
  const { error } = await supabase.from('products').delete().eq('id', params.id)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ success: true })
}
