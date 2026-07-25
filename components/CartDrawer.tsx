'use client'
import { useCart } from './CartProvider'
import Link from 'next/link'
import { WHATSAPP, DELIVERY } from '@/lib/constants'

export default function CartDrawer() {
  const { items, isOpen, total, count, removeItem, updateQty, closeCart } = useCart()
  const deliveryFee = total >= DELIVERY.freeAbove ? 0 : DELIVERY.fee
  const grandTotal = total + deliveryFee

  function buildWAMessage() {
    const list = items.map(i => `• ${i.name} × ${i.quantity} = Rs. ${(i.price * i.quantity).toLocaleString()}`).join('\n')
    return encodeURIComponent(
      `🛍️ *Zalmash Order*\n\n${list}\n\nSubtotal: Rs. ${total.toLocaleString()}\nDelivery: ${deliveryFee === 0 ? 'Free' : `Rs. ${deliveryFee}`}\n*Total: Rs. ${grandTotal.toLocaleString()}*\n\nPlease confirm my order!`
    )
  }

  return (
    <>
      {/* Overlay */}
      {isOpen && <div onClick={closeCart} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', zIndex: 998 }} />}

      {/* Drawer */}
      <div style={{
        position: 'fixed', top: 0, right: 0, width: '380px', maxWidth: '100vw', height: '100%',
        background: 'var(--wh)', zIndex: 999, display: 'flex', flexDirection: 'column',
        transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.35s cubic-bezier(0.77,0,0.175,1)',
        boxShadow: '-4px 0 32px rgba(0,0,0,0.12)',
      }}>
        {/* Header */}
        <div style={{ background: 'var(--nv)', padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <i className="ti ti-shopping-cart" style={{ color: 'var(--gd)', fontSize: '20px' }} />
            <span style={{ fontFamily: 'Georgia,serif', fontSize: '18px', color: 'var(--wh)' }}>Your Cart</span>
            {count > 0 && <span style={{ background: 'var(--gd)', color: 'var(--nv)', fontSize: '11px', fontWeight: 700, padding: '2px 8px', borderRadius: '10px' }}>{count}</span>}
          </div>
          <button onClick={closeCart} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)', fontSize: '22px', lineHeight: 1, cursor: 'pointer' }}>
            <i className="ti ti-x" />
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--txm)' }}>
              <i className="ti ti-shopping-bag" style={{ fontSize: '48px', display: 'block', marginBottom: '12px', color: 'var(--bd)' }} />
              <p style={{ fontSize: '14px', marginBottom: '16px' }}>Your cart is empty</p>
              <button onClick={closeCart} style={{ background: 'var(--nv)', color: 'var(--gd)', border: 'none', padding: '10px 20px', fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase', cursor: 'pointer', borderRadius: '2px' }}>
                Browse Products
              </button>
            </div>
          ) : (
            items.map(item => (
              <div key={item.product_id} style={{ display: 'flex', gap: '12px', padding: '12px 0', borderBottom: '1px solid var(--bd)' }}>
                <div style={{ width: '56px', height: '56px', background: 'var(--of2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', borderRadius: '4px', flexShrink: 0 }}>
                  {item.image_url
                    ? <img src={item.image_url} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px' }} />
                    : '🛒'
                  }
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '13px', fontWeight: 500, color: 'var(--tx)', marginBottom: '6px', lineHeight: 1.3 }}>{item.name}</p>
                  <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--gd4)' }}>Rs. {(item.price * item.quantity).toLocaleString()}</p>
                  {/* Qty controls */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
                    <button onClick={() => updateQty(item.product_id, item.quantity - 1)}
                      style={{ width: '24px', height: '24px', border: '1px solid var(--bd)', background: 'var(--of)', borderRadius: '2px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '14px', color: 'var(--tx)' }}>−</button>
                    <span style={{ fontSize: '13px', fontWeight: 500, minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                    <button onClick={() => updateQty(item.product_id, item.quantity + 1)}
                      style={{ width: '24px', height: '24px', border: '1px solid var(--bd)', background: 'var(--of)', borderRadius: '2px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '14px', color: 'var(--tx)' }}>+</button>
                  </div>
                </div>
                <button onClick={() => removeItem(item.product_id)} style={{ background: 'none', border: 'none', color: 'var(--txl)', cursor: 'pointer', fontSize: '18px', alignSelf: 'flex-start' }}>
                  <i className="ti ti-trash" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div style={{ padding: '16px', borderTop: '1px solid var(--bd)', flexShrink: 0 }}>
            {/* Totals */}
            <div style={{ fontSize: '13px', marginBottom: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--txm)', marginBottom: '4px' }}>
                <span>Subtotal</span><span>Rs. {total.toLocaleString()}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--txm)', marginBottom: '8px' }}>
                <span>Delivery</span>
                <span style={{ color: deliveryFee === 0 ? '#16a34a' : 'inherit', fontWeight: deliveryFee === 0 ? 600 : 400 }}>
                  {deliveryFee === 0 ? '✓ Free' : `Rs. ${deliveryFee}`}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '16px', borderTop: '2px solid var(--gd)', paddingTop: '10px' }}>
                <span>Total</span><span>Rs. {grandTotal.toLocaleString()}</span>
              </div>
              {total < DELIVERY.freeAbove && (
                <p style={{ fontSize: '11px', color: '#92400e', background: '#fef3c7', padding: '6px 10px', borderRadius: '2px', marginTop: '8px' }}>
                  Add Rs. {(DELIVERY.freeAbove - total).toLocaleString()} more for <strong>free delivery!</strong>
                </p>
              )}
            </div>

            {/* Checkout button */}
            <Link href="/checkout" onClick={closeCart}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', width: '100%', background: 'var(--nv)', color: 'var(--gd)', padding: '14px', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', fontWeight: 700, borderRadius: '2px', marginBottom: '10px' }}>
              <i className="ti ti-lock" /> Checkout Securely
            </Link>

            {/* Direct WhatsApp order */}
            <a href={`https://wa.me/${WHATSAPP.number}?text=${buildWAMessage()}`}
              target="_blank" rel="noopener noreferrer"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', width: '100%', background: '#25D366', color: '#fff', padding: '12px', fontSize: '12px', letterSpacing: '1px', textTransform: 'uppercase', fontWeight: 600, borderRadius: '2px', textDecoration: 'none' }}>
              <i className="ti ti-brand-whatsapp" style={{ fontSize: '16px' }} /> Order via WhatsApp ({WHATSAPP.display})
            </a>
          </div>
        )}
      </div>
    </>
  )
}
