'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Package, ShoppingCart, TrendingUp, Settings, HelpCircle, LogOut, User } from 'lucide-react'
import { useApp } from '@/lib/store'
import { cn } from '@/lib/utils'

const nav = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/products', label: 'Products', icon: Package },
  { href: '/orders', label: 'Orders', icon: ShoppingCart },
  { href: '/sales', label: 'Sales', icon: TrendingUp },
  { href: '/settings', label: 'Settings', icon: Settings },
  { href: '/help', label: 'Help', icon: HelpCircle },
]

export default function Sidebar() {
  const pathname = usePathname()
  const { data } = useApp()
  const profile = data.profile || {}

  return (
    <aside className="hidden md:flex flex-col w-60 bg-gray-100 dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 h-screen sticky top-0">
      <div className="px-5 py-5 border-b border-gray-200 dark:border-gray-800">
        <Link href="/dashboard" className="flex items-center gap-2">
          <span className="text-2xl">🧸</span>
          <span className="font-bold text-lg text-gray-800 dark:text-gray-100">Toy Trolley</span>
        </Link>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1">
        {nav.map(item => {
          const Icon = item.icon
          const active = pathname === item.href || pathname.startsWith(item.href + '/')
          return (
            <Link key={item.href} href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition',
                active
                  ? 'bg-indigo-600 text-white shadow-sm dark:bg-indigo-500'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800'
              )}>
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          )
        })}
      </nav>
      <div className="border-t border-gray-200 dark:border-gray-800 p-4">
        <Link href="/profile" className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-full bg-indigo-600 text-white flex items-center justify-center font-semibold overflow-hidden">
            {profile.avatar ? <img src={profile.avatar} alt="avatar" className="w-full h-full object-cover" /> : (profile.name || 'A')[0]}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate text-gray-800 dark:text-gray-100">{profile.name || 'Admin'}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{profile.role || 'Admin'}</p>
          </div>
        </Link>
        <button className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800">
          <LogOut className="h-4 w-4" /> Logout
        </button>
      </div>
    </aside>
  )
}
