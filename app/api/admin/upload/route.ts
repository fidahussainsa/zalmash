import { NextRequest, NextResponse } from 'next/server'
import { getAdminSession } from '@/lib/admin-auth'
import { createServiceClient } from '@/lib/supabase'

const BUCKET = 'products'
const MAX_MB = 5

export async function POST(req: NextRequest) {
  if (!(await getAdminSession()))
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const form = await req.formData()
    const file = form.get('file') as File | null
    if (!file) return NextResponse.json({ error: 'No file provided' }, { status: 400 })

    // Validate type
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
    if (!allowed.includes(file.type))
      return NextResponse.json({ error: 'Only JPEG, PNG, WebP and GIF allowed' }, { status: 400 })

    // Validate size
    if (file.size > MAX_MB * 1024 * 1024)
      return NextResponse.json({ error: `File too large. Max ${MAX_MB}MB.` }, { status: 400 })

    const supabase = createServiceClient()

    // Create bucket if not exists
    await supabase.storage.createBucket(BUCKET, { public: true }).catch(() => {})

    const ext      = file.name.split('.').pop() || 'jpg'
    const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
    const bytes    = await file.arrayBuffer()

    const { error: upErr } = await supabase.storage
      .from(BUCKET)
      .upload(filename, bytes, { contentType: file.type, upsert: false })

    if (upErr) throw upErr

    const { data: { publicUrl } } = supabase.storage.from(BUCKET).getPublicUrl(filename)

    return NextResponse.json({ url: publicUrl })
  } catch (err: unknown) {
    console.error('Upload error:', err)
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 })
  }
}
