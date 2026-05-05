import './globals.css'
import { AppProvider } from '@/lib/store'
import AppShell from '@/components/admin/AppShell'
import { Toaster } from 'sonner'

export const metadata = {
  title: 'Toy Trolley Admin',
  description: 'Admin dashboard for Toy Trolley toy e-commerce store',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100">
        <AppProvider>
          <AppShell>{children}</AppShell>
          <Toaster position="top-right" richColors />
        </AppProvider>
      </body>
    </html>
  )
}
