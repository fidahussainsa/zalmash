'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useCart } from '@/components/CartProvider'
import { useRouter } from 'next/navigation'
import { WHATSAPP, BANK, DELIVERY } from '@/lib/constants'
import type { Metadata } from 'next'

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [orderNumber, setOrderNumber] = useState('')
  const [waLink, setWaLink] = useState('')
  const [form, setForm] = useState({
    customer_name: '', customer_phone: '', customer_email: '',
    customer_address: '', customer_city: '', payment_method: 'cod', notes: '',
  })

  const deliveryFee = total >= DELIVERY.freeAbove ? 0 : DELIVERY.fee
  const grandTotal  = total + deliveryFee

  function buildWAMsg(orderNum: string) {
    const list = items.map(i => `• ${i.name} × ${i.quantity} = Rs. ${(i.price*i.quantity).toLocaleString()}`).join('\n')
    return encodeURIComponent(
      `🛍️ *New Order — ${orderNum}*\n\n` +
      `*Customer:* ${form.customer_name}\n*Phone:* ${form.customer_phone}\n*City:* ${form.customer_city}\n*Address:* ${form.customer_address}\n\n` +
      `*Items:*\n${list}\n\n` +
      `*Subtotal:* Rs. ${total.toLocaleString()}\n*Delivery:* ${deliveryFee===0?'Free':'Rs. '+deliveryFee}\n*Total:* Rs. ${grandTotal.toLocaleString()}\n\n` +
      `*Payment:* ${form.payment_method==='cod'?'Cash on Delivery':form.payment_method==='meezan'?'Meezan Bank Transfer':form.payment_method}\n` +
      (form.notes ? `*Notes:* ${form.notes}` : '')
    )
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!items.length) return
    setLoading(true)
    try {
      const res  = await fetch('/api/orders', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({...form, items}) })
      const data = await res.json()
      if (data.order_number) {
        setWaLink(`https://wa.me/${WHATSAPP.number}?text=${buildWAMsg(data.order_number)}`)
        setOrderNumber(data.order_number)
        clearCart()
      } else {
        alert(data.error || 'Something went wrong. Please WhatsApp us.')
      }
    } catch { alert('Connection error. Please WhatsApp us directly.') }
    finally { setLoading(false) }
  }

  const inp = { width:'100%', border:'1px solid var(--bd)', padding:'10px 12px', fontSize:'13px', outline:'none', borderRadius:'2px', color:'var(--tx)', background:'var(--wh)' } as React.CSSProperties
  const lbl = { display:'block', fontSize:'12px', fontWeight:500, color:'var(--tx)', marginBottom:'6px' } as React.CSSProperties
  const card = { background:'var(--wh)', border:'1px solid var(--bd)', padding:'24px', borderRadius:'4px', marginBottom:'20px' } as React.CSSProperties

  // ── SUCCESS SCREEN ──
  if (orderNumber) return (
    <div style={{ minHeight:'80vh', display:'flex', alignItems:'center', justifyContent:'center', padding:'48px 24px', background:'var(--of)' }}>
      <div style={{ textAlign:'center', maxWidth:'540px', width:'100%' }}>
        <div style={{ fontSize:'56px', marginBottom:'16px' }}>✅</div>
        <h1 style={{ fontFamily:'Georgia,serif', fontSize:'28px', color:'var(--tx)', marginBottom:'8px' }}>Order Placed!</h1>
        <p style={{ color:'var(--txm)', marginBottom:'8px', fontSize:'14px' }}>Order <strong style={{color:'var(--tx)'}}>{orderNumber}</strong> saved.</p>
        <p style={{ color:'var(--txm)', marginBottom:'28px', fontSize:'13px', lineHeight:1.8 }}>
          Tap below to confirm on WhatsApp — we'll process it immediately.
        </p>
        <a href={waLink} target="_blank" rel="noopener noreferrer"
          style={{ display:'inline-flex', alignItems:'center', gap:'10px', background:'#25D366', color:'#fff', padding:'14px 28px', fontSize:'13px', fontWeight:700, borderRadius:'2px', textDecoration:'none', marginBottom:'16px' }}>
          <i className="ti ti-brand-whatsapp" style={{fontSize:'20px'}} /> Confirm on WhatsApp ({WHATSAPP.display})
        </a>

        {/* Meezan bank details on success */}
        {form.payment_method === 'meezan' && (
          <div style={{ background:'var(--wh)', border:'1px solid var(--gd)', padding:'20px', borderRadius:'4px', marginBottom:'20px', textAlign:'left' }}>
            <h3 style={{ fontSize:'14px', fontWeight:600, color:'var(--tx)', marginBottom:'14px', display:'flex', alignItems:'center', gap:'8px' }}>
              <i className="ti ti-building-bank" style={{color:'var(--gd)'}} /> Bank Transfer — Meezan Bank
            </h3>
            {[['Bank',BANK.name],['Account Name',BANK.accountName],['Account Number',BANK.accountNumber],['IBAN',BANK.iban],['Amount',`Rs. ${grandTotal.toLocaleString()}`]].map(([k,v])=>(
              <div key={k} style={{ display:'flex', justifyContent:'space-between', padding:'6px 0', borderBottom:'1px solid var(--bd)', fontSize:'13px' }}>
                <span style={{color:'var(--txm)'}}>{k}</span>
                <strong style={{color:'var(--tx)', userSelect:'all' as const}}>{v}</strong>
              </div>
            ))}
            <p style={{ fontSize:'11px', color:'var(--txm)', marginTop:'12px', lineHeight:1.7 }}>
              After transfer, send your payment screenshot on WhatsApp with order number <strong>{orderNumber}</strong>.
            </p>
          </div>
        )}
        <button onClick={() => router.push('/')}
          style={{ background:'var(--nv)', color:'var(--gd)', padding:'11px 24px', border:'none', cursor:'pointer', fontSize:'11px', letterSpacing:'2px', textTransform:'uppercase', borderRadius:'2px', fontWeight:600 }}>
          Continue Shopping
        </button>
      </div>
    </div>
  )

  const PAYMENTS = [
    { val:'cod',       icon:'ti-cash',           label:'Cash on Delivery',         sub:'Pay when your order arrives — Pakistan-wide', detail: null },
    { val:'meezan',    icon:'ti-building-bank',   label:'Bank Transfer (Meezan)',   sub:`${BANK.accountName} · A/C: ${BANK.accountNumber}`, detail:`Transfer Rs. ${grandTotal.toLocaleString()} then send screenshot on WhatsApp.` },
    { val:'easypaisa', icon:'ti-device-mobile',   label:'EasyPaisa',                sub:`Send to ${WHATSAPP.display} — include your order number`, detail: null },
    { val:'jazzcash',  icon:'ti-device-mobile-dollar', label:'JazzCash',            sub:`Send to ${WHATSAPP.display} — include your order number`, detail: null },
  ]

  return (
    <div style={{ background:'var(--of)', minHeight:'100vh', paddingBottom:'64px' }}>
      <div style={{ background:'var(--wh)', borderBottom:'1px solid var(--bd)', padding:'12px 24px', fontSize:'12px', color:'var(--txm)' }}>
        <Link href="/" style={{ color:'var(--gd)' }}>Home</Link> <span style={{margin:'0 6px'}}>›</span> Checkout
      </div>
      <div style={{ maxWidth:'940px', margin:'32px auto', padding:'0 24px' }}>
        <h1 style={{ fontFamily:'Georgia,serif', fontSize:'26px', marginBottom:'28px', color:'var(--tx)' }}>Secure Checkout</h1>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 340px', gap:'28px', alignItems:'start' }}>

          {/* FORM */}
          <form onSubmit={handleSubmit}>
            <div style={card}>
              <h2 style={{ fontSize:'15px', fontWeight:600, marginBottom:'18px', display:'flex', alignItems:'center', gap:'8px' }}>
                <i className="ti ti-map-pin" style={{color:'var(--gd)'}} /> Delivery Details
              </h2>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'14px' }}>
                {[
                  {k:'customer_name',    lbl:'Full Name *',            ph:'Ahmed Khan',       req:true},
                  {k:'customer_phone',   lbl:'WhatsApp Number *',      ph:'0311-1234567',     req:true},
                  {k:'customer_email',   lbl:'Email (optional)',        ph:'ahmed@email.com',  req:false},
                  {k:'customer_city',    lbl:'City *',                  ph:'Lahore',           req:true},
                ].map(f=>(
                  <div key={f.k}>
                    <label style={lbl}>{f.lbl}</label>
                    <input type="text" required={f.req} placeholder={f.ph}
                      value={(form as Record<string,string>)[f.k]}
                      onChange={e=>setForm(p=>({...p,[f.k]:e.target.value}))}
                      style={inp} />
                  </div>
                ))}
                <div style={{gridColumn:'1/-1'}}>
                  <label style={lbl}>Full Address *</label>
                  <textarea required rows={2} placeholder="House no., street, area..."
                    value={form.customer_address}
                    onChange={e=>setForm(p=>({...p,customer_address:e.target.value}))}
                    style={{...inp,resize:'none' as const}} />
                </div>
                <div style={{gridColumn:'1/-1'}}>
                  <label style={lbl}>Order Notes (optional)</label>
                  <input type="text" placeholder="Special instructions, colour preference..."
                    value={form.notes} onChange={e=>setForm(p=>({...p,notes:e.target.value}))} style={inp} />
                </div>
              </div>
            </div>

            <div style={card}>
              <h2 style={{ fontSize:'15px', fontWeight:600, marginBottom:'18px', display:'flex', alignItems:'center', gap:'8px' }}>
                <i className="ti ti-credit-card" style={{color:'var(--gd)'}} /> Payment Method
              </h2>
              {PAYMENTS.map(opt=>(
                <label key={opt.val}
                  style={{ display:'flex', alignItems:'flex-start', gap:'12px', padding:'14px', border:`1px solid ${form.payment_method===opt.val?'var(--gd)':'var(--bd)'}`, borderRadius:'4px', cursor:'pointer', marginBottom:'10px', background:form.payment_method===opt.val?'#fffdf5':'transparent', transition:'all 0.15s' }}>
                  <input type="radio" name="payment" value={opt.val} checked={form.payment_method===opt.val}
                    onChange={()=>setForm(p=>({...p,payment_method:opt.val}))}
                    style={{marginTop:'2px',accentColor:'var(--gd)'}} />
                  <div style={{flex:1}}>
                    <div style={{display:'flex',alignItems:'center',gap:'8px',fontWeight:600,fontSize:'13px',color:'var(--tx)'}}>
                      <i className={`ti ${opt.icon}`} style={{color:'var(--gd)'}} />{opt.label}
                    </div>
                    <div style={{fontSize:'12px',color:'var(--txm)',marginTop:'3px'}}>{opt.sub}</div>
                    {opt.detail && form.payment_method===opt.val && (
                      <div style={{fontSize:'11px',color:'var(--gd4)',marginTop:'8px',padding:'8px 10px',background:'var(--of)',borderRadius:'2px',lineHeight:1.7}}>{opt.detail}</div>
                    )}
                    {/* Full bank details when Meezan selected */}
                    {opt.val==='meezan' && form.payment_method==='meezan' && (
                      <div style={{marginTop:'10px',padding:'12px',background:'var(--of)',borderRadius:'2px',fontSize:'12px'}}>
                        {[['Bank',BANK.name],['Account Name',BANK.accountName],['A/C Number',BANK.accountNumber],['IBAN',BANK.iban]].map(([k,v])=>(
                          <div key={k} style={{display:'flex',justifyContent:'space-between',marginBottom:'4px'}}>
                            <span style={{color:'var(--txm)'}}>{k}</span>
                            <strong style={{color:'var(--tx)',userSelect:'all' as const}}>{v}</strong>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </label>
              ))}
            </div>

            <button type="submit" disabled={loading||!items.length}
              style={{ width:'100%', background:'var(--nv)', color:'var(--gd)', border:'none', padding:'15px', fontSize:'12px', letterSpacing:'2px', textTransform:'uppercase', cursor:loading?'wait':'pointer', borderRadius:'2px', fontWeight:700, opacity:!items.length?0.5:1, display:'flex', alignItems:'center', justifyContent:'center', gap:'10px' }}>
              <i className="ti ti-lock" />{loading?'Placing Order…':`Place Order — Rs. ${grandTotal.toLocaleString()}`}
            </button>
            <p style={{textAlign:'center',fontSize:'11px',color:'var(--txm)',marginTop:'10px',lineHeight:1.7}}>
              🔒 Your information is encrypted and secure · We never store card details
            </p>
          </form>

          {/* ORDER SUMMARY */}
          <div style={{position:'sticky',top:'16px'}}>
            <div style={{background:'var(--wh)',border:'1px solid var(--bd)',padding:'20px',borderRadius:'4px',marginBottom:'14px'}}>
              <h2 style={{fontSize:'13px',fontWeight:600,marginBottom:'16px',letterSpacing:'1px',textTransform:'uppercase',color:'var(--tx)'}}>
                Order ({items.length} item{items.length!==1?'s':''})
              </h2>
              {items.length===0
                ? <p style={{fontSize:'13px',color:'var(--txm)',textAlign:'center',padding:'16px 0'}}>Cart is empty</p>
                : items.map(item=>(
                  <div key={item.product_id} style={{display:'flex',justifyContent:'space-between',padding:'8px 0',borderBottom:'1px solid var(--bd)',fontSize:'13px',gap:'8px'}}>
                    <span style={{color:'var(--tx)',flex:1}}>{item.name}<br/><span style={{fontSize:'11px',color:'var(--txm)'}}>Qty: {item.quantity}</span></span>
                    <span style={{fontWeight:600,whiteSpace:'nowrap'}}>Rs. {(item.price*item.quantity).toLocaleString()}</span>
                  </div>
                ))
              }
              <div style={{marginTop:'14px',fontSize:'13px'}}>
                <div style={{display:'flex',justifyContent:'space-between',color:'var(--txm)',marginBottom:'6px'}}><span>Subtotal</span><span>Rs. {total.toLocaleString()}</span></div>
                <div style={{display:'flex',justifyContent:'space-between',color:'var(--txm)',marginBottom:'12px'}}>
                  <span>Delivery</span>
                  <span style={{color:deliveryFee===0?'#16a34a':'inherit',fontWeight:deliveryFee===0?600:400}}>{deliveryFee===0?'✓ Free':`Rs. ${deliveryFee}`}</span>
                </div>
                <div style={{display:'flex',justifyContent:'space-between',fontWeight:700,fontSize:'16px',borderTop:'2px solid var(--gd)',paddingTop:'12px',color:'var(--tx)'}}>
                  <span>Total</span><span>Rs. {grandTotal.toLocaleString()}</span>
                </div>
              </div>
              {total<DELIVERY.freeAbove && (
                <div style={{marginTop:'10px',padding:'8px 12px',background:'#fef3c7',borderRadius:'2px',fontSize:'12px',color:'#92400e'}}>
                  Add Rs. {(DELIVERY.freeAbove-total).toLocaleString()} more for <strong>free delivery!</strong>
                </div>
              )}
            </div>
            {/* Direct WhatsApp option */}
            <div style={{background:'var(--nv)',padding:'16px',borderRadius:'4px',textAlign:'center'}}>
              <p style={{fontSize:'12px',color:'rgba(255,255,255,0.5)',marginBottom:'10px'}}>Prefer direct ordering?</p>
              <a href={WHATSAPP.link} target="_blank" rel="noopener noreferrer"
                style={{display:'inline-flex',alignItems:'center',gap:'8px',background:'#25D366',color:'#fff',padding:'10px 18px',fontSize:'12px',fontWeight:600,borderRadius:'2px',textDecoration:'none'}}>
                <i className="ti ti-brand-whatsapp" />{WHATSAPP.display}
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
