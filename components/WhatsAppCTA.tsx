import { WHATSAPP } from '@/lib/constants'
export default function WhatsAppCTA() {
  return (
    <section style={{ background:'var(--nv)', padding:'64px 24px', textAlign:'center' }}>
      <div style={{ fontSize:'10px', letterSpacing:'4px', textTransform:'uppercase', color:'var(--gd)', marginBottom:'16px' }}>Easiest Way to Order</div>
      <h2 style={{ fontFamily:'Georgia,serif', fontSize:'36px', fontWeight:600, color:'var(--wh)', marginBottom:'12px' }}>Order on WhatsApp</h2>
      <p style={{ fontSize:'14px', color:'rgba(255,255,255,0.55)', marginBottom:'32px', maxWidth:'480px', margin:'0 auto 32px', lineHeight:1.9, fontWeight:300 }}>
        Message us your order — we confirm, pack, and deliver. Cash on delivery available. No app needed.
      </p>
      <a href={WHATSAPP.link} target="_blank" rel="noopener noreferrer"
        style={{ display:'inline-flex', alignItems:'center', gap:'10px', background:'#25D366', color:'#fff', padding:'15px 32px', fontSize:'13px', letterSpacing:'2px', textTransform:'uppercase', fontWeight:700, borderRadius:'2px', textDecoration:'none', marginRight:'12px' }}>
        <i className="ti ti-brand-whatsapp" style={{ fontSize:'20px' }} /> {WHATSAPP.display}
      </a>
      <div style={{ marginTop:'28px', display:'flex', alignItems:'center', justifyContent:'center', gap:'32px', borderTop:'1px solid rgba(255,255,255,0.08)', paddingTop:'28px' }}>
        {[['ti-clock','Mon–Sat 10AM–8PM'],['ti-map-pin','Delivering across Pakistan'],['ti-truck-delivery','Free above Rs. 3,000']].map(([icon,txt]) => (
          <div key={txt} style={{ display:'flex', alignItems:'center', gap:'8px', fontSize:'12px', color:'rgba(255,255,255,0.5)' }}>
            <i className={`ti ${icon}`} style={{ color:'var(--gd)' }} />{txt}
          </div>
        ))}
      </div>
    </section>
  )
}
