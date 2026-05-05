'use client'
import { useApp } from '@/lib/store'
import { categories } from '@/lib/seed'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { v4 as uuid } from 'uuid'
import { Upload } from 'lucide-react'
import { toast } from 'sonner'

export default function AddProductPage() {
  const { addProduct } = useApp()
  const router = useRouter()
  const [image, setImage] = useState('')
  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    defaultValues: { name: '', category: categories[0], description: '', price: 0, discount: 0, stock: 0 }
  })

  const price = Number(watch('price') || 0)
  const discount = Number(watch('discount') || 0)
  const final = Math.round(price * (1 - discount / 100))

  const onImage = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setImage(reader.result)
    reader.readAsDataURL(file)
  }

  const onSubmit = (vals) => {
    const product = {
      id: uuid(),
      ...vals,
      price: Number(vals.price),
      discount: Number(vals.discount),
      stock: Number(vals.stock),
      image: image || `https://picsum.photos/seed/${Date.now()}/400/400`,
      createdAt: new Date().toISOString(),
    }
    addProduct(product)
    toast.success('Product added!')
    router.push('/products')
  }

  return (
    <div className="max-w-5xl">
      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 space-y-4">
          <h2 className="font-semibold text-lg text-gray-800 dark:text-gray-100">Product Information</h2>
          <div>
            <label className="block text-sm font-medium mb-1">Product Name</label>
            <input {...register('name', { required: true })} className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-sm" />
            {errors.name && <p className="text-xs text-red-500 mt-1">Name is required</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Category</label>
              <select {...register('category')} className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-sm">
                {categories.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Stock Quantity</label>
              <input type="number" min="0" {...register('stock', { required: true, min: 0 })} className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-sm" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea rows={3} {...register('description')} className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-sm" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Original Price (₹)</label>
              <input type="number" min="0" {...register('price', { required: true, min: 0 })} className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Discount (%)</label>
              <input type="number" min="0" max="90" {...register('discount', { min: 0, max: 90 })} className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-sm" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Product Image</label>
            <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-6 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50">
              <Upload className="h-6 w-6 text-gray-400 mb-2" />
              <span className="text-sm text-gray-500">Click to upload image</span>
              <input type="file" accept="image/*" onChange={onImage} className="hidden" />
            </label>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" className="px-5 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700">Save Product</button>
            <button type="button" onClick={() => router.back()} className="px-5 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm">Cancel</button>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 h-fit sticky top-24">
          <h3 className="font-semibold mb-3 text-gray-800 dark:text-gray-100">Live Preview</h3>
          <div className="aspect-square bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden mb-3">
            {image ? <img src={image} alt="preview" className="w-full h-full object-cover" /> :
              <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">No image yet</div>}
          </div>
          <p className="font-semibold text-gray-800 dark:text-gray-100">{watch('name') || 'Product Name'}</p>
          <p className="text-xs text-gray-500 mb-2">{watch('category')}</p>
          <div className="flex items-center gap-2">
            {discount > 0 ? (
              <>
                <span className="text-lg font-bold text-indigo-600">₹{final}</span>
                <span className="text-sm text-gray-400 line-through">₹{price}</span>
                <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded">-{discount}%</span>
              </>
            ) : (
              <span className="text-lg font-bold text-gray-800 dark:text-gray-100">₹{price}</span>
            )}
          </div>
        </div>
      </form>
    </div>
  )
}
