'use client'
import { useEffect, useState } from 'react'

type Stats = {
  totalOrders: number; pendingOrders: number; totalProducts: number
  activeProducts: number; totalLeads: number; totalRevenue: number
  recentOrders: { order_number:string; total:number; status:string; customer_name:string; customer_city:string; created_at:string }[]
}

const STATUS_COLORS: Record<string,string> = {
  pending:'#f59e0b', confirmed:'#3b82f6', processing:'#8b5cf6',
  shipped:'#06b6d4', delivered:'#10b981', cancelled:'#ef4444',
}

export default function AdminDashboard() {
  const [stats, setStats]     = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/admin/stats').then(r => r.json()).then(d => { setStats(d); setLoading(false) })
  }, [])

  if (loading) return (
    <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', background:'var(--admin-bg)' }}>
      <div style={{ textAlign:'center', color:'var(--txm)' }}>
        <i className="ti ti-loader" style={{ fontSize:'32px', display:'block', marginBottom:'12px', animation:'spin 1s linear infinite' }} />
        Loading dashboard…
      </div>
    </div>
  )

  const CARDS = [
    { label:'Total Revenue', value:`Rs. ${(stats?.totalRevenue||0).toLocaleString()}`, icon:'ti-currency-rupee', color:'#10b981', bg:'#ecfdf5' },
    { label:'Total Orders', value:stats?.totalOrders||0, icon:'ti-shopping-cart', color:'#3b82f6', bg:'#eff6ff' },
    { label:'Pending Orders', value:stats?.pendingOrders||0, icon:'ti-clock', color:'#f59e0b', bg:'#fffbeb' },
    { label:'Active Products', value:`${stats?.activeProducts||0} / ${stats?.totalProducts||0}`, icon:'ti-package', color:'#8b5cf6', bg:'#f5f3ff' },
    { label:'WhatsApp Leads', value:stats?.totalLeads||0, icon:'ti-brand-whatsapp', color:'#25D366', bg:'#f0fdf4' },
  ]

  return (
    <div style={{ padding:'32px', background:'var(--admin-bg)', minHeight:'100vh' }}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>

      {/* Header */}
      <div style={{ marginBottom:'32px' }}>
        <h1 style={{ fontFamily:'Georgia,serif', fontSize:'24px', color:'var(--tx)', marginBottom:'4px' }}>Dashboard</h1>
        <p style={{ fontSize:'13px', color:'var(--txm)' }}>Welcome back, Fida. Here's your store overview.</p>
      </div>

      {/* Stat Cards */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap:'16px', marginBottom:'32px' }}>
        {CARDS.map(c => (
          <div key={c.label} style={{ background:'var(--wh)', border:'1px solid var(--bd)', borderRadius:'8px', padding:'20px', borderTop:`3px solid ${c.color}` }}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'12px' }}>
              <span style={{ fontSize:'12px', color:'var(--txm)', fontWeight:500, textTransform:'uppercase', letterSpacing:'0.5px' }}>{c.label}</span>
              <div style={{ width:'36px', height:'36px', borderRadius:'8px', background:c.bg, display:'flex', alignItems:'center', justifyContent:'center' }}>
                <i className={`ti ${c.icon}`} style={{ fontSize:'18px', color:c.color }} />
              </div>
            </div>
            <div style={{ fontSize:'24px', fontWeight:700, color:'var(--tx)' }}>{c.value}</div>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div style={{ background:'var(--wh)', border:'1px solid var(--bd)', borderRadius:'8px', overflow:'hidden' }}>
        <div style={{ padding:'20px 24px', borderBottom:'1px solid var(--bd)', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <h2 style={{ fontSize:'15px', fontWeight:600, color:'var(--tx)' }}>Recent Orders</h2>
          <a href="/admin/orders" style={{ fontSize:'12px', color:'var(--gd)', fontWeight:500 }}>View all →</a>
        </div>
        <table style={{ width:'100%', borderCollapse:'collapse' }}>
          <thead>
            <tr style={{ background:'var(--of)' }}>
              {['Order','Customer','City','Amount','Status','Date'].map(h => (
                <th key={h} style={{ padding:'10px 16px', textAlign:'left', fontSize:'11px', fontWeight:600, color:'var(--txm)', textTransform:'uppercase', letterSpacing:'0.5px' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {(stats?.recentOrders||[]).length === 0 && (
              <tr><td colSpan={6} style={{ padding:'32px', textAlign:'center', color:'var(--txm)' }}>No orders yet</td></tr>
            )}
            {(stats?.recentOrders||[]).map(o => (
              <tr key={o.order_number} style={{ borderBottom:'1px solid var(--bd)' }}
                onMouseEnter={e=>(e.currentTarget.style.background='var(--of)')}
                onMouseLeave={e=>(e.currentTarget.style.background='')}>
                <td style={{ padding:'12px 16px', fontSize:'13px', fontWeight:600, color:'var(--gd4)' }}>{o.order_number}</td>
                <td style={{ padding:'12px 16px', fontSize:'13px', color:'var(--tx)' }}>{o.customer_name}</td>
                <td style={{ padding:'12px 16px', fontSize:'13px', color:'var(--txm)' }}>{o.customer_city}</td>
                <td style={{ padding:'12px 16px', fontSize:'13px', fontWeight:600 }}>Rs. {o.total.toLocaleString()}</td>
                <td style={{ padding:'12px 16px' }}>
                  <span style={{ background:`${STATUS_COLORS[o.status]}20`, color:STATUS_COLORS[o.status], fontSize:'11px', fontWeight:600, padding:'3px 10px', borderRadius:'20px', textTransform:'capitalize' }}>
                    {o.status}
                  </span>
                </td>
                <td style={{ padding:'12px 16px', fontSize:'12px', color:'var(--txm)' }}>
                  {new Date(o.created_at).toLocaleDateString('en-PK', { day:'numeric', month:'short' })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Quick actions */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'16px', marginTop:'24px' }}>
        {[
          { icon:'ti-plus', label:'Add New Product', href:'/admin/products/new', color:'var(--nv)' },
          { icon:'ti-brand-whatsapp', label:'Open WhatsApp', href:'https://wa.me/923110991387', color:'#25D366' },
          { icon:'ti-external-link', label:'View Live Store', href:'/', color:'var(--gd4)' },
        ].map(a => (
          <a key={a.label} href={a.href} target={a.href.startsWith('http')?'_blank':undefined}
            style={{ display:'flex', alignItems:'center', gap:'12px', background:'var(--wh)', border:'1px solid var(--bd)', borderRadius:'8px', padding:'16px 20px', color:'var(--tx)', textDecoration:'none', fontSize:'13px', fontWeight:500, transition:'all 0.15s' }}
            onMouseEnter={e=>{(e.currentTarget as HTMLAnchorElement).style.borderColor=a.color;(e.currentTarget as HTMLAnchorElement).style.boxShadow=`0 0 0 3px ${a.color}20`}}
            onMouseLeave={e=>{(e.currentTarget as HTMLAnchorElement).style.borderColor='var(--bd)';(e.currentTarget as HTMLAnchorElement).style.boxShadow='none'}}>
            <div style={{ width:'36px', height:'36px', background:`${a.color}15`, borderRadius:'8px', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <i className={`ti ${a.icon}`} style={{ fontSize:'18px', color:a.color }} />
            </div>
            {a.label}
          </a>
        ))}
      </div>
    </div>
  )
}
