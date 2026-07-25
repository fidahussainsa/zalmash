'use client'
import { usePathname, useRouter } from 'next/navigation'

const NAV = [
  { href:'/admin/dashboard', icon:'ti-layout-dashboard', label:'Dashboard' },
  { href:'/admin/products',  icon:'ti-package',           label:'Products' },
  { href:'/admin/orders',    icon:'ti-shopping-cart',     label:'Orders' },
]

export default function AdminSidebar() {
  const path   = usePathname()
  const router = useRouter()

  async function logout() {
    await fetch('/api/admin/logout', { method:'POST' })
    router.push('/admin/login')
  }

  return (
    <aside style={{ position:'fixed', top:0, left:0, width:'240px', height:'100vh', background:'var(--nv)', display:'flex', flexDirection:'column', borderRight:'1px solid rgba(255,255,255,0.06)', zIndex:100 }}>
      {/* Logo */}
      <div style={{ padding:'24px 20px', borderBottom:'1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ display:'flex', alignItems:'center', gap:'12px' }}>
          <div style={{ width:'38px', height:'38px', border:'1.5px solid var(--gd)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'Georgia,serif', fontSize:'18px', fontWeight:700, color:'var(--gd)', flexShrink:0 }}>Z</div>
          <div>
            <div style={{ fontFamily:'Georgia,serif', fontSize:'15px', color:'var(--wh)', letterSpacing:'2px', fontWeight:600 }}>ZALMASH</div>
            <div style={{ fontSize:'9px', color:'rgba(255,255,255,0.35)', letterSpacing:'2px', textTransform:'uppercase' }}>Admin Panel</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex:1, padding:'16px 12px' }}>
        {NAV.map(item => {
          const active = path.startsWith(item.href)
          return (
            <a key={item.href} href={item.href}
              style={{ display:'flex', alignItems:'center', gap:'12px', padding:'11px 12px', borderRadius:'6px', marginBottom:'4px', background:active?'rgba(201,168,76,0.12)':'transparent', color:active?'var(--gd)':'rgba(255,255,255,0.6)', fontSize:'13px', fontWeight:active?500:400, transition:'all 0.15s' }}>
              <i className={`ti ${item.icon}`} style={{ fontSize:'18px' }} />
              {item.label}
              {active && <div style={{ marginLeft:'auto', width:'4px', height:'4px', borderRadius:'50%', background:'var(--gd)' }} />}
            </a>
          )
        })}
      </nav>

      {/* Bottom */}
      <div style={{ padding:'16px 12px', borderTop:'1px solid rgba(255,255,255,0.06)' }}>
        <a href="/" target="_blank"
          style={{ display:'flex', alignItems:'center', gap:'10px', padding:'10px 12px', borderRadius:'6px', color:'rgba(255,255,255,0.5)', fontSize:'12px', marginBottom:'4px' }}>
          <i className="ti ti-external-link" style={{ fontSize:'16px' }} /> View Store
        </a>
        <button onClick={logout}
          style={{ width:'100%', display:'flex', alignItems:'center', gap:'10px', padding:'10px 12px', borderRadius:'6px', background:'transparent', border:'none', color:'rgba(239,68,68,0.7)', fontSize:'12px', textAlign:'left' }}>
          <i className="ti ti-logout" style={{ fontSize:'16px' }} /> Sign Out
        </button>
      </div>
    </aside>
  )
}
