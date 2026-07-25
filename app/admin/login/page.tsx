'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function AdminLogin() {
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true); setError('')
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      const data = await res.json()
      if (data.success) {
        router.push('/admin/dashboard')
      } else {
        setError(data.error || 'Invalid password')
      }
    } catch { setError('Connection error') }
    finally { setLoading(false) }
  }

  return (
    <div style={{ minHeight:'100vh', background:'var(--nv)', display:'flex', alignItems:'center', justifyContent:'center', padding:'24px' }}>
      <div style={{ width:'100%', maxWidth:'380px' }}>
        {/* Logo */}
        <div style={{ textAlign:'center', marginBottom:'40px' }}>
          <div style={{ width:'64px', height:'64px', border:'2px solid var(--gd)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'Georgia,serif', fontSize:'28px', fontWeight:700, color:'var(--gd)', margin:'0 auto 16px' }}>Z</div>
          <h1 style={{ fontFamily:'Georgia,serif', fontSize:'24px', color:'var(--wh)', letterSpacing:'2px' }}>ZALMASH</h1>
          <p style={{ fontSize:'12px', color:'rgba(255,255,255,0.4)', letterSpacing:'2px', textTransform:'uppercase', marginTop:'4px' }}>Admin Panel</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.08)', borderRadius:'8px', padding:'32px' }}>
          <label style={{ display:'block', fontSize:'11px', letterSpacing:'2px', textTransform:'uppercase', color:'rgba(255,255,255,0.5)', marginBottom:'8px' }}>
            Admin Password
          </label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Enter your admin password"
            required
            autoFocus
            style={{ width:'100%', background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.12)', padding:'12px 14px', fontSize:'14px', color:'var(--wh)', outline:'none', borderRadius:'4px', marginBottom:'16px' }}
          />
          {error && (
            <div style={{ background:'rgba(239,68,68,0.1)', border:'1px solid rgba(239,68,68,0.3)', color:'#fca5a5', padding:'10px 14px', borderRadius:'4px', fontSize:'13px', marginBottom:'16px' }}>
              {error}
            </div>
          )}
          <button type="submit" disabled={loading}
            style={{ width:'100%', background:'var(--gd)', color:'var(--nv)', border:'none', padding:'13px', fontSize:'12px', letterSpacing:'2px', textTransform:'uppercase', fontWeight:700, cursor:loading?'wait':'pointer', borderRadius:'4px', opacity:loading?0.7:1 }}>
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <p style={{ textAlign:'center', fontSize:'11px', color:'rgba(255,255,255,0.2)', marginTop:'24px' }}>
          🔒 Secure admin access · zalmash.com
        </p>
      </div>
    </div>
  )
}
