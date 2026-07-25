'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export type ProductFormData = {
  name: string; slug: string; description: string
  price: string; compare_at_price: string
  category: string; image_url: string; stock: string
  is_active: boolean; badge: string
}

const EMPTY: ProductFormData = {
  name:'', slug:'', description:'', price:'', compare_at_price:'',
  category:'kitchen', image_url:'', stock:'', is_active:true, badge:'',
}

const CATEGORIES = [
  ['kitchen','🥦 Kitchen Gadgets'],['home_decor','🌕 Home Decor'],['pets','🐕 Pets'],
  ['handbags','👜 Hand Bags'],['skincare','✨ Skin Care'],['gift_packs','🎁 Gift Packs'],
]
const BADGES = ['','Best Seller','Popular','New','Top Rated','Hot','Sale','Limited']

type Props = {
  initial?: Partial<ProductFormData>
  productId?: string  // if editing
  title: string
}

export default function ProductForm({ initial, productId, title }: Props) {
  const [form, setForm]         = useState<ProductFormData>({ ...EMPTY, ...initial })
  const [saving, setSaving]     = useState(false)
  const [uploading, setUploading] = useState(false)
  const [error, setError]       = useState('')
  const [success, setSuccess]   = useState('')
  const router = useRouter()

  function set(key: keyof ProductFormData, value: string | boolean) {
    setForm(p => ({ ...p, [key]: value }))
    // Auto-generate slug from name
    if (key === 'name' && !productId) {
      setForm(p => ({ ...p, name: value as string, slug: (value as string).toLowerCase().replace(/\s+/g,'-').replace(/[^a-z0-9-]/g,'') }))
    }
  }

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true); setError('')
    const fd = new FormData()
    fd.append('file', file)
    const res = await fetch('/api/admin/upload', { method:'POST', body:fd })
    const d   = await res.json()
    if (d.url) setForm(p => ({ ...p, image_url: d.url }))
    else setError(d.error || 'Upload failed')
    setUploading(false)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name || !form.price || !form.stock) { setError('Name, price and stock are required'); return }
    setSaving(true); setError(''); setSuccess('')

    const payload = {
      ...form,
      price:            parseInt(form.price),
      compare_at_price: form.compare_at_price ? parseInt(form.compare_at_price) : null,
      stock:            parseInt(form.stock),
    }

    const url    = productId ? `/api/admin/products/${productId}` : '/api/admin/products'
    const method = productId ? 'PATCH' : 'POST'
    const res    = await fetch(url, { method, headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload) })
    const data   = await res.json()

    if (data.product) {
      setSuccess(productId ? 'Product updated!' : 'Product created!')
      if (!productId) setTimeout(() => router.push('/admin/products'), 800)
    } else {
      setError(data.error || 'Save failed')
    }
    setSaving(false)
  }

  const inp = { width:'100%', border:'1px solid var(--bd)', padding:'10px 12px', fontSize:'13px', outline:'none', borderRadius:'6px', color:'var(--tx)', background:'var(--wh)' } as React.CSSProperties
  const lbl = { display:'block', fontSize:'12px', fontWeight:600, color:'var(--tx)', marginBottom:'6px', textTransform:'uppercase' as const, letterSpacing:'0.5px' }
  const card = { background:'var(--wh)', border:'1px solid var(--bd)', borderRadius:'8px', padding:'24px', marginBottom:'20px' } as React.CSSProperties

  return (
    <div style={{ padding:'32px', background:'var(--admin-bg)', minHeight:'100vh' }}>
      <div style={{ maxWidth:'800px' }}>
        {/* Header */}
        <div style={{ display:'flex', alignItems:'center', gap:'16px', marginBottom:'28px' }}>
          <button onClick={() => router.push('/admin/products')}
            style={{ width:'36px', height:'36px', border:'1px solid var(--bd)', background:'var(--wh)', borderRadius:'6px', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer' }}>
            <i className="ti ti-arrow-left" style={{ fontSize:'16px', color:'var(--txm)' }} />
          </button>
          <div>
            <h1 style={{ fontFamily:'Georgia,serif', fontSize:'22px', color:'var(--tx)' }}>{title}</h1>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Basic Info */}
          <div style={card}>
            <h2 style={{ fontSize:'14px', fontWeight:600, color:'var(--tx)', marginBottom:'20px', paddingBottom:'12px', borderBottom:'1px solid var(--bd)' }}>Product Information</h2>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'16px' }}>
              <div style={{ gridColumn:'1/-1' }}>
                <label style={lbl}>Product Name *</label>
                <input type="text" required value={form.name} onChange={e=>set('name',e.target.value)} placeholder="e.g. Manual Vegetable Chopper" style={inp} />
              </div>
              <div>
                <label style={lbl}>URL Slug</label>
                <input type="text" value={form.slug} onChange={e=>set('slug',e.target.value)} placeholder="auto-generated from name" style={{...inp, background:'var(--of)'}} />
              </div>
              <div>
                <label style={lbl}>Category *</label>
                <select value={form.category} onChange={e=>set('category',e.target.value)} style={{...inp, cursor:'pointer'}}>
                  {CATEGORIES.map(([v,l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              </div>
              <div style={{ gridColumn:'1/-1' }}>
                <label style={lbl}>Description</label>
                <textarea rows={4} value={form.description} onChange={e=>set('description',e.target.value)}
                  placeholder="Describe the product — features, materials, benefits..."
                  style={{...inp, resize:'vertical'}} />
              </div>
            </div>
          </div>

          {/* Pricing & Stock */}
          <div style={card}>
            <h2 style={{ fontSize:'14px', fontWeight:600, color:'var(--tx)', marginBottom:'20px', paddingBottom:'12px', borderBottom:'1px solid var(--bd)' }}>Pricing & Inventory</h2>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:'16px' }}>
              <div>
                <label style={lbl}>Selling Price (Rs.) *</label>
                <input type="number" required min="0" value={form.price} onChange={e=>set('price',e.target.value)} placeholder="1299" style={inp} />
              </div>
              <div>
                <label style={lbl}>Compare Price (Rs.)</label>
                <input type="number" min="0" value={form.compare_at_price} onChange={e=>set('compare_at_price',e.target.value)} placeholder="1800 (crossed out)" style={inp} />
                <span style={{ fontSize:'11px', color:'var(--txm)', marginTop:'4px', display:'block' }}>Shown crossed out → shows discount</span>
              </div>
              <div>
                <label style={lbl}>Stock Quantity *</label>
                <input type="number" required min="0" value={form.stock} onChange={e=>set('stock',e.target.value)} placeholder="50" style={inp} />
              </div>
            </div>
          </div>

          {/* Image */}
          <div style={card}>
            <h2 style={{ fontSize:'14px', fontWeight:600, color:'var(--tx)', marginBottom:'20px', paddingBottom:'12px', borderBottom:'1px solid var(--bd)' }}>Product Image</h2>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'20px', alignItems:'start' }}>
              <div>
                <label style={lbl}>Upload Image</label>
                <label style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', border:'2px dashed var(--bd)', borderRadius:'8px', padding:'28px', cursor:'pointer', background:'var(--of)', transition:'all 0.15s' }}
                  onMouseEnter={e=>(e.currentTarget.style.borderColor='var(--gd)')}
                  onMouseLeave={e=>(e.currentTarget.style.borderColor='var(--bd)')}>
                  <input type="file" accept="image/*" onChange={handleUpload} style={{ display:'none' }} />
                  {uploading
                    ? <><i className="ti ti-loader" style={{ fontSize:'28px', color:'var(--gd)', marginBottom:'8px' }} /><span style={{ fontSize:'12px', color:'var(--txm)' }}>Uploading…</span></>
                    : <><i className="ti ti-cloud-upload" style={{ fontSize:'28px', color:'var(--txm)', marginBottom:'8px' }} /><span style={{ fontSize:'12px', color:'var(--txm)' }}>Click to upload</span><span style={{ fontSize:'11px', color:'var(--txl)', marginTop:'4px' }}>JPEG, PNG, WebP · max 5MB</span></>
                  }
                </label>
                <div style={{ marginTop:'12px' }}>
                  <label style={lbl}>Or paste image URL</label>
                  <input type="url" value={form.image_url} onChange={e=>set('image_url',e.target.value)} placeholder="https://..." style={inp} />
                </div>
              </div>
              {/* Preview */}
              <div>
                <label style={lbl}>Preview</label>
                <div style={{ width:'100%', aspectRatio:'1', background:'var(--of2)', borderRadius:'8px', border:'1px solid var(--bd)', display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden' }}>
                  {form.image_url
                    ? <img src={form.image_url} alt="preview" style={{ width:'100%', height:'100%', objectFit:'cover' }} onError={e=>{(e.target as HTMLImageElement).style.display='none'}} />
                    : <div style={{ textAlign:'center', color:'var(--txl)' }}><i className="ti ti-photo" style={{ fontSize:'40px', display:'block', marginBottom:'8px' }} /><span style={{ fontSize:'12px' }}>No image yet</span></div>
                  }
                </div>
              </div>
            </div>
          </div>

          {/* Badge & Status */}
          <div style={card}>
            <h2 style={{ fontSize:'14px', fontWeight:600, color:'var(--tx)', marginBottom:'20px', paddingBottom:'12px', borderBottom:'1px solid var(--bd)' }}>Badge & Visibility</h2>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'16px' }}>
              <div>
                <label style={lbl}>Product Badge</label>
                <select value={form.badge} onChange={e=>set('badge',e.target.value)} style={{...inp, cursor:'pointer'}}>
                  {BADGES.map(b => <option key={b} value={b}>{b || '— None —'}</option>)}
                </select>
              </div>
              <div>
                <label style={lbl}>Listing Status</label>
                <label style={{ display:'flex', alignItems:'center', gap:'12px', padding:'10px 14px', border:`1px solid ${form.is_active?'#10b981':'var(--bd)'}`, borderRadius:'6px', cursor:'pointer', background:form.is_active?'#f0fdf4':'var(--of)' }}>
                  <input type="checkbox" checked={form.is_active} onChange={e=>set('is_active',e.target.checked)} style={{ width:'18px', height:'18px', accentColor:'#10b981' }} />
                  <div>
                    <div style={{ fontSize:'13px', fontWeight:600, color:form.is_active?'#10b981':'var(--txm)' }}>{form.is_active ? '✓ Active — visible to customers' : 'Inactive — hidden from store'}</div>
                    <div style={{ fontSize:'11px', color:'var(--txm)', marginTop:'2px' }}>Toggle to show/hide on storefront</div>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Error / Success */}
          {error && <div style={{ background:'#fef2f2', border:'1px solid #fecaca', color:'#dc2626', padding:'12px 16px', borderRadius:'6px', marginBottom:'16px', fontSize:'13px' }}>{error}</div>}
          {success && <div style={{ background:'#f0fdf4', border:'1px solid #bbf7d0', color:'#16a34a', padding:'12px 16px', borderRadius:'6px', marginBottom:'16px', fontSize:'13px' }}>✓ {success}</div>}

          {/* Submit */}
          <div style={{ display:'flex', gap:'12px' }}>
            <button type="submit" disabled={saving}
              style={{ flex:1, background:'var(--nv)', color:'var(--gd)', border:'none', padding:'14px', fontSize:'13px', letterSpacing:'1px', fontWeight:700, cursor:saving?'wait':'pointer', borderRadius:'6px', display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', opacity:saving?0.7:1 }}>
              <i className={`ti ${saving?'ti-loader':'ti-check'}`} />
              {saving ? 'Saving…' : productId ? 'Save Changes' : 'Create Product'}
            </button>
            <button type="button" onClick={()=>router.push('/admin/products')}
              style={{ padding:'14px 24px', background:'var(--wh)', color:'var(--txm)', border:'1px solid var(--bd)', borderRadius:'6px', fontSize:'13px', cursor:'pointer' }}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
