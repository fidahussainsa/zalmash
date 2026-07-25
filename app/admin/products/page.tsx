'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'

type Product = {
  id:string; name:string; slug:string; price:number; compare_at_price:number|null
  category:string; image_url:string|null; stock:number; is_active:boolean
  badge:string|null; rating:number; review_count:number; created_at:string
}

const CAT_LABELS: Record<string,string> = {
  kitchen:'Kitchen', home_decor:'Home Decor', pets:'Pets',
  handbags:'Handbags', skincare:'Skin Care', gift_packs:'Gift Packs',
}

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading]   = useState(true)
  const [filter, setFilter]     = useState('all')
  const [deleting, setDeleting] = useState<string|null>(null)

  useEffect(() => { loadProducts() }, [])

  async function loadProducts() {
    setLoading(true)
    const res = await fetch('/api/admin/products')
    const d   = await res.json()
    setProducts(d.products || [])
    setLoading(false)
  }

  async function toggleActive(id: string, current: boolean) {
    const res = await fetch(`/api/admin/products/${id}`, {
      method:'PATCH', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ is_active: !current }),
    })
    if (res.ok) setProducts(prev => prev.map(p => p.id===id ? {...p, is_active: !current} : p))
  }

  async function deleteProduct(id: string, name: string) {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return
    setDeleting(id)
    const res = await fetch(`/api/admin/products/${id}`, { method:'DELETE' })
    if (res.ok) setProducts(prev => prev.filter(p => p.id !== id))
    setDeleting(null)
  }

  const filtered = filter==='all' ? products : filter==='active' ? products.filter(p=>p.is_active) : products.filter(p=>!p.is_active)

  return (
    <div style={{ padding:'32px', background:'var(--admin-bg)', minHeight:'100vh' }}>
      {/* Header */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'28px' }}>
        <div>
          <h1 style={{ fontFamily:'Georgia,serif', fontSize:'24px', color:'var(--tx)', marginBottom:'4px' }}>Products</h1>
          <p style={{ fontSize:'13px', color:'var(--txm)' }}>{products.length} total · {products.filter(p=>p.is_active).length} active</p>
        </div>
        <Link href="/admin/products/new"
          style={{ display:'inline-flex', alignItems:'center', gap:'8px', background:'var(--nv)', color:'var(--gd)', padding:'11px 20px', borderRadius:'6px', fontSize:'13px', fontWeight:600, textDecoration:'none' }}>
          <i className="ti ti-plus" /> Add Product
        </Link>
      </div>

      {/* Filter tabs */}
      <div style={{ display:'flex', gap:'0', background:'var(--wh)', border:'1px solid var(--bd)', borderRadius:'6px', width:'fit-content', marginBottom:'20px', overflow:'hidden' }}>
        {[['all','All'],['active','Active'],['inactive','Inactive']].map(([k,l]) => (
          <button key={k} onClick={()=>setFilter(k)}
            style={{ padding:'9px 18px', fontSize:'12px', fontWeight:500, background:filter===k?'var(--nv)':'transparent', color:filter===k?'var(--gd)':'var(--txm)', border:'none', cursor:'pointer', borderRight:'1px solid var(--bd)', letterSpacing:'0.5px' }}>
            {l}
          </button>
        ))}
      </div>

      {/* Table */}
      <div style={{ background:'var(--wh)', border:'1px solid var(--bd)', borderRadius:'8px', overflow:'hidden' }}>
        {loading ? (
          <div style={{ padding:'48px', textAlign:'center', color:'var(--txm)' }}>Loading products…</div>
        ) : filtered.length === 0 ? (
          <div style={{ padding:'64px', textAlign:'center' }}>
            <i className="ti ti-package" style={{ fontSize:'48px', display:'block', marginBottom:'12px', color:'var(--bd)' }} />
            <p style={{ color:'var(--txm)', marginBottom:'16px' }}>No products found</p>
            <Link href="/admin/products/new" style={{ color:'var(--gd)', fontWeight:500, fontSize:'13px' }}>+ Add your first product</Link>
          </div>
        ) : (
          <table style={{ width:'100%', borderCollapse:'collapse' }}>
            <thead>
              <tr style={{ background:'var(--of)', borderBottom:'1px solid var(--bd)' }}>
                {['Product','Category','Price','Stock','Badge','Status','Actions'].map(h => (
                  <th key={h} style={{ padding:'11px 16px', textAlign:'left', fontSize:'11px', fontWeight:600, color:'var(--txm)', textTransform:'uppercase', letterSpacing:'0.5px', whiteSpace:'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id} style={{ borderBottom:'1px solid var(--bd)', opacity:p.is_active?1:0.5 }}
                  onMouseEnter={e=>(e.currentTarget.style.background='#fafafa')}
                  onMouseLeave={e=>(e.currentTarget.style.background='')}>
                  {/* Product name + image */}
                  <td style={{ padding:'12px 16px' }}>
                    <div style={{ display:'flex', alignItems:'center', gap:'12px' }}>
                      <div style={{ width:'44px', height:'44px', background:'var(--of2)', borderRadius:'6px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'22px', flexShrink:0, overflow:'hidden' }}>
                        {p.image_url ? <img src={p.image_url} alt={p.name} style={{ width:'100%', height:'100%', objectFit:'cover' }} /> : '🛒'}
                      </div>
                      <div>
                        <div style={{ fontSize:'13px', fontWeight:600, color:'var(--tx)', marginBottom:'2px' }}>{p.name}</div>
                        <div style={{ fontSize:'11px', color:'var(--txl)' }}>⭐ {p.rating} ({p.review_count})</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding:'12px 16px', fontSize:'12px', color:'var(--txm)' }}>{CAT_LABELS[p.category]||p.category}</td>
                  <td style={{ padding:'12px 16px' }}>
                    <div style={{ fontSize:'13px', fontWeight:600 }}>Rs. {p.price.toLocaleString()}</div>
                    {p.compare_at_price && <div style={{ fontSize:'11px', color:'var(--txl)', textDecoration:'line-through' }}>Rs. {p.compare_at_price.toLocaleString()}</div>}
                  </td>
                  <td style={{ padding:'12px 16px' }}>
                    <span style={{ fontSize:'13px', fontWeight:600, color:p.stock===0?'#ef4444':p.stock<10?'#f59e0b':'var(--tx)' }}>{p.stock}</span>
                  </td>
                  <td style={{ padding:'12px 16px' }}>
                    {p.badge && <span style={{ background:'var(--gd)', color:'var(--nv)', fontSize:'10px', padding:'2px 8px', borderRadius:'2px', fontWeight:600 }}>{p.badge}</span>}
                  </td>
                  {/* Toggle switch */}
                  <td style={{ padding:'12px 16px' }}>
                    <button onClick={() => toggleActive(p.id, p.is_active)}
                      style={{ display:'flex', alignItems:'center', gap:'8px', background:'transparent', border:`1px solid ${p.is_active?'#10b981':'#d1d5db'}`, borderRadius:'20px', padding:'5px 12px', cursor:'pointer', color:p.is_active?'#10b981':'var(--txm)', fontSize:'12px', fontWeight:500 }}>
                      <span style={{ width:'8px', height:'8px', borderRadius:'50%', background:p.is_active?'#10b981':'#d1d5db', display:'inline-block' }} />
                      {p.is_active ? 'Active' : 'Inactive'}
                    </button>
                  </td>
                  {/* Actions */}
                  <td style={{ padding:'12px 16px' }}>
                    <div style={{ display:'flex', gap:'6px' }}>
                      <Link href={`/admin/products/${p.id}`}
                        style={{ display:'inline-flex', alignItems:'center', gap:'4px', padding:'6px 12px', background:'var(--nv)', color:'var(--gd)', borderRadius:'4px', fontSize:'12px', fontWeight:500, textDecoration:'none' }}>
                        <i className="ti ti-edit" style={{ fontSize:'14px' }} /> Edit
                      </Link>
                      <button onClick={() => deleteProduct(p.id, p.name)} disabled={deleting===p.id}
                        style={{ display:'inline-flex', alignItems:'center', gap:'4px', padding:'6px 10px', background:'#fef2f2', color:'#ef4444', border:'1px solid #fecaca', borderRadius:'4px', fontSize:'12px', fontWeight:500, cursor:deleting===p.id?'wait':'pointer' }}>
                        <i className="ti ti-trash" style={{ fontSize:'14px' }} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
