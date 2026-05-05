'use client'
import { useApp } from '@/lib/store'
import { useState, useEffect } from 'react'
import StatCard from '@/components/admin/StatCard'
import { IndianRupee, Package, Users, Layers, Sun, Moon, AlertOctagon } from 'lucide-react'
import { toast } from 'sonner'

export default function SettingsPage() {
  const { data, updateStore, theme, setThemeMode, resetAll } = useApp()
  const [store, setStore] = useState(data.store || {})
  const [showReset, setShowReset] = useState(false)

  useEffect(() => { setStore(data.store || {}) }, [data.store])

  const orders = data.orders || []
  const products = data.products || []
  const totalSales = orders.filter(o => o.status === 'Delivered').reduce((s, o) => s + o.total, 0)
  const totalStock = products.reduce((s, p) => s + p.stock, 0)

  const saveStore = (e) => {
    e.preventDefault()
    updateStore(store)
    toast.success('Store info updated')
  }

  return (
    <div className="space-y-6 max-w-5xl">
      <section>
        <h2 className="text-lg font-semibold mb-3">Store Statistics</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon={IndianRupee} label="Total Sales" value={`₹${totalSales.toLocaleString('en-IN')}`} color="green" />
          <StatCard icon={Package} label="Total Products" value={products.length} color="indigo" />
          <StatCard icon={Users} label="Total Clients" value={(data.clients||[]).length} color="pink" />
          <StatCard icon={Layers} label="Total Stock" value={totalStock} color="amber" />
        </div>
      </section>

      <section className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-4">Store Information</h2>
        <form onSubmit={saveStore} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Store Name</label>
            <input value={store.name || ''} onChange={e => setStore({...store, name: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Store Email</label>
            <input type="email" value={store.email || ''} onChange={e => setStore({...store, email: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Phone</label>
            <input value={store.phone || ''} onChange={e => setStore({...store, phone: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Address</label>
            <input value={store.address || ''} onChange={e => setStore({...store, address: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-sm" />
          </div>
          <div className="md:col-span-2">
            <button type="submit" className="px-5 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium">Save Changes</button>
          </div>
        </form>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-3">Theme</h2>
        <div className="grid grid-cols-2 gap-4 max-w-md">
          <button onClick={() => setThemeMode('light')} className={`p-6 rounded-xl border-2 transition ${theme === 'light' ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20' : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900'}`}>
            <Sun className="h-8 w-8 mx-auto mb-2 text-amber-500" />
            <p className="font-medium">Light Mode ☀</p>
          </button>
          <button onClick={() => setThemeMode('dark')} className={`p-6 rounded-xl border-2 transition ${theme === 'dark' ? 'border-indigo-400 bg-indigo-900/20' : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900'}`}>
            <Moon className="h-8 w-8 mx-auto mb-2 text-indigo-500" />
            <p className="font-medium">Dark Mode 🌙</p>
          </button>
        </div>
      </section>

      <section className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900/40 rounded-xl p-6">
        <div className="flex items-start gap-3">
          <AlertOctagon className="h-6 w-6 text-red-600 flex-shrink-0" />
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-red-700 dark:text-red-300 mb-1">Danger Zone</h2>
            <p className="text-sm text-red-600 dark:text-red-400 mb-3">Reset all data to initial seed. This cannot be undone.</p>
            <button onClick={() => setShowReset(true)} className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700">Reset All Data</button>
          </div>
        </div>
      </section>

      {showReset && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-900 rounded-xl p-6 max-w-sm w-full mx-4">
            <h3 className="font-semibold text-lg mb-2">Reset all data?</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-5">This will erase all changes and restore initial seed data.</p>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setShowReset(false)} className="px-4 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg">Cancel</button>
              <button onClick={() => { resetAll(); setShowReset(false); toast.success('Data reset successfully') }} className="px-4 py-2 text-sm bg-red-600 text-white rounded-lg">Yes, Reset</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
