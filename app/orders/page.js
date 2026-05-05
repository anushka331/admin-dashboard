'use client'
import { useApp } from '@/lib/store'
import { useState } from 'react'
import Link from 'next/link'
import StatusBadge from '@/components/admin/StatusBadge'
import { toast } from 'sonner'

const filters = ['All', 'Pending', 'Delivered', 'Cancelled']

export default function OrdersPage() {
  const { data, updateOrderStatus } = useApp()
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState([])

  const orders = (data.orders || []).filter(o => filter === 'All' || o.status === filter)

  const toggleSelect = (id) => {
    setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id])
  }

  const bulkDeliver = () => {
    selected.forEach(id => updateOrderStatus(id, 'Delivered'))
    toast.success(`${selected.length} orders marked as Delivered`)
    setSelected([])
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {filters.map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${filter === f ? 'bg-indigo-600 text-white' : 'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'}`}>
              {f}
            </button>
          ))}
        </div>
        {selected.length > 0 && (
          <button onClick={bulkDeliver} className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700">
            Mark {selected.length} as Delivered
          </button>
        )}
      </div>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-gray-800/50">
              <tr className="text-left text-gray-600 dark:text-gray-300">
                <th className="py-3 px-4 w-10"></th>
                <th className="py-3 px-4">Order ID</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Products</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o.id} className="border-t border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/30">
                  <td className="px-4"><input type="checkbox" checked={selected.includes(o.id)} onChange={() => toggleSelect(o.id)} /></td>
                  <td className="py-3 px-4 font-medium">
                    <Link href={`/orders/${o.id}`} className="text-indigo-600 dark:text-indigo-400 hover:underline">{o.id}</Link>
                  </td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{new Date(o.date).toLocaleDateString()}</td>
                  <td className="py-3 px-4">{o.customer.name}</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-400 max-w-xs truncate">{o.items.map(i => i.name).join(', ')}</td>
                  <td className="py-3 px-4 font-semibold">₹{o.total.toLocaleString('en-IN')}</td>
                  <td className="py-3 px-4"><StatusBadge status={o.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
          {orders.length === 0 && <div className="text-center py-12 text-gray-500">No orders found.</div>}
        </div>
      </div>
    </div>
  )
}
