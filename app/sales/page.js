'use client'
import { useApp } from '@/lib/store'
import StatCard from '@/components/admin/StatCard'
import { IndianRupee, Trophy, Tag, ShoppingBag, Download } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

export default function SalesPage() {
  const { data } = useApp()
  const orders = data.orders || []
  const products = data.products || []
  const delivered = orders.filter(o => o.status === 'Delivered')
  const totalRevenue = delivered.reduce((s, o) => s + o.total, 0)
  const aov = delivered.length ? Math.round(totalRevenue / delivered.length) : 0

  // revenue per product
  const productRev = {}
  delivered.forEach(o => o.items.forEach(it => {
    productRev[it.productId] = (productRev[it.productId] || 0) + it.qty * it.price
  }))
  const top = Object.entries(productRev).map(([pid, rev]) => {
    const p = products.find(x => x.id === pid)
    return p ? { name: p.name, image: p.image, rev } : null
  }).filter(Boolean).sort((a, b) => b.rev - a.rev).slice(0, 5)

  const bestSelling = top[0]?.name || 'N/A'
  const totalDiscounts = delivered.reduce((s, o) => s + o.items.reduce((sm, it) => {
    const p = products.find(x => x.id === it.productId)
    if (p && p.discount > 0) {
      return sm + Math.round(p.price * (p.discount / 100)) * it.qty
    }
    return sm
  }, 0), 0)
  const maxRev = Math.max(...top.map(t => t.rev), 1)

  // monthly revenue last 12 months
  const monthly = []
  for (let i = 11; i >= 0; i--) {
    const d = new Date()
    d.setMonth(d.getMonth() - i)
    const key = `${d.getFullYear()}-${d.getMonth()}`
    const label = d.toLocaleString('default', { month: 'short', year: 'numeric' })
    const rev = delivered.filter(o => {
      const od = new Date(o.date)
      return `${od.getFullYear()}-${od.getMonth()}` === key
    }).reduce((s, o) => s + o.total, 0)
    const count = delivered.filter(o => {
      const od = new Date(o.date)
      return `${od.getFullYear()}-${od.getMonth()}` === key
    }).length
    monthly.push({ label, rev, count, short: d.toLocaleString('default', { month: 'short' }) })
  }

  const exportCSV = () => {
    const rows = [['Order ID', 'Date', 'Customer', 'Total', 'Status', 'Payment']]
    orders.forEach(o => rows.push([o.id, new Date(o.date).toLocaleDateString(), o.customer.name, o.total, o.status, o.paymentMethod]))
    const csv = rows.map(r => r.map(c => `"${c}"`).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = 'orders.csv'; a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={IndianRupee} label="Total Revenue" value={`₹${totalRevenue.toLocaleString('en-IN')}`} color="green" />
        <StatCard icon={ShoppingBag} label="Avg. Order Value" value={`₹${aov.toLocaleString('en-IN')}`} color="indigo" />
        <StatCard icon={Trophy} label="Best Seller" value={bestSelling} color="amber" />
        <StatCard icon={Tag} label="Discounts Given" value={`₹${totalDiscounts.toLocaleString('en-IN')}`} color="pink" />
      </div>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Monthly Revenue Trend</h3>
          <button onClick={exportCSV} className="inline-flex items-center gap-2 px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
            <Download className="h-4 w-4" /> Export CSV
          </button>
        </div>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthly} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:opacity-20" vertical={false} />
              <XAxis dataKey="short" tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
              <Tooltip
                cursor={{ fill: 'rgba(99, 102, 241, 0.08)' }}
                contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12 }}
                formatter={(v) => [`₹${v.toLocaleString('en-IN')}`, 'Revenue']}
                labelFormatter={(l, p) => p[0]?.payload.label}
              />
              <Bar dataKey="rev" fill="#6366f1" radius={[6, 6, 0, 0]} isAnimationActive={false} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Monthly Breakdown (Last 12 Months)</h3>
          </div>
          <div className="max-h-80 overflow-y-auto">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-white dark:bg-gray-900">
                <tr className="text-left text-gray-500 border-b border-gray-200 dark:border-gray-800">
                  <th className="py-2">Month</th>
                  <th className="py-2">Orders</th>
                  <th className="py-2 text-right">Revenue</th>
                </tr>
              </thead>
              <tbody>
                {monthly.map((m, i) => (
                  <tr key={i} className="border-b border-gray-100 dark:border-gray-800">
                    <td className="py-2">{m.label}</td>
                    <td className="py-2">{m.count}</td>
                    <td className="py-2 text-right font-medium">₹{m.rev.toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6">
          <h3 className="font-semibold mb-4">Top 5 Products by Revenue</h3>
          <div className="space-y-4">
            {top.map((t, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-3">
                    <img src={t.image} alt="" className="w-9 h-9 rounded object-cover" />
                    <span className="text-sm font-medium">{t.name}</span>
                  </div>
                  <span className="text-sm font-semibold">₹{t.rev.toLocaleString('en-IN')}</span>
                </div>
                <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 dark:bg-indigo-400 rounded-full" style={{ width: `${(t.rev/maxRev)*100}%` }} />
                </div>
              </div>
            ))}
            {top.length === 0 && <p className="text-sm text-gray-500">No sales data yet</p>}
          </div>
        </div>
      </div>
    </div>
  )
}
