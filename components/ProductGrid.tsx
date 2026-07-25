'use client'
import { useState } from 'react'
import type { Product } from '@/lib/database.types'
import { useCart } from './CartProvider'
import { BRAND } from '@/lib/constants'

const TABS = [
  { key:'all', label:'All Products' },
  { key:'kitchen', label:'Kitchen' },
  { key:'home_decor', label:'Home Decor' },
  { key:'gift_packs', label:'Gift Sets' },
]

export default function ProductGrid({ products }: { products: Product[] }) {
  const [tab, setTab] = useState('all')
  const [added, setAdded] = useState<Record<string,boolean>>({})
  const { addItem } = useCart()

  const filtered = tab === 'all' ? products : products.filter(p => p.category === tab)

  function handleAdd(p: Product) {
    addItem({ product_id: p.id, name: p.name, price: p.price, quantity: 1, image_url: p.image_url || undefined })
    setAdded(prev => ({ ...prev, [p.id]: true }))
    setTimeout(() => setAdded(prev => ({ ...prev, [p.id]: false })), 1500)
  }

  // Product schema for SEO rich results
  const productSchema = products.map(p => ({
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    description: p.description,
    url: `${BRAND.url}/products/${p.slug}`,
    image: p.image_url || `${BRAND.url}/og-image.jpg`,
    brand: { '@type': 'Brand', name: 'Zalmash' },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'PKR',
      price: p.price,
      availability: p.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      url: `${BRAND.url}/products/${p.slug}`,
    },
    aggregateRating: p.review_count > 0 ? {
      '@type': 'AggregateRating',
      ratingValue: p.rating,
      reviewCount: p.review_count,
    } : undefined,
  }))

  return (
    <section style={{ background:'var(--of)', padding:'48px 24px' }}>
      {/* Product schema injection */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />

      <div style={{ maxWidth:'1100px', margin:'0 auto' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'28px' }}>
          <div>
            <h2 style={{ fontFamily:'Georgia,serif', fontSize:'26px', fontWeight:600, color:'var(--tx)' }}>Featured Products</h2>
            <div style={{ width:'48px', height:'2px', background:'var(--gd)', marginTop:'10px' }} />
          </div>
          <button style={{ background:'var(--nv)', color:'var(--gd)', fontSize:'11px', letterSpacing:'1.5px', textTransform:'uppercase', padding:'9px 18px', border:'none', cursor:'pointer', borderRadius:'2px' }}>View All</button>
        </div>

        {/* Tabs */}
        <div style={{ display:'flex', marginBottom:'24px', border:'1px solid var(--bd)', width:'fit-content', borderRadius:'2px', overflow:'hidden' }}>
          {TABS.map((t,i) => (
            <button key={t.key} onClick={() => setTab(t.key)}
              style={{ background:tab===t.key?'var(--nv)':'transparent', color:tab===t.key?'var(--gd)':'var(--txm)', fontSize:'11px', letterSpacing:'2px', textTransform:'uppercase', padding:'10px 18px', border:'none', cursor:'pointer', borderRight:i<TABS.length-1?'1px solid var(--bd)':'none', transition:'all 0.15s' }}>
              {t.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:'14px' }}>
          {filtered.length === 0 && (
            <p style={{ color:'var(--txm)', padding:'24px 0', gridColumn:'1/-1' }}>No products in this category yet.</p>
          )}
          {filtered.map(p => (
            <article key={p.id}
              style={{ background:'var(--wh)', border:'1px solid var(--bd)', borderRadius:'6px', overflow:'hidden', cursor:'pointer', transition:'all 0.25s' }}
              onMouseEnter={e => { const el = e.currentTarget; el.style.borderColor='var(--gd)'; el.style.transform='translateY(-3px)'; el.style.boxShadow='0 8px 24px rgba(0,0,0,0.08)' }}
              onMouseLeave={e => { const el = e.currentTarget; el.style.borderColor='var(--bd)'; el.style.transform='translateY(0)'; el.style.boxShadow='none' }}>
              <div style={{ height:'190px', display:'flex', alignItems:'center', justifyContent:'center', background:'var(--of2)', fontSize:'64px', position:'relative' }}>
                {p.badge && <span style={{ position:'absolute', top:'10px', left:'10px', background:'var(--gd)', color:'var(--nv)', fontSize:'9px', padding:'3px 8px', fontWeight:700, letterSpacing:'1px', textTransform:'uppercase', borderRadius:'2px' }}>{p.badge}</span>}
                {p.image_url
                  ? <img src={p.image_url} alt={p.name} loading="lazy" style={{ width:'100%', height:'100%', objectFit:'cover' }} />
                  : <span role="img" aria-label={p.name}>🛒</span>
                }
              </div>
              <div style={{ padding:'12px' }}>
                <h3 style={{ fontWeight:600, fontSize:'13px', color:'var(--tx)', marginBottom:'4px', lineHeight:1.3 }}>{p.name}</h3>
                <div style={{ display:'flex', alignItems:'center', gap:'4px', marginBottom:'8px' }}>
                  <span style={{ color:'var(--gd)', fontSize:'11px' }}>{'★'.repeat(Math.round(Number(p.rating)))}</span>
                  <span style={{ fontSize:'11px', color:'var(--txm)' }}>({p.review_count})</span>
                </div>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                  <div>
                    <span style={{ fontSize:'15px', fontWeight:700, color:'var(--tx)' }}>Rs. {p.price.toLocaleString()}</span>
                    {p.compare_at_price && <span style={{ fontSize:'12px', color:'var(--txl)', textDecoration:'line-through', marginLeft:'6px' }}>Rs. {p.compare_at_price.toLocaleString()}</span>}
                  </div>
                  {p.compare_at_price && (
                    <span style={{ fontSize:'10px', background:'#fef3c7', color:'#92400e', padding:'2px 6px', borderRadius:'2px', fontWeight:600 }}>
                      {Math.round((1 - p.price/p.compare_at_price)*100)}% OFF
                    </span>
                  )}
                </div>
                <button id={`atc-${p.id}`} onClick={() => handleAdd(p)}
                  style={{ width:'100%', background:added[p.id]?'var(--gd)':'var(--nv)', color:added[p.id]?'var(--nv)':'var(--wh)', border:'none', padding:'10px', fontSize:'11px', letterSpacing:'1.5px', textTransform:'uppercase', cursor:'pointer', marginTop:'10px', borderRadius:'2px', display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', transition:'all 0.2s', fontWeight:600 }}>
                  <i className={`ti ${added[p.id]?'ti-check':'ti-shopping-cart'}`} />
                  {added[p.id] ? 'Added to Cart!' : 'Add to Cart'}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
