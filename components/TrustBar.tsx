export default function TrustBar() {
  const items = [
    { icon:'ti-truck-delivery', title:'Free Delivery', sub:'On orders above Rs. 3,000' },
    { icon:'ti-cash', title:'Cash on Delivery', sub:'All over Pakistan' },
    { icon:'ti-refresh', title:'Easy Returns', sub:'7 days return policy' },
    { icon:'ti-lock', title:'Secure & Trusted', sub:'Safe ordering, every time' },
  ]
  return (
    <div style={{ background:'var(--wh)', borderTop:'1px solid var(--bd)', borderBottom:'1px solid var(--bd)' }}>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', maxWidth:'1100px', margin:'0 auto' }}>
        {items.map((item,i) => (
          <div key={item.title} style={{ padding:'24px 20px', display:'flex', alignItems:'center', gap:'14px', borderRight:i<3?'1px solid var(--bd)':'none' }}>
            <i className={`ti ${item.icon}`} style={{ fontSize:'28px', color:'var(--gd)', flexShrink:0 }} />
            <div>
              <div style={{ fontWeight:600, fontSize:'13px', color:'var(--tx)', marginBottom:'2px' }}>{item.title}</div>
              <div style={{ fontSize:'11px', color:'var(--txm)' }}>{item.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
