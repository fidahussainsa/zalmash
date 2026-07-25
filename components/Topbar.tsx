import { WHATSAPP } from '@/lib/constants'

export default function Topbar() {
  return (
    <div style={{ background: 'var(--nv)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 24px', fontSize: '12px', color: 'rgba(255,255,255,0.75)' }}>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <i className="ti ti-truck-delivery" style={{ color: 'var(--gd)', fontSize: '14px' }} />
          FREE delivery on orders above Rs. 3,000
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <i className="ti ti-cash" style={{ color: 'var(--gd)', fontSize: '14px' }} />
          Cash on Delivery Available
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
        <span style={{ fontSize: '11px', letterSpacing: '1px', marginRight: '8px', opacity: 0.6 }}>Follow Us:</span>
        {([
          ['ti-brand-instagram', 'https://instagram.com/zalmash', 'Instagram'],
          ['ti-brand-facebook', 'https://facebook.com/zalmash', 'Facebook'],
          ['ti-brand-tiktok', 'https://tiktok.com/@zalmash', 'TikTok'],
          ['ti-brand-whatsapp', `https://wa.me/${WHATSAPP.number}`, 'WhatsApp'],
        ] as [string, string, string][]).map(([icon, href, label]) => (
          <a key={icon} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
            style={{ width: '26px', height: '26px', border: '1px solid rgba(255,255,255,0.15)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', color: 'rgba(255,255,255,0.6)', borderRadius: '50%', textDecoration: 'none' }}>
            <i className={`ti ${icon}`} />
          </a>
        ))}
      </div>
    </div>
  )
}
