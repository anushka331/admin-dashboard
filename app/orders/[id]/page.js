'use client'
import { useApp } from '@/lib/store'
import { useParams, useRouter } from 'next/navigation'
import StatusBadge from '@/components/admin/StatusBadge'
import { Check, Mail, Phone, MapPin, CreditCard } from 'lucide-react'
import { toast } from 'sonner'

const timeline = ['Order Placed', 'Processing', 'Shipped', 'Delivered']

export default function OrderDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const { data, updateOrderStatus } = useApp()
  const order = data.orders?.find(o => o.id === id)

  if (!order) return <div className="text-center py-16 text-gray-500">Order not found</div>

  const onChangeStatus = (e) => {
    const newStatus = e.target.value
    updateOrderStatus(id, newStatus)
    toast.success(`Status updated to ${newStatus}`)
  }

  const currentIdx = timeline.indexOf(order.status)

  const banner = order.status === 'Delivered' ? { cls: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300', text: 'Order has been delivered successfully ✓' }
    : order.status === 'Pending' ? { cls: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300', text: 'Order is pending' }
    : order.status === 'Cancelled' ? { cls: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300', text: 'Order has been cancelled' }
    : null

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">{order.id}</h2>
          <p className="text-sm text-gray-500">Placed on {new Date(order.date).toLocaleString()}</p>
        </div>
        <select value={order.status} onChange={onChangeStatus} className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-sm">
          <option>Pending</option>
          <option>Processing</option>
          <option>Shipped</option>
          <option>Delivered</option>
          <option>Cancelled</option>
        </select>
      </div>

      {banner && <div className={`rounded-lg px-4 py-3 ${banner.cls} font-medium`}>{banner.text}</div>}

      {order.status !== 'Cancelled' && (
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6">
          <h3 className="font-semibold mb-4">Status Timeline</h3>
          <div className="flex items-center justify-between">
            {timeline.map((s, i) => {
              const done = i <= currentIdx
              return (
                <div key={s} className="flex-1 flex items-center">
                  <div className="flex flex-col items-center">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center ${done ? 'bg-indigo-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-500'}`}>
                      {done ? <Check className="h-4 w-4" /> : i + 1}
                    </div>
                    <span className="text-xs mt-2 text-center">{s}</span>
                  </div>
                  {i < timeline.length - 1 && <div className={`flex-1 h-0.5 mx-2 ${i < currentIdx ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-gray-700'}`} />}
                </div>
              )
            })}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6">
          <h3 className="font-semibold mb-4">Items</h3>
          <div className="space-y-3">
            {order.items.map((it, i) => (
              <div key={i} className="flex items-center gap-4 py-3 border-b last:border-b-0 border-gray-100 dark:border-gray-800">
                <img src={it.image} alt="" className="w-14 h-14 rounded-lg object-cover" />
                <div className="flex-1">
                  <p className="font-medium">{it.name}</p>
                  <p className="text-sm text-gray-500">Qty: {it.qty} × ₹{it.price}</p>
                </div>
                <p className="font-semibold">₹{(it.qty * it.price).toLocaleString('en-IN')}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-between items-center pt-4 mt-4 border-t border-gray-200 dark:border-gray-800">
            <div className="flex items-center gap-2">
              <CreditCard className="h-4 w-4 text-gray-500" />
              <span className="text-sm text-gray-600 dark:text-gray-400">{order.paymentMethod}</span>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Total</p>
              <p className="text-2xl font-bold">₹{order.total.toLocaleString('en-IN')}</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6">
          <h3 className="font-semibold mb-4">Customer</h3>
          <p className="font-medium mb-3">{order.customer.name}</p>
          <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-start gap-2"><Mail className="h-4 w-4 mt-0.5" /><span>{order.customer.email}</span></div>
            <div className="flex items-start gap-2"><Phone className="h-4 w-4 mt-0.5" /><span>{order.customer.phone}</span></div>
            <div className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5" /><span>{order.customer.address}</span></div>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-800">
            <p className="text-xs text-gray-500 mb-2">Current Status</p>
            <StatusBadge status={order.status} />
          </div>
        </div>
      </div>
    </div>
  )
}
