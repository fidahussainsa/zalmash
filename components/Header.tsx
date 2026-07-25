'use client'
import Link from 'next/link'
import { useCart } from './CartProvider'

export default function Header() {
  const { count, toggleCart } = useCart()
  return (
    <header style={{ background: 'var(--nv)', padding: '14px 24px', display: 'flex', alignItems: 'center', gap: '16px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
      <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0, minWidth: '160px' }}>
        <div style={{ width: '48px', height: '48px', border: '2px solid var(--gd)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Georgia,serif', fontSize: '24px', fontWeight: 700, color: 'var(--gd)' }}>Z</div>
        <div>
          <div style={{ fontFamily: 'Georgia,serif', fontSize: '18px', fontWeight: 700, color: 'var(--wh)', letterSpacing: '2px' }}>ZALMASH</div>
          <div style={{ fontSize: '9px', letterSpacing: '2.5px', textTransform: 'uppercase', color: 'var(--gd)', fontWeight: 300 }}>Elevate Your Everyday</div>
        </div>
      </Link>
      <div style={{ flex: 1, maxWidth: '480px', display: 'flex', background: 'var(--wh)', borderRadius: '2px', overflow: 'hidden' }}>
        <input type="search" placeholder="Search for products..." aria-label="Search products"
          style={{ flex: 1, border: 'none', outline: 'none', padding: '10px 14px', fontSize: '13px', color: 'var(--tx)' }} />
        <button aria-label="Search" style={{ background: 'var(--gd)', border: 'none', padding: '10px 16px', cursor: 'pointer', color: 'var(--nv)', fontSize: '15px', display: 'flex', alignItems: 'center' }}>
          <i className="ti ti-search" />
        </button>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginLeft: 'auto' }}>
        <button style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', color: 'rgba(255,255,255,0.75)', background: 'none', border: 'none' }}>
          <i className="ti ti-user" style={{ fontSize: '20px' }} />
          <span style={{ fontSize: '9px', letterSpacing: '1px', textTransform: 'uppercase' }}>Account</span>
        </button>
        <button style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', color: 'rgba(255,255,255,0.75)', background: 'none', border: 'none' }}>
          <i className="ti ti-heart" style={{ fontSize: '20px' }} />
          <span style={{ fontSize: '9px', letterSpacing: '1px', textTransform: 'uppercase' }}>Wishlist</span>
        </button>
        <button onClick={toggleCart} aria-label="Open cart" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', color: 'rgba(255,255,255,0.75)', background: 'none', border: 'none', position: 'relative' }}>
          <i className="ti ti-shopping-cart" style={{ fontSize: '20px' }} />
          <span style={{ fontSize: '9px', letterSpacing: '1px', textTransform: 'uppercase' }}>Cart</span>
          {count > 0 && (
            <span style={{ position: 'absolute', top: '-4px', right: '-10px', background: 'var(--gd)', color: 'var(--nv)', fontSize: '9px', width: '16px', height: '16px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
              {count > 9 ? '9+' : count}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}
