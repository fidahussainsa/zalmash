import { cookies } from 'next/headers'

const COOKIE_NAME = 'zalmash_admin'
const SECRET     = process.env.JWT_SECRET || 'fallback-dev-secret-change-in-prod'
const MAX_AGE    = 60 * 60 * 8 // 8 hours

// Simple HMAC-based token — no external JWT library needed
async function hmac(msg: string): Promise<string> {
  const enc  = new TextEncoder()
  const key  = await crypto.subtle.importKey('raw', enc.encode(SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const sig  = await crypto.subtle.sign('HMAC', key, enc.encode(msg))
  return Buffer.from(sig).toString('hex')
}

export async function createAdminToken(): Promise<string> {
  const payload = JSON.stringify({ role: 'admin', exp: Date.now() + MAX_AGE * 1000 })
  const b64     = Buffer.from(payload).toString('base64url')
  const sig     = await hmac(b64)
  return `${b64}.${sig}`
}

export async function verifyAdminToken(token: string): Promise<boolean> {
  try {
    const [b64, sig] = token.split('.')
    if (!b64 || !sig) return false
    const expected = await hmac(b64)
    if (sig !== expected) return false
    const { exp } = JSON.parse(Buffer.from(b64, 'base64url').toString())
    return Date.now() < exp
  } catch {
    return false
  }
}

export async function getAdminSession(): Promise<boolean> {
  try {
    const token = (await cookies()).get(COOKIE_NAME)?.value
    if (!token) return false
    return verifyAdminToken(token)
  } catch {
    return false
  }
}

export { COOKIE_NAME, MAX_AGE }
