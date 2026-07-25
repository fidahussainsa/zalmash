import { NextRequest, NextResponse } from 'next/server'
import { getAdminSession } from '@/lib/admin-auth'
import { createServiceClient } from '@/lib/supabase'

export async function GET(_req: NextRequest) {
  if (!(await getAdminSession()))
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const supabase = createServiceClient()

  const [
    { count: totalOrders },
    { count: pendingOrders },
    { count: totalProducts },
    { count: activeProducts },
    { count: totalLeads },
    { data: recentOrders },
    { data: revenueData },
  ] = await Promise.all([
    supabase.from('orders').select('*', { count: 'exact', head: true }),
    supabase.from('orders').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
    supabase.from('products').select('*', { count: 'exact', head: true }),
    supabase.from('products').select('*', { count: 'exact', head: true }).eq('is_active', true),
    supabase.from('leads').select('*', { count: 'exact', head: true }),
    supabase.from('orders').select('order_number,total,status,customer_name,customer_city,created_at').order('created_at', { ascending: false }).limit(5),
    supabase.from('orders').select('total,status').neq('status', 'cancelled'),
  ])

  const totalRevenue = (revenueData || []).reduce((s, o) => s + (o.total || 0), 0)

  return NextResponse.json({
    totalOrders:    totalOrders || 0,
    pendingOrders:  pendingOrders || 0,
    totalProducts:  totalProducts || 0,
    activeProducts: activeProducts || 0,
    totalLeads:     totalLeads || 0,
    totalRevenue,
    recentOrders:   recentOrders || [],
  })
}
