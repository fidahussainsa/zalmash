'use client'
import { useState } from 'react'
const LINKS = ['Home','Kitchen Gadgets','Home Decor','Pets','Hand Bags','Skin Care','Gift Packs','About Us','Contact Us']
export default function Navbar() {
  const [active, setActive] = useState('Home')
  return (
    <nav style={{ background: 'var(--nv2)', borderBottom: '2px solid var(--gd4)' }}>
      <div style={{ display: 'flex', alignItems: 'center', padding: '0 24px', overflowX: 'auto' }}>
        {LINKS.map(l => (
          <a key={l} href="#" onClick={e => { e.preventDefault(); setActive(l) }}
            style={{ color: active === l ? 'var(--gd)' : 'rgba(255,255,255,0.8)', fontSize: '12px', letterSpacing: '1px', textTransform: 'uppercase', padding: '14px 14px', cursor: 'pointer', borderBottom: `2px solid ${active === l ? 'var(--gd)' : 'transparent'}`, marginBottom: '-2px', whiteSpace: 'nowrap', textDecoration: 'none', display: 'block', transition: 'all 0.15s' }}>
            {l}
          </a>
        ))}
      </div>
    </nav>
  )
}
