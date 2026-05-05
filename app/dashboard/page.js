'use client'
import { useApp } from '@/lib/store'
import StatCard from '@/components/admin/StatCard'
import StatusBadge from '@/components/admin/StatusBadge'
import { IndianRupee, ShoppingBag, Package, Users, AlertTriangle } from 'lucide-react'
import Link from 'next/link'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts'

export default function DashboardPage() {
  const { data } = useApp()
  const { products = [], orders = [], clients = [] } = data

  const totalSales = orders.filter(o => o.status === 'Delivered').reduce((s, o) => s + o.total, 0)
  const lowStock = products.filter(p => p.stock < 5)

  // last 6 months revenue
  const months = []
  for (let i = 5; i >= 0; i--) {
    const d = new Date()
    d.setMonth(d.getMonth() - i)
    const key = d.toLocaleString('default', { month: 'short' })
    const yearMonth = `${d.getFullYear()}-${d.getMonth()}`
    const rev = orders.filter(o => {
      const od = new Date(o.date)
      return `${od.getFullYear()}-${od.getMonth()}` === yearMonth && o.status === 'Delivered'
    }).reduce((s, o) => s + o.total, 0)
    months.push({ month: key, revenue: rev })
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={IndianRupee} label="Total Sales" value={`₹${totalSales.toLocaleString('en-IN')}`} trend="+12%" color="green" />
        <StatCard icon={ShoppingBag} label="Total Orders" value={orders.length} trend="+8%" color="indigo" />
        <StatCard icon={Package} label="Total Products" value={products.length} color="amber" />
        <StatCard icon={Users} label="Total Clients" value={clients.length} trend="+3%" color="pink" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6">
          <h3 className="font-semibold text-gray-800 dark:text-gray-100 mb-4">Revenue (Last 6 Months)</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={months} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:opacity-20" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v/1000}k`} />
                <Tooltip
                  cursor={{ fill: 'rgba(99, 102, 241, 0.08)' }}
                  contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12 }}
                  formatter={(v) => [`₹${v.toLocaleString('en-IN')}`, 'Revenue']}
                />
                <Bar dataKey="revenue" radius={[6, 6, 0, 0]} fill="#6366f1" isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="h-5 w-5 text-amber-500" />
            <h3 className="font-semibold text-gray-800 dark:text-gray-100">Low Stock Alert</h3>
          </div>
          {lowStock.length === 0 ? (
            <p className="text-sm text-gray-500">All products well stocked ✓</p>
          ) : (
            <ul className="space-y-3">
              {lowStock.map(p => (
                <li key={p.id} className="flex items-center gap-3">
                  <img src={p.image} alt="" className="w-10 h-10 rounded object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate text-gray-800 dark:text-gray-100">{p.name}</p>
                    <p className="text-xs text-amber-600 dark:text-amber-400">Only {p.stock} left</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-800 dark:text-gray-100">Recent Orders</h3>
          <Link href="/orders" className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline">View all</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-800">
                <th className="py-2 pr-4">Order ID</th>
                <th className="py-2 pr-4">Customer</th>
                <th className="py-2 pr-4">Product</th>
                <th className="py-2 pr-4">Amount</th>
                <th className="py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 6).map(o => (
                <tr key={o.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                  <td className="py-3 pr-4 font-medium text-gray-800 dark:text-gray-100">
                    <Link href={`/orders/${o.id}`} className="hover:text-indigo-600">{o.id}</Link>
                  </td>
                  <td className="py-3 pr-4 text-gray-700 dark:text-gray-300">{o.customer.name}</td>
                  <td className="py-3 pr-4 text-gray-600 dark:text-gray-400">{o.items[0]?.name}{o.items.length > 1 && ` +${o.items.length-1}`}</td>
                  <td className="py-3 pr-4 font-semibold text-gray-800 dark:text-gray-100">₹{o.total.toLocaleString('en-IN')}</td>
                  <td className="py-3"><StatusBadge status={o.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
