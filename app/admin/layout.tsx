import type { Metadata } from 'next'
import AdminSidebar from '@/components/admin/AdminSidebar'

export const metadata: Metadata = {
  title: 'Admin — Zalmash',
  robots: { index: false, follow: false }, // Never index admin in Google
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css" />
        <style>{`
          *{margin:0;padding:0;box-sizing:border-box}
          :root{
            --nv:#0d1b2e;--nv2:#162540;--nv3:#1e3155;
            --gd:#c9a84c;--gd2:#e8c96a;--gd4:#7a6028;
            --wh:#ffffff;--of:#f8f6f2;--of2:#f0ece4;
            --tx:#1a1a2e;--txm:rgba(26,26,46,0.6);--txl:rgba(26,26,46,0.38);
            --bd:#e4ddd0;--admin-bg:#f0f2f5;
          }
          body{font-family:Inter,-apple-system,sans-serif;background:var(--admin-bg);color:var(--tx);line-height:1.5;font-size:14px}
          a{color:inherit;text-decoration:none}
          button{cursor:pointer;font-family:inherit}
          input,textarea,select{font-family:inherit}
        `}</style>
      </head>
      <body>
        <div style={{ display:'flex', minHeight:'100vh' }}>
          <AdminSidebar />
          <div style={{ flex:1, marginLeft:'240px', display:'flex', flexDirection:'column', minHeight:'100vh' }}>
            {children}
          </div>
        </div>
      </body>
    </html>
  )
}
