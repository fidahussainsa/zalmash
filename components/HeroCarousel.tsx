'use client'
import { useState, useEffect } from 'react'
const SLIDES = [
  { tag:'Premium Products', h:'Smart Products for', em:'Better Living', p:'Handpicked kitchen gadgets, home decor, gift packs and more — designed to make your life easier and better.', btn:'Shop Now', icons:['🌕','🎁','🥦','🫒'] },
  { tag:'New Arrivals', h:'Elevate Your', em:'Kitchen Game', p:'Premium kitchen gadgets that make cooking faster, cleaner, and more enjoyable every single day.', btn:'Shop Kitchen', icons:['🥦','🫒','🪣',''] },
  { tag:'Gift Season', h:'Perfect Gifts for', em:'Every Occasion', p:'Luxury gift hampers beautifully curated and ready to gift across Pakistan. Free delivery above Rs. 3,000.', btn:'Shop Gifts', icons:['🎁','✨','🕯️',''] },
]
export default function HeroCarousel() {
  const [cur, setCur] = useState(0)
  useEffect(() => { const t = setInterval(() => setCur(c => (c+1)%3), 4500); return () => clearInterval(t) }, [])
  const s = SLIDES[cur]
  return (
    <section style={{ position:'relative', overflow:'hidden', background:'var(--nv)', height:'420px' }} aria-label="Featured promotions">
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', alignItems:'center', padding:'0 48px', height:'100%' }}>
        <div>
          <div style={{ fontSize:'10px', letterSpacing:'3px', textTransform:'uppercase', color:'var(--gd)', marginBottom:'14px', display:'flex', alignItems:'center', gap:'10px' }}>
            <span style={{ display:'block', width:'30px', height:'1px', background:'var(--gd)' }} />{s.tag}
          </div>
          <h1 style={{ fontFamily:'Georgia,serif', fontSize:'40px', fontWeight:700, color:'var(--wh)', lineHeight:1.15, marginBottom:'14px' }}>
            {s.h}<br /><em style={{ color:'var(--gd)', fontStyle:'normal' }}>{s.em}</em>
          </h1>
          <p style={{ fontSize:'13px', color:'rgba(255,255,255,0.6)', lineHeight:1.8, marginBottom:'24px', maxWidth:'360px', fontWeight:300 }}>{s.p}</p>
          <button style={{ background:'var(--gd)', color:'var(--nv)', padding:'13px 28px', fontSize:'11px', letterSpacing:'2px', textTransform:'uppercase', border:'none', cursor:'pointer', fontWeight:700, borderRadius:'2px', display:'inline-flex', alignItems:'center', gap:'8px' }}>
            {s.btn} <i className="ti ti-arrow-right" />
          </button>
          <div style={{ display:'flex', gap:'24px', marginTop:'28px', borderTop:'1px solid rgba(255,255,255,0.08)', paddingTop:'20px' }}>
            {[['ti-shield-check','Premium Quality'],['ti-tag','Affordable Prices'],['ti-users','Trusted by Thousands']].map(([icon,lbl]) => (
              <div key={lbl} style={{ display:'flex', alignItems:'center', gap:'8px', color:'rgba(255,255,255,0.7)', fontSize:'12px' }}>
                <i className={`ti ${icon}`} style={{ color:'var(--gd)', fontSize:'16px' }} />{lbl}
              </div>
            ))}
          </div>
        </div>
        <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'center', gap:'16px', height:'320px', paddingBottom:'20px' }}>
          {s.icons.filter(Boolean).map((icon,i) => (
            <div key={i} style={{ background:'rgba(255,255,255,0.05)', border:'1px solid rgba(201,168,76,0.2)', borderRadius:'4px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'52px', width:`${72+i*10}px`, height:`${120+i*20}px` }}>{icon}</div>
          ))}
        </div>
      </div>
      <button onClick={() => setCur(c=>(c-1+3)%3)} aria-label="Previous slide" style={{ position:'absolute', left:'12px', top:'50%', transform:'translateY(-50%)', width:'40px', height:'40px', border:'1px solid rgba(255,255,255,0.2)', background:'rgba(13,27,46,0.6)', color:'rgba(255,255,255,0.8)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', fontSize:'18px', borderRadius:'50%' }}>
        <i className="ti ti-chevron-left" />
      </button>
      <button onClick={() => setCur(c=>(c+1)%3)} aria-label="Next slide" style={{ position:'absolute', right:'12px', top:'50%', transform:'translateY(-50%)', width:'40px', height:'40px', border:'1px solid rgba(255,255,255,0.2)', background:'rgba(13,27,46,0.6)', color:'rgba(255,255,255,0.8)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', fontSize:'18px', borderRadius:'50%' }}>
        <i className="ti ti-chevron-right" />
      </button>
      <div style={{ position:'absolute', bottom:'18px', left:'50%', transform:'translateX(-50%)', display:'flex', gap:'8px' }}>
        {[0,1,2].map(i=>(
          <button key={i} onClick={()=>setCur(i)} aria-label={`Go to slide ${i+1}`} style={{ width:cur===i?'24px':'8px', height:'8px', borderRadius:cur===i?'4px':'50%', background:cur===i?'var(--gd)':'rgba(255,255,255,0.3)', border:'none', cursor:'pointer', transition:'all 0.3s' }} />
        ))}
      </div>
    </section>
  )
}
