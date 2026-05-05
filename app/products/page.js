'use client'
import { useApp } from '@/lib/store'
import { categories } from '@/lib/seed'
import { useState } from 'react'
import Link from 'next/link'
import { Search, Plus, Edit2, Trash2 } from 'lucide-react'
import { toast } from 'sonner'

export default function ProductsPage() {
  const { data, deleteProduct } = useApp()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')

  const filtered = (data.products || []).filter(p =>
    p.name.toLowerCase().includes(q.toLowerCase()) &&
    (cat === 'All' || p.category === cat)
  )

  const handleDelete = (p) => {
    if (confirm(`Delete ${p.name}?`)) {
      deleteProduct(p.id)
      toast.success('Product deleted')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <div className="flex flex-col sm:flex-row gap-3 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search products..."
              className="w-full pl-10 pr-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <select value={cat} onChange={e => setCat(e.target.value)}
            className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
            <option>All</option>
            {categories.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <Link href="/products/add"
          className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition">
          <Plus className="h-4 w-4" /> Add Product
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map(p => {
          const final = Math.round(p.price * (1 - p.discount / 100))
          return (
            <div key={p.id} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden hover:shadow-lg transition group">
              <div className="relative aspect-square bg-gray-100 dark:bg-gray-800 overflow-hidden">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition" />
                {p.discount > 0 && (
                  <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">-{p.discount}%</span>
                )}
                <span className="absolute top-2 right-2 bg-white/90 dark:bg-gray-800/90 text-xs font-medium px-2 py-1 rounded">{p.category}</span>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 dark:text-gray-100 truncate mb-1">{p.name}</h3>
                <div className="flex items-center gap-2 mb-2">
                  {p.discount > 0 ? (
                    <>
                      <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">₹{final}</span>
                      <span className="text-sm text-gray-400 line-through">₹{p.price}</span>
                    </>
                  ) : (
                    <span className="text-lg font-bold text-gray-800 dark:text-gray-100">₹{p.price}</span>
                  )}
                </div>
                <p className={`text-xs mb-3 ${p.stock < 5 ? 'text-red-500' : 'text-gray-500 dark:text-gray-400'}`}>
                  {p.stock < 5 ? `Only ${p.stock} left` : `${p.stock} in stock`}
                </p>
                <div className="flex gap-2">
                  <Link href={`/products/${p.id}/edit`} className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-1.5 text-xs rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                    <Edit2 className="h-3.5 w-3.5" /> Edit
                  </Link>
                  <button onClick={() => handleDelete(p)} className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-1.5 text-xs rounded-lg border border-red-200 dark:border-red-900/40 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20">
                    <Trash2 className="h-3.5 w-3.5" /> Delete
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
      {filtered.length === 0 && (
        <div className="text-center py-16 text-gray-500">No products found.</div>
      )}
    </div>
  )
}
