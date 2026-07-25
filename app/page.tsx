import { supabase } from '@/lib/supabase'
import type { Product } from '@/lib/database.types'
import CartProvider from '@/components/CartProvider'
import CartDrawer from '@/components/CartDrawer'
import Topbar from '@/components/Topbar'
import Header from '@/components/Header'
import Navbar from '@/components/Navbar'
import HeroCarousel from '@/components/HeroCarousel'
import CategoryGrid from '@/components/CategoryGrid'
import ProductGrid from '@/components/ProductGrid'
import TrustBar from '@/components/TrustBar'
import WhatsAppCTA from '@/components/WhatsAppCTA'
import Footer from '@/components/Footer'

export const revalidate = 60

async function getProducts(): Promise<Product[]> {
  const { data } = await supabase
    .from('products')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false })
  return data || []
}

export default async function Home() {
  const products = await getProducts()
  return (
    <CartProvider>
      <Topbar />
      <Header />
      <Navbar />
      <main>
        <HeroCarousel />
        <CategoryGrid />
        <ProductGrid products={products} />
        <TrustBar />
        <WhatsAppCTA />
      </main>
      <Footer />
      <CartDrawer />
    </CartProvider>
  )
}
