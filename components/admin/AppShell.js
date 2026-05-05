'use client'
import Sidebar from './Sidebar'
import Header from './Header'
import { useApp } from '@/lib/store'

export default function AppShell({ children }) {
  const { hydrated } = useApp()
  if (!hydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-950">
        <div className="text-center">
          <div className="text-5xl mb-3 animate-bounce">🧸</div>
          <p className="text-gray-600 dark:text-gray-400">Loading Toy Trolley...</p>
        </div>
      </div>
    )
  }
  return (
    <div className="flex bg-gray-50 dark:bg-gray-950 min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 p-4 md:p-8">{children}</main>
      </div>
    </div>
  )
}
