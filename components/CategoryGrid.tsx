const CATS = [
  { icon:'🥦', name:'Kitchen Gadgets', sub:'Smart tools for your kitchen', ico:'ti-tool-kitchen-2' },
  { icon:'🌕', name:'Home Decor', sub:'Decorate your space beautifully', ico:'ti-home' },
  { icon:'🐕', name:'Pets', sub:'Care & love for your pets', ico:'ti-paw' },
  { icon:'👜', name:'Hand Bags', sub:'Style that completes you', ico:'ti-briefcase' },
  { icon:'✨', name:'Skin Care', sub:'Skincare for healthy beautiful you', ico:'ti-sparkles' },
  { icon:'🎁', name:'Gift Packs', sub:'Perfect gifts for every occasion', ico:'ti-gift' },
]
export default function CategoryGrid() {
  return (
    <section style={{ background:'var(--wh)', padding:'48px 24px' }}>
      <div style={{ textAlign:'center', marginBottom:'36px' }}>
        <h2 style={{ fontFamily:'Georgia,serif', fontSize:'26px', fontWeight:600, color:'var(--tx)' }}>Shop by Category</h2>
        <div style={{ width:'48px', height:'2px', background:'var(--gd)', margin:'10px auto 0' }} />
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(6,1fr)', gap:'16px', maxWidth:'1100px', margin:'0 auto' }}>
        {CATS.map(c => (
          <div key={c.name} style={{ textAlign:'center', cursor:'pointer' }}>
            <div style={{ width:'100%', aspectRatio:'1', borderRadius:'8px', overflow:'hidden', position:'relative', marginBottom:'12px', background:'var(--of2)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'52px' }}>
              {c.icon}
              <div style={{ position:'absolute', bottom:'-1px', left:'50%', transform:'translateX(-50%)', width:'36px', height:'36px', background:'var(--nv)', borderRadius:'50%', border:'2px solid var(--gd)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'14px', color:'var(--gd)' }}>
                <i className={`ti ${c.ico}`} />
              </div>
            </div>
            <div style={{ fontWeight:600, fontSize:'13px', color:'var(--tx)', marginBottom:'3px' }}>{c.name}</div>
            <div style={{ fontSize:'11px', color:'var(--txm)' }}>{c.sub}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
