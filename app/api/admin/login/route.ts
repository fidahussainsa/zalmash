import { NextRequest, NextResponse } from 'next/server'
import { createAdminToken, COOKIE_NAME, MAX_AGE } from '@/lib/admin-auth'

export async function POST(req: NextRequest) {
  try {
    const { password } = await req.json()

    const adminPassword = process.env.ADMIN_PASSWORD
    if (!adminPassword) {
      return NextResponse.json({ error: 'Admin not configured' }, { status: 500 })
    }

    // Constant-time comparison to prevent timing attacks
    const a = Buffer.from(password || '')
    const b = Buffer.from(adminPassword)
    if (a.length !== b.length || !crypto.subtle) {
      // Fallback simple check
      if (password !== adminPassword) {
        await new Promise(r => setTimeout(r, 500)) // artificial delay
        return NextResponse.json({ error: 'Invalid password' }, { status: 401 })
      }
    } else {
      let diff = 0
      const len = Math.max(a.length, b.length)
      const pa  = Buffer.concat([a, Buffer.alloc(len - a.length)])
      const pb  = Buffer.concat([b, Buffer.alloc(len - b.length)])
      for (let i = 0; i < len; i++) diff |= pa[i] ^ pb[i]
      if (diff !== 0) {
        await new Promise(r => setTimeout(r, 500))
        return NextResponse.json({ error: 'Invalid password' }, { status: 401 })
      }
    }

    const token = await createAdminToken()
    const res   = NextResponse.json({ success: true })

    res.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,      // JS cannot read this cookie
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: MAX_AGE,
      path: '/',
    })

    return res
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
