'use client'
import { useState } from 'react'
import { useApp } from '@/lib/store'
import { Search, Plus, Minus, Package, ShoppingCart, Palette, Download } from 'lucide-react'
import { toast } from 'sonner'

const faqs = [
  { q: 'How do I add a new product?', a: 'Go to Products → Click "Add Product" → Fill out the form including name, price, image, and stock. Click Save Product.' },
  { q: 'How do I change order status?', a: 'Open the order from the Orders page and use the status dropdown at the top right. The change is saved automatically.' },
  { q: 'Can I issue refunds?', a: 'Currently, mark the order as "Cancelled" from the order detail page. A red banner will confirm cancellation.' },
  { q: 'How do I switch between dark and light mode?', a: 'Click the sun/moon icon in the top header, or go to Settings → Theme to choose your preferred mode.' },
  { q: 'How do I export sales data?', a: 'Visit the Sales page and click "Export CSV" to download all order data.' },
  { q: 'How are best-selling products calculated?', a: 'Best-selling products are ranked by total revenue from delivered orders.' },
  { q: 'How do I update my account information?', a: 'Click your avatar or go to Profile to update name, email, phone or upload a new avatar.' },
  { q: 'Where is my data stored?', a: 'All data is stored in your browser localStorage. Use Settings → Reset All Data to restore initial seed.' },
]

const guides = [
  { icon: Package, title: 'Adding a Product', desc: 'Step-by-step product creation with images and discounts.' },
  { icon: ShoppingCart, title: 'Managing Orders', desc: 'Filter, update statuses, and bulk-mark deliveries.' },
  { icon: Palette, title: 'Changing Theme', desc: 'Switch between light and dark mode anywhere.' },
  { icon: Download, title: 'Exporting Sales', desc: 'Download your orders as CSV for analytics.' },
]

export default function HelpPage() {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(null)
  const { addHelpMessage } = useApp()
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const filtered = faqs.filter(f => f.q.toLowerCase().includes(q.toLowerCase()) || f.a.toLowerCase().includes(q.toLowerCase()))

  const submit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    addHelpMessage({ ...form, at: new Date().toISOString() })
    toast.success('Message sent! We\'ll get back to you soon.')
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <div className="space-y-8 max-w-5xl">
      <section className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-8 md:p-12 text-white text-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-3">How can we help you?</h1>
        <p className="text-indigo-100 mb-6">Search our knowledge base or browse guides below.</p>
        <div className="relative max-w-xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search FAQs..."
            className="w-full pl-12 pr-4 py-3 rounded-xl text-gray-800 focus:outline-none" />
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Quick Guides</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {guides.map((g, i) => {
            const Icon = g.icon
            return (
              <div key={i} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 hover:shadow-md transition">
                <div className="p-2.5 inline-block rounded-lg bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-300 mb-3">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="font-semibold text-sm mb-1">{g.title}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{g.desc}</p>
              </div>
            )
          })}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Frequently Asked Questions</h2>
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl divide-y divide-gray-100 dark:divide-gray-800">
          {filtered.map((f, i) => (
            <div key={i}>
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 dark:hover:bg-gray-800/40">
                <span className="font-medium">{f.q}</span>
                {open === i ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </button>
              {open === i && <div className="px-4 pb-4 text-sm text-gray-600 dark:text-gray-400">{f.a}</div>}
            </div>
          ))}
          {filtered.length === 0 && <p className="p-4 text-sm text-gray-500">No FAQs match your search.</p>}
        </div>
      </section>

      <section className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4">Contact Us</h2>
        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Your name" required
            className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-sm" />
          <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="Your email" required
            className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-sm" />
          <textarea value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="How can we help?" rows={4} required
            className="md:col-span-2 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-sm" />
          <div className="md:col-span-2">
            <button type="submit" className="px-5 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium">Send Message</button>
          </div>
        </form>
      </section>
    </div>
  )
}
