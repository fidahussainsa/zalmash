import { NextRequest, NextResponse } from 'next/server'
import { verifyAdminToken, COOKIE_NAME } from '@/lib/admin-auth'

const rateLimitMap = new Map<string, { count: number; resetAt: number }>()

function rateLimit(key: string, limit: number, windowMs: number): boolean {
  const now   = Date.now()
  const entry = rateLimitMap.get(key)
  if (!entry || now > entry.resetAt) { rateLimitMap.set(key, { count: 1, resetAt: now + windowMs }); return true }
  if (entry.count >= limit) return false
  entry.count++
  return true
}

setInterval(() => {
  const now = Date.now()
  for (const [k, v] of rateLimitMap.entries()) if (now > v.resetAt) rateLimitMap.delete(k)
}, 5 * 60 * 1000)

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '127.0.0.1'

  // ── Protect /admin/* pages ──────────────────────────────
  if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
    const token = req.cookies.get(COOKIE_NAME)?.value
    const valid = token ? await verifyAdminToken(token) : false
    if (!valid) {
      const url = req.nextUrl.clone()
      url.pathname = '/admin/login'
      return NextResponse.redirect(url)
    }
  }

  // ── API rate limiting ───────────────────────────────────
  if (pathname.startsWith('/api/')) {
    if (pathname.startsWith('/api/orders') && !rateLimit(`${ip}:orders`, 10, 60*60*1000))
      return NextResponse.json({ error: 'Too many requests. Please WhatsApp us.' }, { status: 429 })
    if (pathname.startsWith('/api/leads') && !rateLimit(`${ip}:leads`, 20, 60*60*1000))
      return NextResponse.json({ error: 'Too many requests.' }, { status: 429 })
    // Rate limit admin login attempts — 5 per 15 min
    if (pathname === '/api/admin/login' && !rateLimit(`${ip}:adminlogin`, 5, 15*60*1000))
      return NextResponse.json({ error: 'Too many login attempts. Try again in 15 minutes.' }, { status: 429 })

    // Block bad bots
    const ua = req.headers.get('user-agent') || ''
    if (['python-requests','curl/','wget/','scrapy','libwww'].some(b => ua.toLowerCase().includes(b)))
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  // ── Enforce HTTPS in production ─────────────────────────
  if (process.env.NODE_ENV === 'production' && req.headers.get('x-forwarded-proto') === 'http')
    return NextResponse.redirect(`https://${req.headers.get('host')}${pathname}`, 301)

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*', '/api/:path*', '/((?!_next/static|_next/image|favicon.ico).*)'],
}
