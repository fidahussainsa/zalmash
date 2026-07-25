import { WHATSAPP, BRAND } from '@/lib/constants'
export default function Footer() {
  return (
    <footer style={{ background:'var(--nv2)', padding:'48px 24px 24px' }}>
      <div style={{ display:'grid', gridTemplateColumns:'1.8fr 1fr 1fr 1.2fr 1.4fr', gap:'32px', maxWidth:'1100px', margin:'0 auto 36px' }}>
        <div>
          <div style={{ fontFamily:'Georgia,serif', fontSize:'20px', color:'var(--gd)', letterSpacing:'3px', marginBottom:'8px', display:'flex', alignItems:'center', gap:'10px' }}>
            <div style={{ width:'34px', height:'34px', border:'1px solid var(--gd)', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700 }}>Z</div>ZALMASH
          </div>
          <p style={{ fontSize:'12px', color:'rgba(255,255,255,0.4)', lineHeight:1.8, marginBottom:'16px', fontWeight:300 }}>
            Premium quality products that make everyday living better, easier and more beautiful — delivered across Pakistan.
          </p>
          <div style={{ display:'flex', gap:'8px' }}>
            {[['ti-brand-instagram','https://instagram.com/zalmash'],['ti-brand-facebook','https://facebook.com/zalmash'],['ti-brand-tiktok','https://tiktok.com/@zalmash'],['ti-brand-whatsapp',WHATSAPP.link]].map(([icon,href]) => (
              <a key={icon} href={href} target="_blank" rel="noopener noreferrer"
                style={{ width:'30px', height:'30px', border:'1px solid rgba(255,255,255,0.15)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', color:'rgba(255,255,255,0.5)', fontSize:'14px', textDecoration:'none', transition:'all 0.2s' }}>
                <i className={`ti ${icon}`} />
              </a>
            ))}
          </div>
        </div>
        {[
          { title:'Quick Links', links:['About Us','Contact Us','Track Order','FAQs','Return Policy','Privacy Policy','Terms & Conditions'] },
          { title:'Categories', links:['Kitchen Gadgets','Home Decor','Pets','Hand Bags','Skin Care','Gift Packs'] },
        ].map(col => (
          <div key={col.title}>
            <div style={{ fontSize:'11px', letterSpacing:'2px', textTransform:'uppercase', color:'var(--gd)', fontWeight:500, marginBottom:'14px', paddingBottom:'8px', borderBottom:'1px solid rgba(201,168,76,0.15)' }}>{col.title}</div>
            <ul style={{ listStyle:'none' }}>
              {col.links.map(l => <li key={l} style={{ marginBottom:'8px' }}><a href="#" style={{ fontSize:'12px', color:'rgba(255,255,255,0.4)', textDecoration:'none', fontWeight:300 }}>{l}</a></li>)}
            </ul>
          </div>
        ))}
        <div>
          <div style={{ fontSize:'11px', letterSpacing:'2px', textTransform:'uppercase', color:'var(--gd)', fontWeight:500, marginBottom:'14px', paddingBottom:'8px', borderBottom:'1px solid rgba(201,168,76,0.15)' }}>Customer Care</div>
          {[['ti-brand-whatsapp', WHATSAPP.display],['ti-mail', BRAND.email],['ti-clock','Mon–Sat 10AM–8PM'],['ti-clock','Sunday 12PM–6PM']].map(([icon,txt]) => (
            <div key={txt} style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'10px', fontSize:'12px', color:'rgba(255,255,255,0.45)' }}>
              <i className={`ti ${icon}`} style={{ color:'var(--gd)', fontSize:'14px', flexShrink:0 }} />{txt}
            </div>
          ))}
          <div style={{ marginTop:'14px', fontSize:'11px', letterSpacing:'2px', textTransform:'uppercase', color:'var(--gd)', fontWeight:500, paddingBottom:'8px', borderBottom:'1px solid rgba(201,168,76,0.15)', marginBottom:'10px' }}>Payment Methods</div>
          <div style={{ display:'flex', gap:'6px', flexWrap:'wrap' }}>
            {['COD','Meezan Bank','EasyPaisa','JazzCash'].map(p => (
              <span key={p} style={{ background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)', padding:'3px 8px', fontSize:'10px', color:'rgba(255,255,255,0.45)', borderRadius:'2px' }}>{p}</span>
            ))}
          </div>
        </div>
        <div>
          <div style={{ fontSize:'11px', letterSpacing:'2px', textTransform:'uppercase', color:'var(--gd)', fontWeight:500, marginBottom:'14px', paddingBottom:'8px', borderBottom:'1px solid rgba(201,168,76,0.15)' }}>Newsletter</div>
          <p style={{ fontSize:'12px', color:'rgba(255,255,255,0.35)', lineHeight:1.8, marginBottom:'12px', fontWeight:300 }}>Get new arrivals & exclusive offers straight to your inbox.</p>
          <div style={{ display:'flex' }}>
            <input type="email" placeholder="Your email address" aria-label="Newsletter email"
              style={{ flex:1, background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)', borderRight:'none', padding:'9px 12px', fontSize:'12px', color:'var(--wh)', outline:'none' }} />
            <button style={{ background:'var(--gd)', border:'none', padding:'9px 14px', cursor:'pointer', color:'var(--nv)', fontSize:'15px', display:'flex', alignItems:'center' }}>
              <i className="ti ti-send" />
            </button>
          </div>
        </div>
      </div>
      <div style={{ borderTop:'1px solid rgba(255,255,255,0.06)', paddingTop:'20px', display:'flex', alignItems:'center', justifyContent:'space-between', maxWidth:'1100px', margin:'0 auto' }}>
        <span style={{ fontSize:'11px', color:'rgba(255,255,255,0.2)', letterSpacing:'1px' }}>© 2024 Zalmash · All Rights Reserved</span>
        <span style={{ fontSize:'11px', color:'rgba(255,255,255,0.2)', letterSpacing:'1px' }}>www.zalmash.com · Pakistan</span>
      </div>
    </footer>
  )
}
