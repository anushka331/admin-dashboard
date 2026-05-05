'use client'
import { Bell, Moon, Sun, Menu } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useApp } from '@/lib/store'
import { useState } from 'react'

const titles = {
  '/dashboard': 'Dashboard',
  '/products': 'Products',
  '/products/add': 'Add Product',
  '/orders': 'Orders',
  '/sales': 'Sales',
  '/settings': 'Settings',
  '/profile': 'Profile',
  '/help': 'Help & Support',
}

export default function Header() {
  const pathname = usePathname()
  const { theme, toggleTheme, data } = useApp()
  const profile = data.profile || {}
  const [mobileOpen, setMobileOpen] = useState(false)

  let title = titles[pathname] || ''
  if (!title) {
    if (pathname.startsWith('/products/') && pathname.endsWith('/edit')) title = 'Edit Product'
    else if (pathname.startsWith('/orders/')) title = 'Order Details'
    else title = ''
  }

  return (
    <header className="sticky top-0 z-30 bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 px-4 md:px-8 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800" onClick={() => setMobileOpen(!mobileOpen)}>
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="text-lg md:text-xl font-bold text-gray-800 dark:text-gray-100">{title}</h1>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={toggleTheme} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition" aria-label="Toggle theme">
          {theme === 'dark' ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5 text-gray-700" />}
        </button>
        <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 relative">
          <Bell className="h-5 w-5 text-gray-700 dark:text-gray-300" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-red-500 rounded-full"></span>
        </button>
        <Link href="/profile" className="w-9 h-9 rounded-full bg-indigo-600 text-white flex items-center justify-center font-semibold overflow-hidden">
          {profile.avatar ? <img src={profile.avatar} alt="avatar" className="w-full h-full object-cover" /> : (profile.name || 'A')[0]}
        </Link>
      </div>
    </header>
  )
}
