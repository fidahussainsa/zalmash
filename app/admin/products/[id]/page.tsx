'use client'
import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import ProductForm, { type ProductFormData } from '@/components/admin/ProductForm'

export default function EditProductPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string

  const [initial, setInitial] = useState<Partial<ProductFormData> | null>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    fetch('/api/admin/products')
      .then(r => r.json())
      .then(d => {
        const p = (d.products || []).find((x: { id: string }) => x.id === id)
        if (!p) { setNotFound(true); setLoading(false); return }
        setInitial({
          name: p.name,
          slug: p.slug,
          description: p.description || '',
          price: String(p.price),
          compare_at_price: p.compare_at_price ? String(p.compare_at_price) : '',
          category: p.category,
          image_url: p.image_url || '',
          stock: String(p.stock),
          is_active: p.is_active,
          badge: p.badge || '',
        })
        setLoading(false)
      })
  }, [id])

  if (loading) return (
    <div style={{ padding:'64px', textAlign:'center', color:'var(--txm)', background:'var(--admin-bg)', minHeight:'100vh' }}>
      Loading product…
    </div>
  )

  if (notFound) return (
    <div style={{ padding:'64px', textAlign:'center', background:'var(--admin-bg)', minHeight:'100vh' }}>
      <p style={{ color:'var(--txm)', marginBottom:'16px' }}>Product not found</p>
      <button onClick={() => router.push('/admin/products')} style={{ color:'var(--gd)', background:'none', border:'none', cursor:'pointer', fontSize:'13px' }}>
        ← Back to Products
      </button>
    </div>
  )

  return <ProductForm title="Edit Product" initial={initial!} productId={id} />
}
