'use client'
import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { seedData } from './seed'

const AppContext = createContext(null)

const LS_KEY = 'tt_data_v1'
const THEME_KEY = 'tt_theme'

const loadData = () => {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(LS_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch { return null }
}

const saveData = (data) => {
  if (typeof window === 'undefined') return
  try { localStorage.setItem(LS_KEY, JSON.stringify(data)) } catch {}
}

export function AppProvider({ children }) {
  const [data, setData] = useState({ products: [], orders: [], clients: [], profile: {}, store: {}, helpMessages: [] })
  const [theme, setTheme] = useState('light')
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    let saved = loadData()
    if (!saved) {
      saved = seedData()
      saveData(saved)
    }
    setData(saved)
    const t = localStorage.getItem(THEME_KEY) || 'light'
    setTheme(t)
    if (t === 'dark') document.documentElement.classList.add('dark')
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (hydrated) saveData(data)
  }, [data, hydrated])

  const toggleTheme = useCallback(() => {
    setTheme(prev => {
      const next = prev === 'light' ? 'dark' : 'light'
      localStorage.setItem(THEME_KEY, next)
      if (next === 'dark') document.documentElement.classList.add('dark')
      else document.documentElement.classList.remove('dark')
      return next
    })
  }, [])

  const setThemeMode = useCallback((mode) => {
    setTheme(mode)
    localStorage.setItem(THEME_KEY, mode)
    if (mode === 'dark') document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
  }, [])

  // CRUD
  const addProduct = (p) => setData(d => ({ ...d, products: [...d.products, p] }))
  const updateProduct = (id, patch) => setData(d => ({ ...d, products: d.products.map(p => p.id === id ? { ...p, ...patch } : p) }))
  const deleteProduct = (id) => setData(d => ({ ...d, products: d.products.filter(p => p.id !== id) }))

  const updateOrder = (id, patch) => setData(d => ({ ...d, orders: d.orders.map(o => o.id === id ? { ...o, ...patch } : o) }))
  const updateOrderStatus = (id, status) => setData(d => ({ ...d, orders: d.orders.map(o => o.id === id ? { ...o, status, statusHistory: [...(o.statusHistory||[]), { status, at: new Date().toISOString() }] } : o) }))

  const updateProfile = (patch) => setData(d => ({ ...d, profile: { ...d.profile, ...patch } }))
  const updateStore = (patch) => setData(d => ({ ...d, store: { ...d.store, ...patch } }))
  const addHelpMessage = (m) => setData(d => ({ ...d, helpMessages: [...d.helpMessages, m] }))

  const resetAll = () => {
    const fresh = seedData()
    setData(fresh)
    saveData(fresh)
  }

  return (
    <AppContext.Provider value={{ data, theme, toggleTheme, setThemeMode, addProduct, updateProduct, deleteProduct, updateOrder, updateOrderStatus, updateProfile, updateStore, addHelpMessage, resetAll, hydrated }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
