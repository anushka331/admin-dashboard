'use client'
import { useApp } from '@/lib/store'
import { categories } from '@/lib/seed'
import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { Upload, Trash2, Save } from 'lucide-react'
import { toast } from 'sonner'

export default function EditProductPage() {
  const { data, updateProduct, deleteProduct } = useApp()
  const router = useRouter()
  const { id } = useParams()
  const product = data.products?.find(p => p.id === id)

  const [form, setForm] = useState(null)
  const [showConfirm, setShowConfirm] = useState(false)

  useEffect(() => {
    if (product && !form) {
      setForm({
        name: product.name,
        category: product.category,
        description: product.description || '',
        price: product.price,
        discount: product.discount,
        stock: product.stock,
        image: product.image,
      })
    }
  }, [product, form])

  if (!product) return <div className="text-center py-16 text-gray-500">Product not found</div>
  if (!form) return <div className="text-center py-16 text-gray-500">Loading...</div>

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const price = Number(form.price || 0)
  const discount = Number(form.discount || 0)
  const final = Math.round(price * (1 - discount / 100))

  const onImage = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => update('image', reader.result)
    reader.readAsDataURL(file)
  }

  const onSubmit = (e) => {
    e.preventDefault()
    if (!form.name?.trim()) { toast.error('Name is required'); return }
    if (price <= 0) { toast.error('Price must be greater than 0'); return }
    updateProduct(id, {
      name: form.name,
      category: form.category,
      description: form.description,
      price: Number(form.price),
      discount: Number(form.discount),
      stock: Number(form.stock),
      image: form.image,
    })
    toast.success('Product updated successfully!')
    router.push('/products')
  }

  const handleDelete = () => {
    deleteProduct(id)
    toast.success('Product deleted')
    router.push('/products')
  }

  return (
    <div className="max-w-5xl">
      <form onSubmit={onSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="font-semibold text-lg">Edit Product</h2>
            <button type="button" onClick={() => setShowConfirm(true)} className="inline-flex items-center gap-1 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 px-3 py-1.5 rounded-lg">
              <Trash2 className="h-4 w-4" /> Delete
            </button>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Product Name</label>
            <input value={form.name} onChange={e => update('name', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-sm" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Category</label>
              <select value={form.category} onChange={e => update('category', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-sm">
                {categories.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Stock</label>
              <input type="number" min="0" value={form.stock} onChange={e => update('stock', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-sm" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea rows={3} value={form.description} onChange={e => update('description', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-sm" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Original Price (₹)</label>
              <input type="number" min="0" value={form.price} onChange={e => update('price', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Discount (%)</label>
              <div className="flex gap-2">
                <input type="number" min="0" max="90" value={form.discount} onChange={e => update('discount', e.target.value)} className="flex-1 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-sm" />
                <button type="button" onClick={() => update('discount', 0)} className="px-3 py-2 text-xs border border-gray-200 dark:border-gray-700 rounded-lg whitespace-nowrap">Remove Discount</button>
              </div>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Product Image</label>
            <div className="flex gap-3 items-center flex-wrap">
              {form.image && <img src={form.image} alt="" className="w-20 h-20 rounded-lg object-cover border border-gray-200 dark:border-gray-700" />}
              <label className="inline-flex items-center gap-2 px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 text-sm">
                <Upload className="h-4 w-4" /> Change Image
                <input type="file" accept="image/*" onChange={onImage} className="hidden" />
              </label>
              {form.image && (
                <button type="button" onClick={() => update('image', '')} className="text-xs text-red-600 hover:underline">Clear</button>
              )}
            </div>
          </div>
          <div className="flex gap-3 pt-2 border-t border-gray-100 dark:border-gray-800">
            <button type="submit" className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 shadow-sm">
              <Save className="h-4 w-4" /> Save Changes
            </button>
            <button type="button" onClick={() => router.back()} className="px-5 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg text-sm">Cancel</button>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 h-fit lg:sticky lg:top-24">
          <h3 className="font-semibold mb-3">Live Preview</h3>
          <div className="aspect-square bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden mb-3">
            {form.image ? <img src={form.image} alt="preview" className="w-full h-full object-cover" /> :
              <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">No image</div>}
          </div>
          <p className="font-semibold">{form.name || 'Product Name'}</p>
          <p className="text-xs text-gray-500 mb-2">{form.category}</p>
          <div className="flex items-center gap-2 mb-2">
            {discount > 0 ? (
              <>
                <span className="text-lg font-bold text-indigo-600">₹{final}</span>
                <span className="text-sm text-gray-400 line-through">₹{price}</span>
                <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded">-{discount}%</span>
              </>
            ) : <span className="text-lg font-bold">₹{price}</span>}
          </div>
          <p className="text-xs text-gray-500">Stock: {form.stock}</p>
        </div>
      </form>

      {showConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-900 rounded-xl p-6 max-w-sm w-full mx-4">
            <h3 className="font-semibold text-lg mb-2">Delete Product?</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-5">This action cannot be undone.</p>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setShowConfirm(false)} className="px-4 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg">Cancel</button>
              <button onClick={handleDelete} className="px-4 py-2 text-sm bg-red-600 text-white rounded-lg">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
