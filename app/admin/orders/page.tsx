'use client'
import { useEffect, useState } from 'react'

type OrderItem = { name:string; price:number; quantity:number }
type Order = {
  id:string; order_number:string; customer_name:string; customer_phone:string
  customer_email:string|null; customer_address:string; customer_city:string
  items:OrderItem[]; subtotal:number; delivery_fee:number; total:number
  payment_method:string; status:string; notes:string|null; created_at:string
}

const STATUSES = ['pending','confirmed','processing','shipped','delivered','cancelled']
const STATUS_COLORS: Record<string,string> = {
  pending:'#f59e0b', confirmed:'#3b82f6', processing:'#8b5cf6',
  shipped:'#06b6d4', delivered:'#10b981', cancelled:'#ef4444',
}
const PAYMENT_LABELS: Record<string,string> = {
  cod:'Cash on Delivery', meezan:'Meezan Bank Transfer', easypaisa:'EasyPaisa', jazzcash:'JazzCash',
}

export default function AdminOrders() {
  const [orders, setOrders]   = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter]   = useState('all')
  const [expanded, setExpanded] = useState<string|null>(null)
  const [updating, setUpdating] = useState<string|null>(null)

  useEffect(() => { loadOrders() }, [filter])

  async function loadOrders() {
    setLoading(true)
    const res = await fetch(`/api/admin/orders?status=${filter}`)
    const d   = await res.json()
    setOrders(d.orders || [])
    setLoading(false)
  }

  async function updateStatus(id: string, status: string) {
    setUpdating(id)
    const res = await fetch('/api/admin/orders', {
      method:'PATCH', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ id, status }),
    })
    if (res.ok) setOrders(prev => prev.map(o => o.id===id ? {...o, status} : o))
    setUpdating(null)
  }

  return (
    <div style={{ padding:'32px', background:'var(--admin-bg)', minHeight:'100vh' }}>
      <div style={{ marginBottom:'28px' }}>
        <h1 style={{ fontFamily:'Georgia,serif', fontSize:'24px', color:'var(--tx)', marginBottom:'4px' }}>Orders</h1>
        <p style={{ fontSize:'13px', color:'var(--txm)' }}>{orders.length} order{orders.length!==1?'s':''}</p>
      </div>

      {/* Status filter tabs */}
      <div style={{ display:'flex', gap:'0', background:'var(--wh)', border:'1px solid var(--bd)', borderRadius:'6px', width:'fit-content', marginBottom:'20px', overflow:'hidden', flexWrap:'wrap' }}>
        {['all', ...STATUSES].map(s => (
          <button key={s} onClick={()=>setFilter(s)}
            style={{ padding:'9px 16px', fontSize:'12px', fontWeight:500, background:filter===s?'var(--nv)':'transparent', color:filter===s?'var(--gd)':'var(--txm)', border:'none', cursor:'pointer', borderRight:'1px solid var(--bd)', textTransform:'capitalize' }}>
            {s}
          </button>
        ))}
      </div>

      {/* Orders list */}
      <div style={{ display:'flex', flexDirection:'column', gap:'12px' }}>
        {loading ? (
          <div style={{ padding:'48px', textAlign:'center', color:'var(--txm)', background:'var(--wh)', borderRadius:'8px' }}>Loading orders…</div>
        ) : orders.length === 0 ? (
          <div style={{ padding:'64px', textAlign:'center', background:'var(--wh)', borderRadius:'8px' }}>
            <i className="ti ti-shopping-cart-off" style={{ fontSize:'48px', display:'block', marginBottom:'12px', color:'var(--bd)' }} />
            <p style={{ color:'var(--txm)' }}>No orders in this category</p>
          </div>
        ) : (
          orders.map(o => (
            <div key={o.id} style={{ background:'var(--wh)', border:'1px solid var(--bd)', borderRadius:'8px', overflow:'hidden' }}>
              {/* Row header — always visible */}
              <div onClick={() => setExpanded(expanded===o.id?null:o.id)}
                style={{ display:'grid', gridTemplateColumns:'140px 1fr 140px 100px 160px 32px', gap:'16px', alignItems:'center', padding:'16px 20px', cursor:'pointer' }}>
                <span style={{ fontSize:'13px', fontWeight:700, color:'var(--gd4)' }}>{o.order_number}</span>
                <div>
                  <div style={{ fontSize:'13px', fontWeight:600, color:'var(--tx)' }}>{o.customer_name}</div>
                  <div style={{ fontSize:'11px', color:'var(--txm)' }}>{o.customer_phone} · {o.customer_city}</div>
                </div>
                <span style={{ fontSize:'13px', fontWeight:700 }}>Rs. {o.total.toLocaleString()}</span>
                <span style={{ fontSize:'11px', color:'var(--txm)' }}>{new Date(o.created_at).toLocaleDateString('en-PK',{day:'numeric',month:'short'})}</span>

                {/* Status dropdown */}
                <select value={o.status} onClick={e=>e.stopPropagation()} onChange={e=>updateStatus(o.id, e.target.value)} disabled={updating===o.id}
                  style={{ background:`${STATUS_COLORS[o.status]}15`, color:STATUS_COLORS[o.status], border:`1px solid ${STATUS_COLORS[o.status]}40`, borderRadius:'6px', padding:'6px 10px', fontSize:'12px', fontWeight:600, cursor:'pointer', textTransform:'capitalize' }}>
                  {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>

                <i className={`ti ti-chevron-${expanded===o.id?'up':'down'}`} style={{ fontSize:'18px', color:'var(--txm)' }} />
              </div>

              {/* Expanded details */}
              {expanded === o.id && (
                <div style={{ borderTop:'1px solid var(--bd)', padding:'20px', background:'var(--of)', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'24px' }}>
                  <div>
                    <h4 style={{ fontSize:'11px', textTransform:'uppercase', letterSpacing:'1px', color:'var(--txm)', marginBottom:'10px' }}>Delivery Details</h4>
                    <p style={{ fontSize:'13px', color:'var(--tx)', lineHeight:1.8 }}>
                      <strong>{o.customer_name}</strong><br />
                      {o.customer_phone}{o.customer_email && <> · {o.customer_email}</>}<br />
                      {o.customer_address}, {o.customer_city}
                    </p>
                    {o.notes && <p style={{ fontSize:'12px', color:'var(--txm)', marginTop:'8px', fontStyle:'italic' }}>Note: {o.notes}</p>}
                    <a href={`https://wa.me/${o.customer_phone.replace(/[^0-9]/g,'')}`} target="_blank" rel="noopener noreferrer"
                      style={{ display:'inline-flex', alignItems:'center', gap:'6px', marginTop:'12px', background:'#25D366', color:'#fff', padding:'7px 14px', borderRadius:'4px', fontSize:'12px', fontWeight:600, textDecoration:'none' }}>
                      <i className="ti ti-brand-whatsapp" /> Message Customer
                    </a>
                  </div>
                  <div>
                    <h4 style={{ fontSize:'11px', textTransform:'uppercase', letterSpacing:'1px', color:'var(--txm)', marginBottom:'10px' }}>Items ({o.items.length})</h4>
                    {o.items.map((item,i) => (
                      <div key={i} style={{ display:'flex', justifyContent:'space-between', fontSize:'13px', padding:'4px 0', color:'var(--tx)' }}>
                        <span>{item.name} × {item.quantity}</span>
                        <span style={{ fontWeight:600 }}>Rs. {(item.price*item.quantity).toLocaleString()}</span>
                      </div>
                    ))}
                    <div style={{ borderTop:'1px solid var(--bd)', marginTop:'8px', paddingTop:'8px' }}>
                      <div style={{ display:'flex', justifyContent:'space-between', fontSize:'12px', color:'var(--txm)' }}>
                        <span>Subtotal</span><span>Rs. {o.subtotal.toLocaleString()}</span>
                      </div>
                      <div style={{ display:'flex', justifyContent:'space-between', fontSize:'12px', color:'var(--txm)' }}>
                        <span>Delivery</span><span>{o.delivery_fee===0?'Free':`Rs. ${o.delivery_fee}`}</span>
                      </div>
                      <div style={{ display:'flex', justifyContent:'space-between', fontSize:'14px', fontWeight:700, marginTop:'4px' }}>
                        <span>Total</span><span>Rs. {o.total.toLocaleString()}</span>
                      </div>
                      <div style={{ fontSize:'11px', color:'var(--gd4)', marginTop:'6px', fontWeight:600 }}>
                        Payment: {PAYMENT_LABELS[o.payment_method] || o.payment_method}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
